import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Create a New Password | Fuzzy";
const bodyClass = "auth-body";
const html = "<div class=\"auth-img\">\n<img alt=\"auth_bg\" class=\"img-fluid auth-bg\" src=\"assets/images/background/auth_bg.jpg\"/>\n<div class=\"auth-content\">\n<div>\n<h2>Create a New Password</h2>\n</div>\n</div>\n</div>\n<form class=\"auth-form\">\n<div class=\"custom-container\">\n<div class=\"form-group\">\n<label class=\"form-label\" for=\"inputPassword1\">Password</label>\n<div class=\"form-input\">\n<input class=\"form-control\" id=\"inputPassword1\" placeholder=\"Enter New Password\" type=\"password\"/>\n<i class=\"iconsax icons\" data-icon=\"key\"></i>\n</div>\n</div>\n<div class=\"form-group\">\n<label class=\"form-label\" for=\"inputPassword2\">Password</label>\n<div class=\"form-input\">\n<input class=\"form-control\" id=\"inputPassword2\" placeholder=\"Enter Confirm Password\" type=\"password\"/>\n<i class=\"iconsax icons\" data-icon=\"key\"></i>\n</div>\n</div>\n<a class=\"btn auth-btn w-100\" href=\"login.html\" role=\"button\">Reset Password</a>\n</div>\n</form>";

export default function ResetPasswordPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
