import StaticHtmlPage from '../components/StaticHtmlPage';

const title = "OTP Verification | Fuzzy";
const bodyClass = "auth-body";
const html = "<div class=\"auth-img\">\n<img alt=\"auth_bg\" class=\"img-fluid auth-bg\" src=\"assets/images/background/auth_bg.jpg\"/>\n<div class=\"auth-content\">\n<div>\n<h2>OTP Verification</h2>\n</div>\n</div>\n</div>\n<div class=\"custom-container\">\n<div class=\"otp-verification\">\n<h4>We have sent a verification code to</h4>\n<h4 class=\"otp-number mt-2\">+91 635 546 23098</h4>\n</div>\n<form class=\"otp-form\">\n<div class=\"form-input dark-border-gradient\">\n<input class=\"form-control active\" id=\"five1\" onfocus=\"onFocusEvent(1)\" onkeyup=\"onKeyUpEvent(1, event)\" placeholder=\"0\" type=\"number\"/>\n</div>\n<div class=\"form-input dark-border-gradient\">\n<input class=\"form-control\" id=\"five2\" onfocus=\"onFocusEvent(2)\" onkeyup=\"onKeyUpEvent(2, event)\" placeholder=\"0\" type=\"number\"/>\n</div>\n<div class=\"form-input dark-border-gradient\">\n<input class=\"form-control\" id=\"five3\" onfocus=\"onFocusEvent(3)\" onkeyup=\"onKeyUpEvent(3, event)\" placeholder=\"0\" type=\"number\"/>\n</div>\n<div class=\"form-input dark-border-gradient\">\n<input class=\"form-control\" id=\"five4\" onfocus=\"onFocusEvent(4)\" onkeyup=\"onKeyUpEvent(4, event)\" placeholder=\"0\" type=\"number\"/>\n</div>\n<div class=\"form-input dark-border-gradient\">\n<input class=\"form-control\" id=\"five5\" onfocus=\"onFocusEvent(5)\" onkeyup=\"onKeyUpEvent(5, event)\" placeholder=\"0\" type=\"number\"/>\n</div>\n</form>\n<a class=\"btn auth-btn w-100\" href=\"reset-password.html\" role=\"button\">Verify</a>\n</div>";

export default function OtpPage() {
  return <StaticHtmlPage title={title} bodyClass={bodyClass} html={html} />;
}
