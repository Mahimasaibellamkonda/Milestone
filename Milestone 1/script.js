'use strict';
/* ---------- Config & state ---------- */
const STORAGE_KEY = 'ledgerly.transactions';
const THEME_KEY = 'ledgerly.theme';
const RATES_URL = 'https://open.er-api.com/v6/latest/INR'; // free, no API key
const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);
const $ = (selector) => document.querySelector(selector);
const el = {
  form: $('#txForm'), list: $('#txList'), empty: $('#emptyState'), emptyText: $('#emptyText'),
  income: $('#totalIncome'), expense: $('#totalExpense'), balance: $('#balance'),
  filterType: $('#filterType'), filterCategory: $('#filterCategory'),
  catList: $('#catList'), catEmpty: $('#catEmpty'),
  currency: $('#currencySelect'), converted: $('#converted'),
  theme: $('#themeToggle'), exportBtn: $('#exportBtn'), date: $('#date'),
};
let transactions = loadFromStorage();
let rates = null;

/* ---------- Storage helpers ---------- */
function loadFromStorage() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []; } catch { return []; }
}
const saveToStorage = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

/* ---------- Utilities ---------- */
const escapeHTML = (str) => str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().split('T')[0];
const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

/* ---------- Validation ---------- */
function validate({ description, amount, type, category, date }) {
  const errors = {};
  if (!description.trim()) errors.description = 'Please enter a description.';
  if (amount === '') errors.amount = 'Please enter an amount.';
  else if (Number.isNaN(Number(amount)) || Number(amount) <= 0) errors.amount = 'Amount must be a positive number.';
  if (!type) errors.type = 'Please choose income or expense.';
  if (!category) errors.category = 'Please select a category.';
  if (!date) errors.date = 'Please pick a date.';
  return errors;
}
function showErrors(errors) {
  ['description', 'amount', 'type', 'category', 'date'].forEach((name) => {
    $(`#${name}Error`).textContent = errors[name] ?? '';
    $(`#${name}Error`).closest('.field')?.classList.toggle('invalid', Boolean(errors[name]));
  });
}

/* ---------- Core actions ---------- */
function addTransaction(data) {
  transactions = [{ id: Date.now(), ...data, amount: Number(data.amount), description: data.description.trim() }, ...transactions];
  saveToStorage(); render();
}
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveToStorage(); render();
}
const sumBy = (list, type) => list.filter((t) => t.type === type).reduce((total, t) => total + t.amount, 0);

/* ---------- Rendering ---------- */
function renderSummary() {
  const income = sumBy(transactions, 'income'), expense = sumBy(transactions, 'expense');
  el.income.textContent = formatINR(income);
  el.expense.textContent = formatINR(expense);
  el.balance.textContent = formatINR(income - expense);
  renderConverted(income - expense);
}
function renderConverted(balance) {
  if (!rates) return;
  const rate = rates[el.currency.value];
  el.converted.textContent = rate ? `≈ ${new Intl.NumberFormat('en-US', { style: 'currency', currency: el.currency.value }).format(balance * rate)}` : 'Rate unavailable';
}
const getFiltered = () => transactions.filter(({ type, category }) =>
  (el.filterType.value === 'all' || type === el.filterType.value) &&
  (el.filterCategory.value === 'all' || category === el.filterCategory.value));

function renderList() {
  const items = getFiltered();
  el.empty.hidden = items.length > 0;
  el.emptyText.textContent = transactions.length ? 'No transactions match your filters.' : 'Add your first income or expense using the form to see it here.';
  el.list.innerHTML = items.map(({ id, description, amount, type, category, date }) => `
    <li class="tx tx--${type}">
      <span class="tx__badge" aria-hidden="true">${type === 'income' ? '+' : '−'}</span>
      <div><p class="tx__title">${escapeHTML(description)}</p><p class="tx__meta">${escapeHTML(category)} · ${formatDate(date)}</p></div>
      <p class="tx__amount">${type === 'income' ? '+' : '−'}${formatINR(amount)}</p>
      <button class="tx__delete" type="button" data-id="${id}" aria-label="Delete ${escapeHTML(description)}">Delete</button>
    </li>`).join('');
}
function renderCategories() {
  const totals = transactions.filter((t) => t.type === 'expense').reduce((acc, { category, amount }) => ({ ...acc, [category]: (acc[category] ?? 0) + amount }), {});
  const entries = Object.entries(totals).sort(([, a], [, b]) => b - a);
  const max = entries[0]?.[1] ?? 1;
  el.catEmpty.hidden = entries.length > 0;
  el.catList.innerHTML = entries.map(([name, value]) => `
    <li><div class="cat__top"><span>${escapeHTML(name)}</span><span>${formatINR(value)}</span></div>
    <div class="cat__bar"><div class="cat__fill" style="width:${(value / max) * 100}%"></div></div></li>`).join('');
}
function syncCategoryFilter() {
  const current = el.filterCategory.value;
  const categories = [...new Set(transactions.map((t) => t.category))].sort();
  el.filterCategory.innerHTML = `<option value="all">All categories</option>${categories.map((c) => `<option>${escapeHTML(c)}</option>`).join('')}`;
  el.filterCategory.value = categories.includes(current) ? current : 'all';
}
function render() { syncCategoryFilter(); renderSummary(); renderList(); renderCategories(); }

/* ---------- Export CSV (bonus) ---------- */
function exportCSV() {
  if (!transactions.length) return alert('Add a transaction before exporting.');
  const rows = [['Date', 'Description', 'Type', 'Category', 'Amount (INR)'],
    ...transactions.map(({ date, description, type, category, amount }) => [date, `"${description.replace(/"/g, '""')}"`, type, category, amount])];
  const url = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
  Object.assign(document.createElement('a'), { href: url, download: 'transactions.csv' }).click();
  URL.revokeObjectURL(url);
}

/* ---------- Currency API (bonus) ---------- */
async function fetchRates() {
  try {
    const res = await fetch(RATES_URL);
    if (!res.ok) throw new Error('Request failed');
    ({ rates } = await res.json());
    renderSummary();
  } catch { el.converted.textContent = 'Rate unavailable offline'; }
}

/* ---------- Theme (bonus) ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  el.theme.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  localStorage.setItem(THEME_KEY, theme);
}

/* ---------- Events ---------- */
el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(el.form));
  const errors = validate({ type: '', ...data });
  showErrors(errors);
  if (Object.keys(errors).length) return $(`#${Object.keys(errors)[0]}`)?.focus();
  addTransaction(data);
  el.form.reset(); el.date.value = today();
});
el.list.addEventListener('click', (e) => {
  const btn = e.target.closest('.tx__delete');
  if (btn) deleteTransaction(Number(btn.dataset.id));
});
[el.filterType, el.filterCategory].forEach((s) => s.addEventListener('change', renderList));
el.currency.addEventListener('change', () => renderSummary());
el.exportBtn.addEventListener('click', exportCSV);
el.theme.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ---------- Init ---------- */
applyTheme(localStorage.getItem(THEME_KEY) ?? 'dark');
el.date.value = today();
render();
fetchRates();
