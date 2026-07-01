import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Setting | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"profile.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Setting</h3>\n</div>\n</div>\n</header>\n\n\n<section>\n<div class=\"custom-container\">\n<ul class=\"notification-setting\">\n<li>\n<div class=\"notification pt-0\">\n<h5 class=\"fw-semibold theme-color\">Dark/Light</h5>\n<div class=\"switch-btn\">\n<input id=\"dark-switch\" type=\"checkbox\"/>\n</div>\n</div>\n</li>\n<li>\n<div class=\"notification\">\n<h5 class=\"fw-semibold theme-color\">RTL</h5>\n<div class=\"switch-btn\">\n<input id=\"dir-switch\" type=\"checkbox\"/>\n</div>\n</div>\n</li>\n<li>\n<div class=\"notification pb-0\">\n<h5 class=\"fw-semibold theme-color\">Notification</h5>\n<div class=\"switch-btn\">\n<input type=\"checkbox\"/>\n</div>\n</div>\n</li>\n</ul>\n</div>\n</section>\n\n\n<section class=\"panel-space\"></section>";

export default function SettingPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
