import { type FormEvent, useEffect, useState } from 'react';

import { authStore, useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

export default function CreateAccountPage() {
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    document.title = "Let's you in | Fuzzy";
    document.body.className = 'auth-body';
    return initializeFuzzyPage();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await authStore.register({ name, email, password });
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
            <h2>Let's you in</h2>
            <h4 className="p-0">Hey, You have been missed!</h4>
          </div>
        </div>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="custom-container">
          <div className="form-group">
            <label className="form-label" htmlFor="inputusername">Name</label>
            <div className="form-input mb-4">
              <input className="form-control" id="inputusername" onChange={(event) => setName(event.target.value)} placeholder="Enter Your Name" required type="text" value={name} />
              <i className="iconsax icons" data-icon="user-1"></i>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="inputemail">Email id</label>
            <div className="form-input mb-4">
              <input className="form-control" id="inputemail" onChange={(event) => setEmail(event.target.value)} placeholder="Enter Your Email" required type="email" value={email} />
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
          {error ? <p className="auth-message auth-message-error">{error}</p> : null}
          <div className="submit-btn">
            <button className="btn auth-btn w-100" disabled={loading} type="submit">{loading ? 'Creating...' : 'Sign Up'}</button>
          </div>
          <div className="division">
            <span>OR</span>
          </div>
          <h4 className="signup pt-0">Already have an account ?<a href="login.html"> Sign in</a></h4>
        </div>
      </form>
    </>
  );
}
