import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "Forgot Password? | Fuzzy";
const bodyClass = "auth-body";
const html = "<div class=\"auth-img\">\n<img alt=\"auth_bg\" class=\"img-fluid auth-bg\" src=\"assets/images/background/auth_bg.jpg\"/>\n<div class=\"auth-content\">\n<div>\n<h2>Forgot Password?</h2>\n</div>\n</div>\n</div>\n<form class=\"auth-form\">\n<div class=\"custom-container\">\n<div class=\"form-group\">\n<label class=\"form-label\" for=\"inputusername\">Email id</label>\n<div class=\"form-input mb-4\">\n<input class=\"form-control\" id=\"inputusername\" placeholder=\"Enter Your Email\" type=\"text\"/>\n<i class=\"iconsax icons\" data-icon=\"mail\"></i>\n</div>\n</div>\n<div class=\"submit-btn\">\n<a class=\"btn auth-btn w-100\" href=\"otp.html\">Send OTP</a>\n</div>\n</div>\n</form>";

export default function ForgotPasswordPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
