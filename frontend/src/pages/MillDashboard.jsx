import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Building2, CheckCircle, TrendingUp, Wallet, Search, MapPin, ShieldCheck, CreditCard, Loader2, Camera, Wheat } from 'lucide-react';
import api from '../api/api';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

const MillDashboard = () => {
  const { user } = useAuth();
  const [grains, setGrains] = useState([]);
  const [escrows, setEscrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('marketplace'); // 'marketplace', 'escrows'
  const [verifyingId, setVerifyingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [grainsRes, escrowsRes] = await Promise.all([
        api.get('/grains'),
        api.get('/escrow/my-escrows')
      ]);
      setGrains(grainsRes.data);
      setEscrows(escrowsRes.data);
    } catch (err) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleFundEscrow = async (grainId) => {
    try {
      const res = await api.post(`/escrow/fund/${grainId}`);
      toast.success('Escrow funded via Interswitch!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to fund escrow');
    }
  };

  const handleVerifyQuality = async (grainId) => {
    setVerifyingId(grainId);
    // Simulated AI Verification
    setTimeout(async () => {
      try {
        await api.put(`/grains/${grainId}`, { 
          status: 'verified',
          qualityMetrics: {
            moisture: 12.5,
            impurities: 0.8,
            grade: 'A'
          }
        });
        toast.success('AI Quality Check Passed: Grade A');
        fetchData();
      } catch (err) {
        toast.error('Verification failed');
      } finally {
        setVerifyingId(null);
      }
    }, 2000);
  };

  const handleDisburse = async (grainId) => {
    try {
      await api.post(`/escrow/disburse/${grainId}`);
      toast.success('Payment disbursed to farmer bank account!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Disbursement failed');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Welcome, {user?.name}!</h1>
          <p className="text-gray-600 font-medium">Mill Owner Dashboard • {user?.email}</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-black/5 shadow-sm">
          <button 
            onClick={() => setActiveTab('marketplace')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'marketplace' ? 'bg-secondary text-white shadow-lg shadow-secondary/20' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Marketplace
          </button>
          <button 
            onClick={() => setActiveTab('escrows')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'escrows' ? 'bg-secondary text-white shadow-lg shadow-secondary/20' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Active Escrows
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card flex items-center gap-4 p-6">
          <div className="bg-secondary/10 p-3 rounded-2xl text-secondary">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Available Supply</p>
            <h3 className="text-2xl font-bold text-dark">{grains.length} Listings</h3>
          </div>
        </div>

        <div className="card flex items-center gap-4 p-6">
          <div className="bg-accent/10 p-3 rounded-2xl text-accent">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Escrows Active</p>
            <h3 className="text-2xl font-bold text-dark">
              {escrows.filter(e => e.status === 'escrow_funded').length}
            </h3>
          </div>
        </div>

        <div className="card flex items-center gap-4 p-6">
          <div className="bg-primary/10 p-3 rounded-2xl text-primary">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Total Disbursed</p>
            <h3 className="text-2xl font-bold text-dark">
              ₦{escrows.filter(e => e.status === 'disbursed').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'marketplace' ? (
          <motion.div 
            key="marketplace"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-dark flex items-center gap-2">
                <Search className="text-secondary" /> Grain Marketplace
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search by location or type..." 
                  className="pl-10 pr-4 py-2 rounded-xl border border-black/5 bg-white text-sm focus:ring-2 focus:ring-secondary/20 outline-none w-64"
                />
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-secondary w-12 h-12" />
              </div>
            ) : grains.length === 0 ? (
              <div className="card text-center py-20 border-dashed border-2">
                <Wheat className="mx-auto text-gray-300 w-16 h-16 mb-4" />
                <h3 className="text-xl font-bold text-gray-400">No Grains Available</h3>
                <p className="text-gray-400">Check back later for new harvests.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {grains.map((grain) => (
                  <div key={grain._id} className="card p-0 overflow-hidden group">
                    <div className="relative h-48">
                      <img src={grain.imageUrl} alt={grain.type} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-secondary shadow-sm">
                        {grain.type}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-dark">{grain.quantity} Tons</h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin size={14} /> {grain.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-secondary">₦{grain.price.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">per ton</p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Farmer</span>
                          <span className="font-bold">{grain.farmer?.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">Yield Prediction</span>
                          <span className="text-emerald-600 font-bold">94% Confidence</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleFundEscrow(grain._id)}
                        className="w-full btn-secondary flex items-center justify-center gap-2"
                      >
                        <ShieldCheck size={18} /> Secure with Escrow
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="escrows"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-dark flex items-center gap-2">
              <CreditCard className="text-secondary" /> Active Escrow Contracts
            </h2>

            {escrows.length === 0 ? (
              <div className="card text-center py-20 border-dashed border-2">
                <ShieldCheck className="mx-auto text-gray-300 w-16 h-16 mb-4" />
                <h3 className="text-xl font-bold text-gray-400">No Active Escrows</h3>
                <p className="text-gray-400">Secure a grain listing to start the escrow process.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {escrows.map((escrow) => (
                  <div key={escrow._id} className="card flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={escrow.grain?.imageUrl} alt="Grain" className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold">{escrow.grain?.type} - {escrow.grain?.quantity} Tons</h3>
                          <p className="text-sm text-gray-500">Farmer: {escrow.farmer?.name}</p>
                          <p className="text-xs text-secondary font-mono mt-1">Ref: {escrow.interswitchRef}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-dark">₦{escrow.amount.toLocaleString()}</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase mt-1 ${
                            escrow.status === 'escrow_funded' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {escrow.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-4">
                        {escrow.grain?.status === 'escrow_funded' && (
                          <button 
                            onClick={() => handleVerifyQuality(escrow.grain._id)}
                            disabled={verifyingId === escrow.grain._id}
                            className="btn-secondary py-2 text-sm flex items-center gap-2"
                          >
                            {verifyingId === escrow.grain._id ? (
                              <><Loader2 className="animate-spin w-4 h-4" /> Analyzing...</>
                            ) : (
                              <><Camera size={16} /> AI Quality Scan</>
                            )}
                          </button>
                        )}
                        
                        {escrow.grain?.status === 'verified' && (
                          <button 
                            onClick={() => handleDisburse(escrow.grain._id)}
                            className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all flex items-center gap-2"
                          >
                            <CreditCard size={16} /> Release Payment
                          </button>
                        )}

                        {escrow.status === 'disbursed' && (
                          <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                            <CheckCircle size={18} /> Transaction Completed
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MillDashboard;
