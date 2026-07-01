import { useCallback, useEffect, useRef, useState } from 'react';

import ProductCard from '../components/ProductCard';
import { catalogApi, type Product } from '../services/catalogApi';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';

const pageSize = 8;

export default function ShopPage() {
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('category') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('featured');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = `${category || 'Products'} | Fuzzy`;
    document.body.className = '';
    return initializeFuzzyPage();
  }, [products, category, filterOpen]);

  const loadProducts = useCallback(async (nextPage: number, reset = false) => {
    if (loading) return;
    setLoading(true);
    try {
      const result = await catalogApi.products({
        q: query,
        category,
        sort,
        size,
        color,
        page: nextPage,
        limit: pageSize,
      });
      setProducts((current) => (reset ? result.items : [...current, ...result.items]));
      setHasMore(result.hasMore);
      setPage(nextPage);
    } finally {
      setLoading(false);
    }
  }, [category, color, loading, query, size, sort]);

  useEffect(() => {
    setProducts([]);
    setHasMore(true);
    loadProducts(1, true);
  }, [category, color, query, size, sort]);

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target) return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && hasMore && !loading) loadProducts(page + 1);
    }, { rootMargin: '300px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loadProducts, loading, page]);

  return (
    <>
      <header className="section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <a href="categories.html"><i className="iconsax back-btn" data-icon="arrow-left"></i></a>
            <h3>{category || 'Products'}</h3>
            <a className="notification" href="notification.html"><i className="iconsax notification-icon" data-icon="bell-2"></i></a>
          </div>
        </div>
      </header>

      <section>
        <div className="custom-container">
          <form className="theme-form search-head" onSubmit={(event) => event.preventDefault()}>
            <div className="form-group">
              <div className="form-input">
                <input className="form-control search" onChange={(event) => setQuery(event.target.value)} placeholder="Search here..." type="search" value={query} />
                <i className="iconsax search-icon" data-icon="search-normal-2"></i>
              </div>
              <button className="btn filter-btn mt-0" onClick={() => setFilterOpen(true)} type="button">
                <i className="iconsax filter-icon" data-icon="media-sliders-3"></i>
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="section-b-space">
        <div className="custom-container">
          <div className="mobile-product-grid">
            {products.map((product) => (
              <div className="col-6" key={`${product.id}-${product.slug}`}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div ref={sentinelRef}></div>
          {loading ? <p className="auth-message">Loading products...</p> : null}
          {!loading && !products.length ? <p className="auth-message">No products found.</p> : null}
        </div>
      </section>

      {filterOpen ? (
        <div className="filter-sheet-backdrop" onClick={() => setFilterOpen(false)}>
          <div className="filter-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="filter-sheet-handle"></div>
            <div className="filter-sheet-head">
              <h3>Filter</h3>
              <button className="close-button" onClick={() => setFilterOpen(false)} type="button">×</button>
            </div>
            <label className="form-label" htmlFor="sort">Sort By</label>
            <select className="form-control" id="sort" onChange={(event) => setSort(event.target.value)} value={sort}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Lowest Price</option>
              <option value="price-desc">Highest Price</option>
              <option value="rating-desc">Highest Rating</option>
            </select>
            <label className="form-label mt-3" htmlFor="category">Category</label>
            <input className="form-control" id="category" onChange={(event) => setCategory(event.target.value)} placeholder="Furniture" value={category} />
            <label className="form-label mt-3" htmlFor="size">Size</label>
            <input className="form-control" id="size" onChange={(event) => setSize(event.target.value)} placeholder="S, M, L" value={size} />
            <label className="form-label mt-3" htmlFor="color">Color</label>
            <input className="form-control" id="color" onChange={(event) => setColor(event.target.value)} placeholder="#122636" value={color} />
            <div className="footer-modal d-flex gap-3">
              <button className="btn gray-btn btn-inline mt-0 w-50" onClick={() => { setCategory(''); setSize(''); setColor(''); setSort('featured'); }} type="button">Clear</button>
              <button className="theme-btn btn btn-inline mt-0 w-50" onClick={() => setFilterOpen(false)} type="button">Apply</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
