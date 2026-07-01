import { type FormEvent, useEffect, useState } from 'react';

import { authStore, useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

export default function LoginPage() {
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    document.title = 'Hello Again! | Fuzzy';
    document.body.className = 'auth-body';
    return initializeFuzzyPage();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await authStore.login({ email, password });
      navigateTo('/landing.html');
    } catch {
      return undefined;
    }
  };

  return (
    <>
      <div className="auth-img">
        <img alt="auth_bg" className="img-fluid auth-bg" src="assets/images/background/auth_bg.jpg" />
        <div className="auth-content">
          <div>
            <h2>Hello Again!</h2>
            <h4 className="p-0">Welcome back, You have been missed!</h4>
          </div>
        </div>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="custom-container">
          <div className="form-group">
            <label className="form-label" htmlFor="inputusername">Email id</label>
            <div className="form-input mb-4">
              <input className="form-control" id="inputusername" onChange={(event) => setEmail(event.target.value)} placeholder="Enter Your Email" required type="email" value={email} />
              <i className="iconsax icons" data-icon="mail"></i>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="inputPassword">Password</label>
            <div className="form-input">
              <input className="form-control" id="inputPassword" minLength={6} onChange={(event) => setPassword(event.target.value)} placeholder="Enter Your Password" required type="password" value={password} />
              <i className="iconsax icons" data-icon="key"></i>
            </div>
          </div>
          <div className="option mt-3">
            <div className="form-check">
              <input className="form-check-input" id="flexCheckDefault" type="checkbox" />
              <label className="form-check-label" htmlFor="flexCheckDefault">Remember me</label>
            </div>
            <a className="forgot" href="forgot-password.html">Forgot password?</a>
          </div>
          {error ? <p className="auth-message auth-message-error">{error}</p> : null}
          <div className="submit-btn">
            <button className="btn auth-btn w-100" disabled={loading} type="submit">{loading ? 'Signing In...' : 'Sign In'}</button>
          </div>
          <div className="division">
            <span>OR</span>
          </div>
          <ul className="social-media">
            <li><a href="https://www.facebook.com/login/" rel="noreferrer" target="_blank"><img alt="facebook" className="img-fluid icons" src="assets/images/svg/facebook.svg" /></a></li>
            <li><a href="https://www.google.co.in/" rel="noreferrer" target="_blank"><img alt="google" className="img-fluid icons" src="assets/images/svg/google.svg" /></a></li>
            <li><a href="https://www.apple.com/in/" rel="noreferrer" target="_blank"><img alt="apple" className="img-fluid icons" src="assets/images/svg/apple.svg" /></a></li>
          </ul>
          <h4 className="signup">Don't have an account ?<a href="create-account.html"> Sign up</a></h4>
        </div>
      </form>
    </>
  );
}
