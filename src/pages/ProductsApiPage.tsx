import { useEffect, useState } from 'react';

type Product = {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  image: string;
};

function ProductsApiPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then((response) => {
        if (!response.ok) throw new Error('Backend chưa chạy hoặc API lỗi.');
        return response.json() as Promise<Product[]>;
      })
      .then(setProducts)
      .catch((apiError: Error) => setError(apiError.message));
  }, []);

  return (
    <main className="api-demo-page">
      <div className="custom-container">
        <div className="header-panel section-t-space">
          <a href="landing.html" aria-label="Back to home">←</a>
          <h3>API Products</h3>
          <span />
        </div>

        <div className="api-card">
          <h2>Frontend đang gọi backend</h2>
          <p>Chạy backend bằng lệnh <code>npm run backend</code>, sau đó mở lại trang này.</p>
          <p>API chính: <code>/api/products</code> và <code>/api/product/:slug</code></p>
        </div>

        {error && <div className="api-error">{error}</div>}

        <div className="row g-3 section-b-space">
          {products.map((product) => (
            <div className="col-6" key={product.id}>
              <div className="product-box">
                <div className="product-box-img">
                  <a href="product-details.html"><img className="img" src={product.image} alt={product.name} /></a>
                </div>
                <div className="product-box-detail">
                  <h4>{product.name}</h4>
                  <h5>{product.subtitle}</h5>
                  <div className="bottom-panel">
                    <div className="price">
                      <h4>${product.price} {product.oldPrice && <del className="pev-price">${product.oldPrice}</del>}</h4>
                    </div>
                    <div className="rating">
                      <img src="/assets/images/svg/Star.svg" alt="star" />
                      <h6>{product.rating}</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default ProductsApiPage;
