import { useMemo, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import ProductCard from '../components/ProductCard.jsx';
import { Loader, ErrorMessage } from '../components/StatusMessage.jsx';

export default function Home() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  const { data: categories } = useFetch('/products/categories');
  const path = category === 'all' ? '/products' : `/products/category/${encodeURIComponent(category)}`;
  const { data: products, loading, error, retry } = useFetch(path);

  const visible = useMemo(() => {
    const filtered = (products ?? []).filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()));
    if (sort === 'asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, search, sort]);

  return (
    <>
      <section className="hero">
        <h1>Everything you need, curated.</h1>
        <p>Browse electronics, jewelry and fashion picked from our catalogue.</p>
      </section>

      <section aria-label="Filters" className="toolbar">
        <div className="field field--grow">
          <label htmlFor="search">Search products</label>
          <input id="search" type="search" placeholder="Search by title…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories?.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Featured</option>
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </div>
      </section>

      {loading && <Loader label="Fetching products…" />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && (
        visible.length === 0
          ? <div className="status"><p className="status__title">No products found</p><p>Try a different search or category.</p></div>
          : <section className="grid" aria-label="Products">
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </section>
      )}
    </>
  );
}
