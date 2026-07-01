import { useEffect } from 'react';

import { authStore, useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

const customerMenuItems = [
  { href: 'order-history.html', icon: 'box', title: 'Orders', subtitle: 'Ongoing orders, Recent orders..' },
  { href: 'wishlist.html', icon: 'heart', title: 'Wishlist', subtitle: 'Your save product' },
  { href: 'manage-payment.html', icon: 'wallet-open', title: 'Payment', subtitle: 'Saved card, Wallets' },
  { href: 'manage-address.html', icon: 'location', title: 'Saved Address', subtitle: 'Home, Office' },
  { href: 'language.html', icon: 'translate', title: 'Language', subtitle: 'Select your language here' },
  { href: 'notification.html', icon: 'bell-1', title: 'Notification', subtitle: 'Offers, Order tracking messages' },
  { href: 'setting.html', icon: 'setting-1', title: 'Settings', subtitle: 'app settings, Dark mode' },
  { href: 'terms-conditions.html', icon: 'info-circle', title: 'Terms & Conditions', subtitle: 'T&C for use of platform' },
  { href: 'help.html', icon: 'phone', title: 'Help', subtitle: 'Customer Support, FAQs' },
];

export default function ProfilePage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const menuItems = user?.role === 'admin'
    ? [
      { href: 'admin-products.html', icon: 'box', title: 'Admin Products', subtitle: 'Create, edit, stock and categories' },
      { href: 'admin-reviews.html', icon: 'shield-tick', title: 'Admin Reviews', subtitle: 'Review users, logins and orders' },
      ...customerMenuItems,
    ]
    : customerMenuItems;

  useEffect(() => {
    document.title = 'Profile | Fuzzy';
    document.body.className = '';
    return initializeFuzzyPage();
  }, [user]);

  useEffect(() => {
    if (!token) {
      navigateTo('/login.html');
      return;
    }
    authStore.loadProfile();
  }, [token]);

  const handleLogout = async () => {
    await authStore.logout();
    navigateTo('/login.html');
  };

  return (
    <>
      <header className="profile-header section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <h3>Profile</h3>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="profile-pic mt-5">
              <img alt="profile" className="img-fluid img" src="assets/images/icons/profile3.png" />
            </div>
            <div className="profile-name d-flex align-items-center justify-content-between mt-3 w-100">
              <div>
                <h4 className="theme-color">{user?.name || 'Guest'}</h4>
                {user?.email ? <h5>{user.email}</h5> : null}
              </div>
              <a href="profile-setting.html">
                <i className="iconsax edit-icon" data-icon="edit-1"></i>
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="section-b-space pt-0">
        <div className="custom-container">
          {loading ? <p className="auth-message">Loading profile...</p> : null}
          <ul className="profile-list">
            {menuItems.map((item, index) => (
              <li className={index === menuItems.length - 1 ? 'border-bottom-0' : ''} key={item.title}>
                <a className="profile-box" href={item.href}>
                  <div className="profile-img">
                    <i className="iconsax icon" data-icon={item.icon}></i>
                  </div>
                  <div className="profile-details">
                    <h4>{item.title}</h4>
                    <h5>{item.subtitle}</h5>
                  </div>
                </a>
              </li>
            ))}
            <li className="border-bottom-0">
              <button className="profile-box profile-action" onClick={handleLogout} type="button">
                <div className="profile-img">
                  <i className="iconsax icon" data-icon="logout-1"></i>
                </div>
                <div className="profile-details">
                  <h4>Logout</h4>
                  <h5>Sign out from this device</h5>
                </div>
              </button>
            </li>
          </ul>
        </div>
      </section>

      <section className="panel-space"></section>

      <div className="navbar-menu">
        <ul>
          <li><a href="landing.html"><div className="icon"><img alt="home" className="unactive" src="assets/images/svg/home.svg" /><img alt="home" className="active" src="assets/images/svg/home-fill.svg" /></div></a></li>
          <li><a href="categories.html"><div className="icon"><img alt="categories" className="unactive" src="assets/images/svg/categories.svg" /><img alt="categories" className="active" src="assets/images/svg/categories-fill.svg" /></div></a></li>
          <li><a href="cart.html"><div className="icon"><img alt="bag" className="unactive" src="assets/images/svg/bag.svg" /><img alt="bag" className="active" src="assets/images/svg/bag-fill.svg" /></div></a></li>
          <li><a href="wishlist.html"><div className="icon"><img alt="heart" className="unactive" src="assets/images/svg/heart.svg" /><img alt="heart" className="active" src="assets/images/svg/heart-fill.svg" /></div></a></li>
          <li className="active"><a href="profile.html"><div className="icon"><img alt="profile" className="unactive" src="assets/images/svg/profile.svg" /><img alt="profile" className="active" src="assets/images/svg/profile-fill.svg" /></div></a></li>
        </ul>
      </div>
    </>
  );
}
