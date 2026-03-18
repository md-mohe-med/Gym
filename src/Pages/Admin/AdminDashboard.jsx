import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    getUsers, 
    createUser, 
    updateUser, 
    deleteUser, 
    getDashboardStats, 
    getPricing, 
    updatePricing,
    getAuth,
    clearAuth,
    logout 
} from '../../API-call';
import './AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({});
    const [pricing, setPricing] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { token } = getAuth();

    // Form states
    const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'user' });
    const [editingUser, setEditingUser] = useState(null);

    useEffect(() => {
        const { role } = getAuth();
        if (role !== 'admin') {
            navigate('/');
            return;
        }
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const [usersData, statsData, pricingData] = await Promise.all([
                getUsers(token),
                getDashboardStats(token),
                getPricing()
            ]);
            setUsers(usersData);
            setStats(statsData);
            setPricing(pricingData.data || pricingData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            await createUser(newUser, token);
            setNewUser({ username: '', email: '', password: '', role: 'user' });
            loadDashboardData();
            alert('User created successfully!');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            await updateUser(editingUser.id, editingUser, token);
            setEditingUser(null);
            loadDashboardData();
            alert('User updated successfully!');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await deleteUser(userId, token);
            loadDashboardData();
            alert('User deleted successfully!');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdatePricing = async (updatedPricing) => {
        try {
            await updatePricing({ data: JSON.stringify(updatedPricing) }, token);
            setPricing(updatedPricing);
            alert('Pricing updated successfully!');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleLogout = async () => {
        try {
            await logout(token);
            clearAuth();
            navigate('/login');
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    const updatePricingPlan = (index, field, value) => {
        const updated = [...pricing];
        updated[index] = { ...updated[index], [field]: value };
        setPricing(updated);
    };

    const updatePricingFeature = (planIndex, featureIndex, value) => {
        const updated = [...pricing];
        updated[planIndex].features[featureIndex] = value;
        setPricing(updated);
    };

    const renderDashboard = () => (
        <div className="dashboard-overview">
            <h2>Dashboard Overview</h2>
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Users</h3>
                    <p className="stat-number">{stats.total_users || 0}</p>
                </div>
                <div className="stat-card">
                    <h3>Admins</h3>
                    <p className="stat-number">{stats.admin_count || 0}</p>
                </div>
                <div className="stat-card">
                    <h3>Regular Users</h3>
                    <p className="stat-number">{stats.user_count || 0}</p>
                </div>
            </div>
        </div>
    );

    const renderUserManagement = () => (
        <div className="user-management">
            <h2>User Management</h2>
            
            <div className="create-user-section">
                <h3>Create New User</h3>
                <form onSubmit={handleCreateUser} className="create-user-form">
                    <input
                        type="text"
                        placeholder="Username"
                        value={newUser.username}
                        onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                        required
                    />
                    <select
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                    <button type="submit" className="btn-primary">Create User</button>
                </form>
            </div>

            <div className="users-list">
                <h3>All Users</h3>
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`role-badge ${user.role}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>
                                    <button 
                                        onClick={() => setEditingUser(user)}
                                        className="btn-edit"
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteUser(user.id)}
                                        className="btn-delete"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {editingUser && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Edit User</h3>
                        <form onSubmit={handleUpdateUser}>
                            <input
                                type="text"
                                value={editingUser.username}
                                onChange={(e) => setEditingUser({...editingUser, username: e.target.value})}
                            />
                            <input
                                type="email"
                                value={editingUser.email}
                                onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                            />
                            <select
                                value={editingUser.role}
                                onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                            <div className="modal-actions">
                                <button type="submit" className="btn-primary">Update</button>
                                <button 
                                    type="button" 
                                    onClick={() => setEditingUser(null)}
                                    className="btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );

    const renderPricingManagement = () => (
        <div className="pricing-management">
            <h2>Pricing Management</h2>
            <p className="section-description">
                Edit pricing plans. Changes will be reflected on the website immediately.
            </p>
            
            <div className="pricing-editor">
                {pricing.map((plan, planIndex) => (
                    <div key={planIndex} className="pricing-plan-editor">
                        <h3>Plan {planIndex + 1}</h3>
                        <div className="form-group">
                            <label>Name:</label>
                            <input
                                type="text"
                                value={plan.name}
                                onChange={(e) => updatePricingPlan(planIndex, 'name', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Price ($):</label>
                            <input
                                type="number"
                                value={plan.price}
                                onChange={(e) => updatePricingPlan(planIndex, 'price', parseInt(e.target.value))}
                            />
                        </div>
                        <div className="form-group">
                            <label>Period:</label>
                            <input
                                type="text"
                                value={plan.period}
                                onChange={(e) => updatePricingPlan(planIndex, 'period', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Features:</label>
                            {plan.features.map((feature, featureIndex) => (
                                <input
                                    key={featureIndex}
                                    type="text"
                                    value={feature}
                                    onChange={(e) => updatePricingFeature(planIndex, featureIndex, e.target.value)}
                                    className="feature-input"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            <button 
                onClick={() => handleUpdatePricing(pricing)}
                className="btn-primary save-btn"
            >
                Save Pricing Changes
            </button>
        </div>
    );

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="admin-dashboard">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h1>Admin Panel</h1>
                </div>
                <nav className="sidebar-nav">
                    <button 
                        className={activeTab === 'dashboard' ? 'active' : ''}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        Dashboard
                    </button>
                    <button 
                        className={activeTab === 'users' ? 'active' : ''}
                        onClick={() => setActiveTab('users')}
                    >
                        User Management
                    </button>
                    <button 
                        className={activeTab === 'pricing' ? 'active' : ''}
                        onClick={() => setActiveTab('pricing')}
                    >
                        Pricing Management
                    </button>
                </nav>
                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="btn-logout">
                        Logout
                    </button>
                </div>
            </aside>

            <main className="main-content">
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError('')}>×</button>
                    </div>
                )}

                {activeTab === 'dashboard' && renderDashboard()}
                {activeTab === 'users' && renderUserManagement()}
                {activeTab === 'pricing' && renderPricingManagement()}
            </main>
        </div>
    );
}

export default AdminDashboard;
