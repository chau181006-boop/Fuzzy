import { useEffect, useMemo, useState } from 'react';

import CartPage from './pages/CartPage';
import AdminReviewsPage from './pages/AdminReviewsPage';
import AdminProductsPage from './pages/AdminProductsPage';
import CategoriesPage from './pages/CategoriesPage';
import CheckoutPage from './pages/CheckoutPage';
import CouponPage from './pages/CouponPage';
import CreateAccountPage from './pages/CreateAccountPage';
import EmptyCartPage from './pages/EmptyCartPage';
import EmptyNotificationPage from './pages/EmptyNotificationPage';
import EmptyOrderHistoryPage from './pages/EmptyOrderHistoryPage';
import EmptySearchPage from './pages/EmptySearchPage';
import EmptyWishlistPage from './pages/EmptyWishlistPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import HelpPage from './pages/HelpPage';
import IndexPage from './pages/IndexPage';
import LandingPage from './pages/LandingPage';
import LanguagePage from './pages/LanguagePage';
import LoginPage from './pages/LoginPage';
import ManageAddressPage from './pages/ManageAddressPage';
import ManagePaymentPage from './pages/ManagePaymentPage';
import NewAddressPage from './pages/NewAddressPage';
import NewCardPage from './pages/NewCardPage';
import NotificationPage from './pages/NotificationPage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import OtpPage from './pages/OtpPage';
import PageListingPage from './pages/PageListingPage';
import PaymentPage from './pages/PaymentPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import Product2DetailsPage from './pages/Product2DetailsPage';
import ProfileSettingPage from './pages/ProfileSettingPage';
import ProfilePage from './pages/ProfilePage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import SearchPage from './pages/SearchPage';
import SettingPage from './pages/SettingPage';
import ShippingAddressPage from './pages/ShippingAddressPage';
import ShippingPage from './pages/ShippingPage';
import ShopPage from './pages/ShopPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import WishlistPage from './pages/WishlistPage';
import ProductsApiPage from './pages/ProductsApiPage';
import './App.css';

const routes = {
  'cart.html': CartPage,
  'admin-reviews.html': AdminReviewsPage,
  'admin-products.html': AdminProductsPage,
  'categories.html': CategoriesPage,
  'checkout.html': CheckoutPage,
  'coupon.html': CouponPage,
  'create-account.html': CreateAccountPage,
  'empty-cart.html': EmptyCartPage,
  'empty-notification.html': EmptyNotificationPage,
  'empty-order-history.html': EmptyOrderHistoryPage,
  'empty-search.html': EmptySearchPage,
  'empty-wishlist.html': EmptyWishlistPage,
  'forgot-password.html': ForgotPasswordPage,
  'help.html': HelpPage,
  'index.html': IndexPage,
  'landing.html': LandingPage,
  'language.html': LanguagePage,
  'login.html': LoginPage,
  'manage-address.html': ManageAddressPage,
  'manage-payment.html': ManagePaymentPage,
  'new-address.html': NewAddressPage,
  'new-card.html': NewCardPage,
  'notification.html': NotificationPage,
  'order-details.html': OrderDetailsPage,
  'order-history.html': OrderHistoryPage,
  'order-tracking.html': OrderTrackingPage,
  'otp.html': OtpPage,
  'page-listing.html': PageListingPage,
  'payment.html': PaymentPage,
  'product-details.html': ProductDetailsPage,
  'product2-details.html': Product2DetailsPage,
  'profile-setting.html': ProfileSettingPage,
  'profile.html': ProfilePage,
  'reset-password.html': ResetPasswordPage,
  'search.html': SearchPage,
  'setting.html': SettingPage,
  'shipping-address.html': ShippingAddressPage,
  'shipping.html': ShippingPage,
  'shop.html': ShopPage,
  'terms-conditions.html': TermsConditionsPage,
  'wishlist.html': WishlistPage,
};

type RouteKey = keyof typeof routes;

const normalizePath = (pathname: string): string => {
  if (pathname === '/' || pathname === '') return 'index.html';
  return pathname.replace(/^\//, '') || 'index.html';
};

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  const route = useMemo(() => normalizePath(pathname), [pathname]);
  const isApiPage = pathname === '/products-api' || pathname === '/api-demo.html';
  const Page = routes[route as RouteKey] ?? IndexPage;

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if (anchor.target === '_blank' || /^https?:\/\//i.test(href)) return;

      const url = new URL(href, window.location.href);
      const nextPath = url.pathname;
      const nextRoute = normalizePath(nextPath);

      if (nextRoute in routes || nextPath === '/products-api' || nextPath === '/api-demo.html') {
        event.preventDefault();
        window.history.pushState({}, '', nextPath + url.search + url.hash);
        setPathname(nextPath);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (isApiPage) return <ProductsApiPage />;

  return <Page key={route} />;
}

export default App;
