import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Edit, Trash2, Eye, Package, Users, TrendingUp, Calendar } from 'lucide-react';
import { products } from '../data/products';
import { useNavigate } from 'react-router-dom';
import PasswordChangeForm from '../components/PasswordChangeForm';

interface AdminState {
  activeTab: string;
  isAuthenticated: boolean;
  password: string;
  loading: boolean;
  error: string | null;
  loginAttempts: number;
  lastAttempt: number;
}

const MAX_LOGIN_ATTEMPTS = 3;
const LOCKOUT_DURATION = 300000; // 5 minutes in milliseconds

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<AdminState>({
    activeTab: 'dashboard',
    isAuthenticated: false,
    password: '',
    loading: false,
    error: null,
    loginAttempts: 0,
    lastAttempt: 0
  });

  // Check if account is locked
  const isAccountLocked = useMemo(() => {
    const now = Date.now();
    return state.loginAttempts >= MAX_LOGIN_ATTEMPTS && 
           now - state.lastAttempt < LOCKOUT_DURATION;
  }, [state.loginAttempts, state.lastAttempt]);

  // Check login state from localStorage
  useEffect(() => {
    const auth = localStorage.getItem('isAdmin');
    const token = localStorage.getItem('adminToken');
    const expiresAt = localStorage.getItem('tokenExpiresAt');

    if (auth && token && expiresAt && Number(expiresAt) > Date.now()) {
      setState(prev => ({ ...prev, isAuthenticated: true }));
    }
  }, []);

  useEffect(() => {
    if (state.isAuthenticated) {
      // Generate a simple token (in production use JWT)
      const token = Math.random().toString(36).substring(2);
      const expiresAt = Date.now() + 3600000; // 1 hour
      
      localStorage.setItem('isAdmin', 'true');
      localStorage.setItem('adminToken', token);
      localStorage.setItem('tokenExpiresAt', expiresAt.toString());

      // Clear login attempts
      setState(prev => ({ ...prev, loginAttempts: 0 }));
    }
  }, [state.isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      if (isAccountLocked) {
        throw new Error(`Account locked. Please wait ${Math.round((LOCKOUT_DURATION - (Date.now() - state.lastAttempt)) / 1000 / 60)} minutes`);
      }

      // Check password strength
      if (state.password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }

      // Verify environment variable exists
      if (!import.meta.env.VITE_ADMIN_PASSWORD) {
        throw new Error('Admin password not configured. Please check your .env file');
      }

      // Simulate a delay for security (in production this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check password
      if (state.password === import.meta.env.VITE_ADMIN_PASSWORD) {
        setState(prev => ({ 
          ...prev, 
          isAuthenticated: true, 
          loading: false,
          loginAttempts: 0
        }));
      } else {
        setState(prev => ({ 
          ...prev, 
          loginAttempts: prev.loginAttempts + 1,
          lastAttempt: Date.now(),
          loading: false
        }));
      }
    } catch (err) {
      setState(prev => ({ 
        ...prev, 
        error: err instanceof Error ? err.message : 'An error occurred. Please check your admin credentials.',
        loading: false
      }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('tokenExpiresAt');
    setState(prev => ({ ...prev, isAuthenticated: false }));
    navigate('/');
  };

  const handlePasswordChange = async (currentPassword: string, newPassword: string) => {
    try {
      // Verify current password
      if (!import.meta.env.VITE_ADMIN_PASSWORD) {
        throw new Error('Admin password not configured. Please check your .env file');
      }

      if (currentPassword !== import.meta.env.VITE_ADMIN_PASSWORD) {
        setState(prev => ({ ...prev, error: 'Current password is incorrect' }));
        return;
      }

      // For development purposes, we'll just update localStorage
      localStorage.setItem('adminPassword', newPassword);
      
      setState(prev => ({ 
        ...prev, 
        error: null,
        success: 'Password changed successfully. Please log in again.'
      }));

      // Force logout after password change
      handleLogout();
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to change password. Please try again.'
      }));
    }
  };

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: TrendingUp },
    { id: 'products', name: 'Products', icon: Package },
    { id: 'orders', name: 'Orders', icon: Calendar },
    { id: 'customers', name: 'Customers', icon: Users },
    { id: 'password', name: 'Change Password', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg> },
    { id: 'logout', name: 'Logout', icon: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg> }
  ];

  const stats = [
    { name: 'Total Products', value: products.length, icon: Package, color: 'bg-blue-500' },
    { name: 'Active Orders', value: '12', icon: Calendar, color: 'bg-green-500' },
    { name: 'Total Customers', value: '156', icon: Users, color: 'bg-purple-500' },
    { name: 'Revenue (Month)', value: 'R15,420', icon: TrendingUp, color: 'bg-pink-500' },
  ];

  const recentOrders = [
    { id: '001', customer: 'Sarah Johnson', product: 'Princess Sofia Cake', amount: 'R450', status: 'Pending', date: '2025-01-15' },
    { id: '002', customer: 'Michael Chen', product: 'Wedding Cake', amount: 'R1200', status: 'Confirmed', date: '2025-01-14' },
    { id: '003', customer: 'Emma Williams', product: 'Cupcakes (12)', amount: 'R420', status: 'Completed', date: '2025-01-13' },
  ];

  if (!state.isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Login</h1>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={state.password}
                onChange={(e) => setState(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                placeholder="Enter admin password"
                required
                disabled={state.loading || isAccountLocked}
              />
            </div>
            <button
              type="submit"
              disabled={state.loading || isAccountLocked}
              className={`w-full bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 transition-colors ${
                state.loading || isAccountLocked ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {state.loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          {state.error && (
            <p className="mt-4 text-sm text-red-500">{state.error}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-2 border-gray-200 rounded-lg">
            <div className="flex space-x-4 border-b border-gray-200 p-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === 'logout') {
                      handleLogout();
                    } else {
                      setState(prev => ({ ...prev, activeTab: tab.id }));
                    }
                  }}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    state.activeTab === tab.id
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {React.createElement(tab.icon, { className: 'w-5 h-5' })}
                  {tab.name}
                </button>
              ))}
            </div>

            {state.activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.name} className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center">
                          <div className={`${stat.color} p-3 rounded-xl`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Orders</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Order ID</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Customer</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Product</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium text-gray-900">#{order.id}</td>
                            <td className="py-3 px-4 text-gray-700">{order.customer}</td>
                            <td className="py-3 px-4 text-gray-700">{order.product}</td>
                            <td className="py-3 px-4 font-medium text-gray-900">{order.amount}</td>
                            <td className="py-3 px-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                order.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-gray-700">{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {state.activeTab === 'password' && (
              <div className="space-y-8">
                <PasswordChangeForm onSubmit={handlePasswordChange} />
              </div>
            )}

            {state.activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-semibold text-gray-900">Products</h2>
                  <button className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-medium rounded-xl hover:from-pink-700 hover:to-rose-700 transition-all duration-200">
                    <Plus className="mr-2 h-5 w-5" />
                    Add Product
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left py-3 px-6 font-medium text-gray-600">Product</th>
                          <th className="text-left py-3 px-6 font-medium text-gray-600">Category</th>
                          <th className="text-left py-3 px-6 font-medium text-gray-600">Price</th>
                          <th className="text-left py-3 px-6 font-medium text-gray-600">Status</th>
                          <th className="text-left py-3 px-6 font-medium text-gray-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-4 px-6">
                              <div className="flex items-center">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-12 h-12 rounded-lg object-cover mr-4"
                                />
                                <div>
                                  <div className="font-medium text-gray-900">{product.name}</div>
                                  <div className="text-sm text-gray-500">{product.servings}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6 capitalize text-gray-700">{product.category}</td>
                            <td className="py-4 px-6 font-medium text-gray-900">R{product.price}</td>
                            <td className="py-4 px-6">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                product.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {product.availability ? 'Available' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" aria-label="View product">
                                  <Eye className="h-4 w-4" />
                                </button>
                                <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" aria-label="Edit product">
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" aria-label="Delete product">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {state.activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">Orders</h2>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <p className="text-gray-600">Order management functionality would be implemented here with real backend integration.</p>
                </div>
              </div>
            )}

            {state.activeTab === 'customers' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">Customers</h2>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <p className="text-gray-600">Customer management functionality would be implemented here with real backend integration.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
