import type { Product } from '../services/catalogApi';

type ProductCardProps = {
  product: Product;
  horizontal?: boolean;
};

const formatPrice = (price: number) => `$${Number(price).toLocaleString('en-US')}`;

export default function ProductCard({ product, horizontal = false }: ProductCardProps) {
  const href = `product-details.html?slug=${encodeURIComponent(product.slug)}`;

  if (horizontal) {
    return (
      <div className="horizontal-product-box">
        <a className="horizontal-product-img" href={href}>
          <img alt={product.name} className="img-fluid img" decoding="async" loading="lazy" src={product.image} />
        </a>
        <div className="horizontal-product-details">
          <div className="d-flex align-items-center justify-content-between">
            <h4>{product.name}</h4>
            <div className="rating d-flex align-items-center">
              <img alt="star" src="assets/images/svg/Star.svg" />
              <h6 className="theme-color fw-normal">{product.rating}</h6>
            </div>
          </div>
          <h5>{product.subtitle}</h5>
          <div className="d-flex align-items-center justify-content-between mt-1">
            <div className="d-flex align-items-center gap-2">
              <h3 className="fw-semibold">{formatPrice(product.price)}</h3>
              {product.oldPrice ? <h6 className="save">Save {formatPrice(product.oldPrice - product.price)}</h6> : null}
            </div>
            <a aria-label={`Add ${product.name} to cart`} className="cart-bag" href="cart.html">
              <i className="iconsax bag" data-icon="basket-2"></i>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-box">
      <div className="product-box-img">
        <a href={href}>
          <img alt={product.name} className="img" decoding="async" loading="lazy" src={product.image} />
        </a>
        <div className="cart-box">
          <a aria-label={`Add ${product.name} to cart`} className="cart-bag" href="cart.html">
            <i className="iconsax bag" data-icon="basket-2"></i>
          </a>
        </div>
      </div>
      <div className="like-btn animate inactive">
        <img alt="like" className="outline-icon" src="assets/images/svg/like.svg" />
        <img alt="liked" className="fill-icon" src="assets/images/svg/like-fill.svg" />
      </div>
      <div className="product-box-detail">
        <h4>{product.name}</h4>
        <h5>{product.subtitle}</h5>
        <div className="bottom-panel">
          <div className="price">
            <h4>{formatPrice(product.price)} {product.oldPrice ? <del className="pev-price">{formatPrice(product.oldPrice)}</del> : null}</h4>
          </div>
          <div className="rating">
            <img alt="star" src="assets/images/svg/Star.svg" />
            <h6>{product.rating}</h6>
          </div>
        </div>
      </div>
    </div>
  );
}
