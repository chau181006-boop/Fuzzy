import { useEffect, useState } from 'react';

import ProductCard from '../components/ProductCard';
import { catalogApi, type Product } from '../services/catalogApi';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';

const formatPrice = (price: number) => `$${Number(price).toLocaleString('en-US')}`;

export default function ProductDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || 'buddy-chair';
  const [product, setProduct] = useState<Product | null>(null);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    document.title = `${product?.name || 'Product'} | Fuzzy`;
    document.body.className = 'details-page';
    return initializeFuzzyPage();
  }, [product]);

  useEffect(() => {
    catalogApi.product(slug).then((result) => {
      setProduct(result);
      setSelectedColor(result.colors[0] || '');
      setSelectedSize(result.sizes[0] || '');
      return catalogApi.products({ category: result.category, page: 1, limit: 6 });
    }).then((result) => {
      setSimilar(result.items.filter((item) => item.slug !== slug));
    }).catch(() => setProduct(null));
  }, [slug]);

  if (!product) {
    return (
      <main className="details-page">
        <div className="custom-container section-t-space">
          <div className="header-panel">
            <a href="shop.html"><i className="iconsax back-btn" data-icon="arrow-left"></i></a>
            <h3>Product</h3>
            <span />
          </div>
          <p className="auth-message">Loading product...</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <div className="top-image">
        <img alt="header-bg" className="product-header img-fluid" src="assets/images/background/header-bg.png" />
      </div>

      <header className="product-page-header">
        <div className="header-panel">
          <a className="product-back" href="shop.html"><i className="iconsax back-btn" data-icon="arrow-left"></i></a>
          <h3 className="title">{product.category}</h3>
          <div className="d-flex gap-2">
            <a className="search" href="search.html"><i className="iconsax icons" data-icon="search-normal-2"></i></a>
            <div className="like-btn animate inactive">
              <img alt="like" className="outline-icon" src="assets/images/svg/like.svg" />
              <img alt="liked" className="fill-icon" src="assets/images/svg/like-fill.svg" />
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="product-image-slider">
          <div className="swiper product-1 ms-4">
            <div className="swiper-wrapper">
              {product.images.map((image) => (
                <div className="swiper-slide" key={image}>
                  <img alt={product.name} className="img-fluid product-img" decoding="async" loading="eager" src={image} />
                </div>
              ))}
            </div>
            <div className="product-info d-flex justify-content-between">
              <div className="swiper-pagination"></div>
              <ul className="color-variation">
                {product.colors.slice(0, 4).map((item) => (
                  <li className={`product-color ${item === selectedColor ? 'selected-option' : ''}`} key={item} onClick={() => setSelectedColor(item)} style={{ backgroundColor: item }}></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-0">
        <div className="custom-container">
          <div className="product-details">
            <div className="product-name">
              <h2 className="theme-color">{product.name}</h2>
              {product.oldPrice ? <h6>{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF</h6> : null}
            </div>
            <div className="ratings mt-1">
              <div className="d-flex align-items-center gap-1">
                <h4 className="theme-color fw-normal">{product.rating}</h4>
                <ul className="rating-stars">
                  {[0, 1, 2, 3, 4].map((item) => <li key={item}><img alt="star" className="img-fluid stars" src="assets/images/svg/Star.svg" /></li>)}
                </ul>
                <h4 className="reviews">{product.stock} in stock</h4>
              </div>
            </div>
            <div className="product-price">
              <h3>{formatPrice(product.price)} {product.oldPrice ? <del>{formatPrice(product.oldPrice)}</del> : null}</h3>
              <div className="plus-minus product-quantity">
                <button className="quantity-btn" onClick={() => setQuantity((value) => Math.max(1, value - 1))} type="button">-</button>
                <input max={product.stock} min="1" readOnly type="number" value={quantity} />
                <button className="quantity-btn" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} type="button">+</button>
              </div>
            </div>
            <p>{product.description}</p>

            <div className="product-option-group">
              <h4>Color</h4>
              <div className="option-row">
                {product.colors.map((item) => (
                  <button aria-label={item} className={`color-swatch ${item === selectedColor ? 'active' : ''}`} key={item} onClick={() => setSelectedColor(item)} style={{ backgroundColor: item }} type="button"></button>
                ))}
              </div>
            </div>
            <div className="product-option-group">
              <h4>Size</h4>
              <div className="option-row">
                {product.sizes.map((item) => (
                  <button className={`size-chip ${item === selectedSize ? 'active' : ''}`} key={item} onClick={() => setSelectedSize(item)} type="button">{item}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="similer-product section-b-space">
        <div className="custom-container">
          <div className="title">
            <h2>Similar Products</h2>
            <a href={`shop.html?category=${encodeURIComponent(product.category)}`}>View All</a>
          </div>
          <div className="swiper similer-product">
            <div className="swiper-wrapper">
              {similar.map((item) => (
                <div className="swiper-slide" key={item.slug}>
                  <ProductCard product={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fixed-cart-btn section-b-space">
        <div className="custom-container">
          <a className="cart-box-sec" href={`cart.html?product=${product.slug}&color=${encodeURIComponent(selectedColor)}&size=${encodeURIComponent(selectedSize)}&qty=${quantity}`}>
            <div className="d-flex align-items-center gap-2">
              <i className="iconsax bag" data-icon="basket-2"></i>
              <h2>Add to cart</h2>
            </div>
            <h2>{formatPrice(product.price * quantity)}</h2>
          </a>
        </div>
      </section>

      <section className="panel-space"></section>
    </>
  );
}
