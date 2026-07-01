import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Notification | Fuzzy";
const bodyClass = "";
const html = "<header class=\"section-t-space\">\n<div class=\"custom-container\">\n<div class=\"header-panel\">\n<a href=\"landing.html\">\n<i class=\"iconsax back-btn\" data-icon=\"arrow-left\"></i>\n</a>\n<h3>Notification</h3>\n</div>\n</div>\n</header>\n\n\n<section class=\"section-b-space pt-0\">\n<div class=\"custom-container\">\n<div class=\"empty-tab\">\n<img alt=\"empty-bell\" class=\"img-fluid empty-img w-100\" src=\"assets/images/gif/notifiction.gif\"/>\n<h2>No Notifications Found!!</h2>\n<h5 class=\"mt-3\">You don’t have new notification right now. If we received anything we will notify you.</h5>\n<a class=\"btn theme-btn w-100 mt-5\" href=\"notification.html\" role=\"button\">Refresh</a>\n</div>\n</div>\n</section>";

export default function EmptyNotificationPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
