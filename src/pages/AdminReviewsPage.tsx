import { useEffect, useState } from 'react';

import { adminApi, type AdminReview, type AuthUser } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

export default function AdminReviewsPage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [activeTab, setActiveTab] = useState<'reviews' | 'users'>('reviews');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Admin Controls | Fuzzy';
    document.body.className = '';
    return initializeFuzzyPage();
  }, []);

  const loadData = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const [nextReviews, nextUsers] = await Promise.all([
        adminApi.reviews(token),
        adminApi.users(token),
      ]);
      setReviews(nextReviews);
      setUsers(nextUsers);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Cannot load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || user?.role !== 'admin') {
      navigateTo('/login.html');
      return;
    }

    loadData();
  }, [token, user]);

  const updateReview = async (review: AdminReview, status: 'approved' | 'rejected') => {
    if (!token) return;
    try {
      const updated = await adminApi.updateReview(token, review.id, {
        status,
        adminNote: status === 'approved' ? 'Approved by admin' : 'Rejected by admin',
      });
      setReviews((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      
      // If the review has an associated user, refresh the users list
      if (review.userId) {
        const nextUsers = await adminApi.users(token);
        setUsers(nextUsers);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Cannot update review');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user account? This action cannot be undone.')) {
      return;
    }
    if (!token) return;
    try {
      await adminApi.deleteUser(token, userId);
      setUsers((current) => current.filter((u) => u.id !== userId));
      
      // Refresh reviews
      const nextReviews = await adminApi.reviews(token);
      setReviews(nextReviews);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Cannot delete user');
    }
  };

  return (
    <>
      <header className="section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <a href="profile.html">
              <i className="iconsax back-btn" data-icon="arrow-left"></i>
            </a>
            <h3>Admin Reviews & Users</h3>
          </div>
        </div>
      </header>

      <section className="section-b-space">
        <div className="custom-container">
          {error ? <p className="auth-message auth-message-error">{error}</p> : null}

          {/* Custom navigation tabs */}
          <div className="admin-tabs-container">
            <button
              className={`admin-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
              type="button"
            >
              Pending Reviews ({reviews.length})
            </button>
            <button
              className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
              type="button"
            >
              User Accounts ({users.length})
            </button>
          </div>

          {loading ? (
            <p className="auth-message">Loading data...</p>
          ) : activeTab === 'reviews' ? (
            <div className="admin-review-list">
              {reviews.length === 0 ? (
                <p className="auth-message">No reviews available</p>
              ) : (
                reviews.map((review) => {
                  const associatedUser = users.find((u) => u.id === review.userId);
                  return (
                    <div className="admin-review-item" key={review.id}>
                      <div className="admin-review-head">
                        <div>
                          <h4>{review.type}</h4>
                          <h5>{new Date(review.createdAt).toLocaleString()}</h5>
                        </div>
                        <span className={`review-status review-status-${review.status}`}>{review.status}</span>
                      </div>
                      <pre>{JSON.stringify(review.snapshot, null, 2)}</pre>
                      
                      {associatedUser && (
                        <div className="admin-associated-user-card">
                          <h5>Associated User: {associatedUser.name}</h5>
                          <p>
                            <strong>Email:</strong> {associatedUser.email}
                          </p>
                          <div className="d-flex align-items-center gap-3 flex-wrap">
                            <span className="user-info-badge">
                              Status: <strong className={`status-text status-${associatedUser.status}`}>{associatedUser.status}</strong>
                            </span>
                            <span className="user-info-badge">
                              Review: <strong className={`status-text review-${associatedUser.reviewStatus}`}>{associatedUser.reviewStatus}</strong>
                            </span>
                          </div>
                          {associatedUser.role !== 'admin' && (
                            <div className="d-flex gap-2 mt-3">
                              <button 
                                className="btn btn-inline btn-delete-red mt-0 py-1 px-3" 
                                onClick={() => handleDeleteUser(associatedUser.id)} 
                                type="button"
                              >
                                Delete User
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="admin-review-actions mt-3">
                        <button className="btn gray-btn btn-inline mt-0" onClick={() => updateReview(review, 'rejected')} type="button">Reject Review</button>
                        <button className="theme-btn btn btn-inline mt-0" onClick={() => updateReview(review, 'approved')} type="button">Approve Review</button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="admin-user-list">
              {users.length === 0 ? (
                <p className="auth-message">No users found</p>
              ) : (
                users.map((userItem) => (
                  <div className="admin-review-item mb-3" key={userItem.id}>
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                      <div className="admin-user-info-block">
                        <h4>
                          {userItem.name} 
                          {userItem.role === 'admin' && <span className="admin-role-badge">Admin</span>}
                        </h4>
                        <p><strong>Email:</strong> {userItem.email}</p>
                        <p><strong>Phone:</strong> {userItem.phone || 'N/A'}</p>
                        <p><strong>Registered:</strong> {new Date(userItem.createdAt).toLocaleString()}</p>
                        <div className="d-flex gap-3 mt-3 flex-wrap">
                          <span className={`review-status review-status-${userItem.status === 'active' ? 'approved' : 'rejected'}`}>
                            Status: {userItem.status}
                          </span>
                          <span className={`review-status review-status-${userItem.reviewStatus}`}>
                            Review: {userItem.reviewStatus}
                          </span>
                        </div>
                      </div>

                      {userItem.role !== 'admin' && (
                        <div className="admin-user-actions-block">
                          <button
                            className="btn btn-inline btn-delete-red py-2 w-100 mt-0"
                            onClick={() => handleDeleteUser(userItem.id)}
                            type="button"
                          >
                            Delete Account
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
