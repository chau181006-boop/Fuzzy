import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Saved Address | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"profile.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Saved Address</h3>\n</div>\n</div>\n</header>\n\n\n<section class=\"shipping-details-sec\">\n<div class=\"custom-container\">\n<ul class=\"address-list\">\n<li>\n<div class=\"shipping-address\">\n<div class=\"d-flex align-items-center justify-content-between\">\n<div class=\"form-check\">\n<input checked=\"\" class=\"form-check-input\" id=\"radio1\" name=\"flexRadioDefault\" type=\"radio\"/>\n<label class=\"form-check-label\" for=\"radio1\">Home</label>\n</div>\n</div>\n<div class=\"address-details\">\n<p>3501 Maloy Court, East Emhurst, New York City, NY 11369</p>\n<h5 class=\"content-number\">Phone no. : <span> 78596 0000</span></h5>\n</div>\n</div>\n</li>\n<li>\n<div class=\"shipping-address\">\n<div class=\"d-flex align-items-center justify-content-between\">\n<div class=\"form-check\">\n<input class=\"form-check-input\" id=\"radio2\" name=\"flexRadioDefault\" type=\"radio\"/>\n<label class=\"form-check-label\" for=\"radio2\">Office</label>\n</div>\n</div>\n<div class=\"address-details\">\n<p>8502-8503 Preston Rd. Inglewood Street, Maine 98380</p>\n<h5 class=\"content-number\">Phone no. : <span> 12100 0023</span></h5>\n</div>\n</div>\n</li>\n</ul>\n<div class=\"apply-btn\">\n<a class=\"btn theme-btn w-100\" href=\"profile.html\">apply</a>\n</div>\n</div>\n</section>\n\n\n<section class=\"panel-space\"></section>";

export default function ManageAddressPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
