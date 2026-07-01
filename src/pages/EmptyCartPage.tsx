import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "My Cart | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"landing.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>My Cart</h3>\n</div>\n</div>\n</header>\n\n\n<div class=\"custom-container\">\n<div class=\"empty-tab\">\n<img alt=\"empty-cart\" class=\"img-fluid empty-img w-100\" src=\"assets/images/gif/cart.gif\"/>\n<h2>Your luggage is empty.</h2>\n<h5 class=\"mt-3\">Check out our top products to get the right one for you.</h5>\n<a class=\"btn theme-btn w-100 mt-3 mb-3\" href=\"landing.html\" role=\"button\">Start Shopping</a>\n</div>\n</div>";

export default function EmptyCartPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
