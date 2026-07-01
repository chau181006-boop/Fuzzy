import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Order History | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"landing.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Order History</h3>\n</div>\n</div>\n</header>\n\n\n<section class=\"section-b-space pt-0\">\n<div class=\"custom-container\">\n<div class=\"empty-tab\">\n<img alt=\"empty-order\" class=\"img-fluid empty-img w-100\" src=\"assets/images/gif/order.gif\"/>\n<h2>No Order Available</h2>\n<h5 class=\"mt-3\">If you haven't made any order yet, do so now for a better life.</h5>\n</div>\n</div>\n</section>";

export default function EmptyOrderHistoryPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
