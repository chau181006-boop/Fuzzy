import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Wishlist | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"landing.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Wishlist</h3>\n</div>\n</div>\n</header>\n\n\n<section class=\"section-b-space pt-0\">\n<div class=\"custom-container\">\n<div class=\"empty-tab\">\n<img alt=\"empty-wishlist\" class=\"img-fluid empty-img img1 w-100\" src=\"assets/images/gif/wishlist.gif\"/>\n<h2>Your Wishlist is Empty!!</h2>\n<h5 class=\"mt-3\">If you haven't made any wishes yet, do so now for a better life.</h5>\n<a class=\"btn theme-btn w-100 mt-5\" href=\"landing.html\" role=\"button\">Add Now</a>\n</div>\n</div>\n</section>";

export default function EmptyWishlistPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
