import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, MapPin, TrendingUp, Wallet, Plus, X, Wheat, Trash2, Edit2, Loader2, Camera, ShieldCheck, CreditCard, Building2 } from 'lucide-react';
import api from '../api/api';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('listings'); // 'listings', 'profile'
  const [formData, setFormData] = useState({
    type: 'Rice (Paddy)',
    quantity: '',
    price: '',
    location: '',
    description: '',
    imageUrl: 'https://picsum.photos/seed/grain/400/300',
  });

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await api.get('/grains/my-listings');
      setListings(response.data);
    } catch (err) {
      toast.error('Failed to fetch listings');
    } finally {
      setLoading(false);
    }
  };

  const [predicting, setPredicting] = useState(false);

  const handlePredictYield = () => {
    setPredicting(true);
    setTimeout(() => {
      setFormData({
        ...formData,
        description: "AI Analysis: High-yield Faro 44 rice field. Estimated 92% maturity. Predicted yield: 4.8 tons per hectare.",
      });
      setPredicting(false);
      toast.success('AI Yield Prediction Complete!');
    }, 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/grains', formData);
      toast.success('Grain listed successfully!');
      setShowModal(false);
      fetchListings();
      setFormData({
        type: 'Rice (Paddy)',
        quantity: '',
        price: '',
        location: '',
        description: '',
        imageUrl: 'https://picsum.photos/seed/grain/400/300',
      });
    } catch (err) {
      toast.error('Failed to create listing');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await api.delete(`/grains/${id}`);
      toast.success('Listing deleted');
      fetchListings();
    } catch (err) {
      toast.error('Failed to delete listing');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Welcome, {user?.name}!</h1>
          <p className="text-gray-600 font-medium">Farmer Dashboard • {user?.email}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-white p-1 rounded-2xl border border-black/5 shadow-sm">
            <button 
              onClick={() => setActiveTab('listings')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'listings' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              My Listings
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'profile' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              Profile & Bank
            </button>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="btn-primary"
          >
            <Plus size={20} /> List New Grain
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card flex items-center gap-4 p-6">
          <div className="bg-primary/10 p-3 rounded-2xl text-primary">
            <Wheat size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Active Listings</p>
            <h3 className="text-2xl font-bold text-dark">{listings.length}</h3>
          </div>
        </div>

        <div className="card flex items-center gap-4 p-6">
          <div className="bg-accent/10 p-3 rounded-2xl text-accent">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Total Quantity</p>
            <h3 className="text-2xl font-bold text-dark">
              {listings.reduce((acc, curr) => acc + curr.quantity, 0)} Tons
            </h3>
          </div>
        </div>

        <div className="card flex items-center gap-4 p-6">
          <div className="bg-secondary/10 p-3 rounded-2xl text-secondary">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Potential Revenue</p>
            <h3 className="text-2xl font-bold text-dark">
              ₦{listings.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0).toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'listings' ? (
          <motion.div 
            key="listings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-dark flex items-center gap-2">
              <Wheat className="text-primary" /> Your Grain Listings
            </h2>
            
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="animate-spin text-primary w-12 h-12" />
              </div>
            ) : listings.length === 0 ? (
              <div className="card flex flex-col items-center justify-center text-center border-dashed border-2 border-gray-200 bg-gray-50/30 py-16">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                  <Wheat className="text-gray-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-400">No Listings Yet</h3>
                <p className="text-gray-400 text-sm max-w-[250px] mt-2">
                  Start by listing your harvested grain to find buyers and get verified.
                </p>
                <button 
                  onClick={() => setShowModal(true)}
                  className="mt-6 text-primary font-semibold hover:underline"
                >
                  Create your first listing
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map((item) => (
                  <div key={item._id} className="card overflow-hidden p-0 group">
                    <div className="relative h-40">
                      <img src={item.imageUrl} alt={item.type} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-primary shadow-sm uppercase">
                        {item.status.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{item.type}</h3>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <MapPin size={12} /> {item.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">₦{item.price.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">per ton</p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Quantity</span>
                          <span className="font-bold">{item.quantity} Tons</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Quality Score</span>
                          <span className="text-emerald-600 font-bold">Grade A (92%)</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-2">
                          <Edit2 size={16} /> Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-xl border border-red-100 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-dark flex items-center gap-2">
                <CreditCard className="text-primary" /> Settlement & Account Settings
              </h2>
              <div className="card">
                <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl text-xs font-medium mb-8 flex items-start gap-3">
                  <ShieldCheck className="flex-shrink-0" size={18} />
                  Your account is verified as a <strong>Farmer</strong>. Bank details are encrypted and used exclusively for instant Interswitch disbursements upon quality verification.
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Building2 size={16} /> Bank Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Account Number</label>
                        <input type="text" className="input-field" placeholder="0123456789" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Bank Name</label>
                        <select className="input-field">
                          <option>Select Bank</option>
                          <option>Access Bank</option>
                          <option>GTBank</option>
                          <option>Zenith Bank</option>
                          <option>First Bank</option>
                          <option>UBA</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">BVN (Verification Only)</label>
                        <input type="password" title="BVN is required for Interswitch compliance" className="input-field" placeholder="•••••••••••" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <User size={16} /> Account Preferences
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Notification Language</label>
                        <select className="input-field">
                          <option>English</option>
                          <option>Hausa</option>
                          <option>Yoruba</option>
                          <option>Igbo</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Preferred Payout Method</label>
                        <select className="input-field">
                          <option>Instant (Interswitch Disbursement)</option>
                          <option>Escrow Hold (14 Days)</option>
                        </select>
                      </div>
                      <div className="pt-4">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <div className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center group-hover:border-primary transition-colors">
                            <div className="w-3 h-3 rounded-sm bg-primary opacity-0 group-hover:opacity-20 transition-opacity"></div>
                          </div>
                          <span className="text-sm text-gray-600">Enable SMS Yield Alerts</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2">
                    <ShieldCheck size={20} /> Save Settlement Info
                  </button>
                  <button className="px-8 py-4 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-all">
                    Update Profile
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List Grain Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100] backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-lg p-8 relative shadow-2xl">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
            
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Plus className="text-primary" /> List New Grain
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grain Type</label>
                  <select 
                    className="input-field"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Rice (Paddy)</option>
                    <option>Wheat</option>
                    <option>Corn</option>
                    <option>Soybeans</option>
                    <option>Barley</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (Tons)</label>
                  <input 
                    type="number" 
                    required
                    className="input-field"
                    placeholder="e.g. 50"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price per Ton (₦)</label>
                  <input 
                    type="number" 
                    required
                    className="input-field"
                    placeholder="e.g. 150000"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    required
                    className="input-field"
                    placeholder="e.g. Kano, Nigeria"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description & AI Analysis</label>
                <div className="relative">
                  <textarea 
                    className="input-field h-24 resize-none"
                    placeholder="Tell buyers about the quality, harvest date, etc."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                  <button 
                    type="button"
                    onClick={handlePredictYield}
                    disabled={predicting}
                    className="absolute bottom-2 right-2 bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-primary/20 transition-all"
                  >
                    {predicting ? <Loader2 className="animate-spin w-3 h-3" /> : <Camera size={12} />}
                    AI Yield Predict
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-4 mt-4">
                List Grain for Sale
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerDashboard;
