# Ledgerly – Income & Expense Tracker

A responsive, browser-based income and expense tracker. Users record money coming in and going out, and see their balance update instantly.

**Milestone Project 1** · Built with HTML, CSS and vanilla JavaScript (no frameworks)

🔗 **Live demo:** file:///C:/Users/mahim/Downloads/expense-tracker/expense-tracker/index.html

---
## Features

### Core
- **Add a transaction** with description, amount, type (Income / Expense), category and date
- **Summary cards** for Total Income, Total Expenses and Balance, updated instantly
- **Transaction list** with income (green) and expenses (red) visually distinct
- **Delete a transaction**; the summary updates automatically
- **Form validation** with clear error messages: no empty fields, amount must be a positive number
- **Empty state** with a friendly message when there are no transactions
- **localStorage persistence**: data stays after refreshing the page
- **Filter** transactions by type and by category

### Bonus (stretch)
- Dark / light mode toggle (remembers your choice)
- Category-wise spending summary built with plain CSS bars
- Export transactions as a CSV file
- Balance shown in a second currency using a free exchange-rate API (`fetch` + `async/await`)

### Responsive design
Works across mobile, tablet and laptop screens using CSS Grid, Flexbox and media queries (breakpoints at 1024px and 640px).

---

## Tech stack

| Area | Used |
| --- | --- |
| Markup | HTML5 (semantic tags: `header`, `main`, `section`, `form`, `footer`; a `<label>` for every input) |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries, hover and focus states) |
| Logic | JavaScript ES6+ (arrow functions, `const`/`let`, template literals, destructuring, array methods, `async/await`) |
| Storage | Browser `localStorage` |
| API | [open.er-api.com](https://open.er-api.com) (free, no API key) |
| Version control | Git and GitHub |

---

## Project structure

```
expense-tracker/
├── index.html
├── style.css
├── script.js
├── screenshots/
└── README.md
```

---

## Run locally

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/milestone.git
   cd milestone/milestone-1/expense-tracker
   ```
2. Open `index.html` in your browser (or use the VS Code **Live Server** extension).

No installation or build step is needed.

---

## AI usage note

AI tools (Claude) were used in this project for:
- generating the initial code structure, layout and styling
- ideas for validation, the category summary and the CSV export
- explanations while understanding the code

I ran and tested the project, and I have gone through the code to understand how each part works, so I can explain it in the viva.

---

## Author

**Your Name**: [GitHub](https://github.com/<your-username>)
