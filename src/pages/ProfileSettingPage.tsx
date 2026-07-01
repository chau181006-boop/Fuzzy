import { type FormEvent, useEffect, useState } from 'react';

import { authStore, useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

export default function ProfileSettingPage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  useEffect(() => {
    document.title = 'Profile | Fuzzy';
    document.body.className = '';
    return initializeFuzzyPage();
  }, []);

  useEffect(() => {
    if (!token) {
      navigateTo('/login.html');
      return;
    }
    authStore.loadProfile();
  }, [token]);

  useEffect(() => {
    setName(user?.name || '');
    setPhone(user?.phone || '');
  }, [user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await authStore.updateProfile({ name, phone });
      navigateTo('/profile.html');
    } catch {
      return undefined;
    }
  };

  return (
    <>
      <header className="profile-header section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <a href="profile.html">
              <i className="iconsax back-btn" data-icon="arrow-left"></i>
            </a>
            <h3>Profile</h3>
          </div>
          <div className="profile-setting-pic mx-auto">
            <img alt="profile" className="img-fluid img" src="assets/images/icons/profile.jpg" />
          </div>
        </div>
      </header>

      <form className="theme-form profile-setting mt-5" onSubmit={handleSubmit}>
        <div className="custom-container">
          <div className="form-group d-block">
            <label className="form-label" htmlFor="inputname">Name</label>
            <div className="form-input mb-4">
              <input className="form-control" id="inputname" onChange={(event) => setName(event.target.value)} required type="text" value={name} />
              <i className="iconsax icons" data-icon="user-1"></i>
            </div>
          </div>
          <div className="form-group d-block">
            <label className="form-label" htmlFor="inputuseremail">Email id</label>
            <div className="form-input mb-4">
              <input className="form-control" disabled id="inputuseremail" type="email" value={user?.email || ''} />
              <i className="iconsax icons" data-icon="mail"></i>
            </div>
          </div>
          <div className="form-group d-block">
            <label className="form-label" htmlFor="inputusernumber">Phone Number</label>
            <div className="form-input">
              <input className="form-control" id="inputusernumber" onChange={(event) => setPhone(event.target.value)} type="text" value={phone} />
              <i className="iconsax icons" data-icon="phone"></i>
            </div>
          </div>
          {error ? <p className="auth-message auth-message-error">{error}</p> : null}
          <div className="footer-modal d-flex gap-3">
            <a className="btn gray-btn btn-inline mt-0 w-50" href="profile.html">Cancel</a>
            <button className="theme-btn btn btn-inline mt-0 w-50" disabled={loading} type="submit">{loading ? 'Saving...' : 'Save'}</button>
          </div>
        </div>
      </form>

      <section className="panel-space"></section>
    </>
  );
}
