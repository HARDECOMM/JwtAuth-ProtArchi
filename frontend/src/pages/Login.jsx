import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Wheat, LogIn, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userData = await login({ email, password });
      toast.success("Welcome back!");
      if (userData.role === "farmer") navigate("/farmer-dashboard");
      else if (userData.role === "mill") navigate("/mill-dashboard");
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to login";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F5F5F0]">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-black/5">
        <Link to="/" className="inline-flex items-center text-sm text-black/60 hover:text-black mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to home
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <Wheat className="text-emerald-700 w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-black/60 mb-1">Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-black/60 mb-1">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-emerald-700 text-white py-3 rounded-xl font-semibold hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? "Logging in..." : <><LogIn className="w-5 h-5" /> Sign In</>}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-black/60">
          Don't have an account? <Link to="/register" className="text-emerald-700 font-semibold hover:underline">Create one</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;