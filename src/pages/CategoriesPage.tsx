import { useEffect, useState } from 'react';

import { catalogApi, type Category } from '../services/catalogApi';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    document.title = 'Categories | Fuzzy';
    document.body.className = '';
    return initializeFuzzyPage();
  }, [categories]);

  useEffect(() => {
    catalogApi.categories().then(setCategories).catch(() => setCategories([]));
  }, []);

  return (
    <>
      <header className="section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <h3>Categories</h3>
            <a className="notification" href="notification.html"><i className="iconsax notification-icon" data-icon="bell-2"></i></a>
          </div>
        </div>
      </header>

      <section>
        <div className="custom-container">
          <form className="theme-form search-head">
            <div className="form-group">
              <div className="form-input w-100">
                <input className="form-control search" placeholder="Search here..." type="text" />
                <i className="iconsax search-icon" data-icon="search-normal-2"></i>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section>
        <div className="custom-container">
          <ul className="categories-list">
            {categories.map((category, index) => (
              <li className={index === 0 ? 'mt-0' : ''} key={category.id}>
                <a className="d-flex align-items-center" href={`shop.html?category=${encodeURIComponent(category.name)}`}>
                  <div className="ps-3">
                    <h2>{category.name}</h2>
                    <h4 className="mt-1">Total {category.totalProducts || 0} item available</h4>
                    <div className="arrow">
                      <i className="iconsax right-arrow" data-icon="arrow-right"></i>
                    </div>
                  </div>
                  <div className="categories-img">
                    <img alt={category.name} className="img-fluid img" decoding="async" loading="lazy" src={category.image || 'assets/images/product/3.png'} />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel-space"></section>
      <div className="navbar-menu">
        <ul>
          <li><a href="landing.html"><div className="icon"><img alt="home" className="unactive" src="assets/images/svg/home.svg" /><img alt="home" className="active" src="assets/images/svg/home-fill.svg" /></div></a></li>
          <li className="active"><a href="categories.html"><div className="icon"><img alt="categories" className="unactive" src="assets/images/svg/categories.svg" /><img alt="categories" className="active" src="assets/images/svg/categories-fill.svg" /></div></a></li>
          <li><a href="cart.html"><div className="icon"><img alt="bag" className="unactive" src="assets/images/svg/bag.svg" /><img alt="bag" className="active" src="assets/images/svg/bag-fill.svg" /></div></a></li>
          <li><a href="wishlist.html"><div className="icon"><img alt="heart" className="unactive" src="assets/images/svg/heart.svg" /><img alt="heart" className="active" src="assets/images/svg/heart-fill.svg" /></div></a></li>
          <li><a href="profile.html"><div className="icon"><img alt="profile" className="unactive" src="assets/images/svg/profile.svg" /><img alt="profile" className="active" src="assets/images/svg/profile-fill.svg" /></div></a></li>
        </ul>
      </div>
    </>
  );
}
