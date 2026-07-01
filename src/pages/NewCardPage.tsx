import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Add New Card | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"payment.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Add New Card</h3>\n</div>\n</div>\n</header>\n\n\n<section class=\"section-b-space\">\n<div class=\"custom-container\">\n<form class=\"address-form\">\n<div class=\"form-group\">\n<label class=\"form-label\">Card Number</label>\n<div class=\"form-input mb-3\">\n<input class=\"form-control\" placeholder=\"Enter card number\" type=\"text\"/>\n</div>\n</div>\n<div class=\"form-group\">\n<label class=\"form-label\">Card Holder Name</label>\n<div class=\"form-input mb-3\">\n<input class=\"form-control\" placeholder=\"Enter card holder name\" type=\"text\"/>\n</div>\n</div>\n<div class=\"row\">\n<div class=\"col-5\">\n<div class=\"form-group\">\n<label class=\"form-label\">CVV</label>\n<div class=\"form-input mb-3\"><input class=\"form-control\" placeholder=\"Enter cvv\" type=\"password\"/></div>\n</div>\n</div>\n<div class=\"col-7\">\n<div class=\"form-group\">\n<label class=\"form-label\">Exp. Date</label>\n<div class=\"form-input mb-3\">\n<input class=\"form-control\" type=\"date\"/>\n</div>\n</div>\n</div>\n</div>\n<a class=\"btn theme-btn mt-5 w-100\" href=\"payment.html\">Add Card</a>\n</form>\n</div>\n</section>";

export default function NewCardPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
