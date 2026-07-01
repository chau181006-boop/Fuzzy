import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Search | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"landing.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Search</h3>\n</div>\n</div>\n</header>\n\n\n<section>\n<div class=\"custom-container\">\n<form class=\"theme-form search-head\">\n<div class=\"form-group\">\n<div class=\"form-input\">\n<input class=\"form-control search\" id=\"inputusername\" placeholder=\"Search here...\" type=\"text\"/>\n<i class=\"iconsax search-icon\" data-icon=\"search-normal-2\"></i>\n</div>\n</div>\n</form>\n</div>\n</section>\n\n\n<section class=\"section-b-space pt-0\">\n<div class=\"custom-container\">\n<div class=\"empty-tab\">\n<img alt=\"empty-search\" class=\"img-fluid empty-img w-100\" src=\"assets/images/gif/search.gif\"/>\n<h2>No Result to Show</h2>\n<h5 class=\"mt-3\">Please check your spelling or try different key word.</h5>\n</div>\n</div>\n</section>";

export default function EmptySearchPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
