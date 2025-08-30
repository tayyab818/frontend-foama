import React, { useState, useContext } from 'react';
import { FaGoogle, FaEye, FaEyeSlash, FaEnvelope, FaLock, FaTimes } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { authdatacontext } from '../context/authcontext';
import { userdatacontext } from '../context/usercontext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import { motion, AnimatePresence } from 'framer-motion';

export default function Login({ isOpen, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { serverurl } = useContext(authdatacontext);
  const { getuserdetail } = useContext(userdatacontext);

  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    setError,
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${serverurl}/api/user/login`,
        {
          email: data.email,
          password: data.password,
        },
        { withCredentials: true }
      );
      await getuserdetail();
      onClose(); // Close popup on success
      reset(); // Reset form fields
    } catch (error) {
      const message = error?.response?.data?.message || 'Login failed';
      setError('apiError', { message });
    } finally {
      setIsLoading(false);
    }
  };

  const googleloginhandler = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;
      await axios.post(
        `${serverurl}/api/user/googlelogin`,
        { name: user.displayName, email: user.email },
        { withCredentials: true }
      );
      await getuserdetail();
      onClose();
    } catch (error) {
      console.error("Google Auth Error:", error);
      setError('apiError', { 
        message: error.code === 'auth/popup-blocked' 
          ? 'Please enable popups to login with Google' 
          : 'Google login failed'
      });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20 }}
          className="relative w-full max-w-md"
        >
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
            {/* Header */}
            <div className="flex justify-between items-center p-6 bg-white/5 border-b border-white/10">
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                Welcome Back
              </h2>
              <button 
                onClick={onClose}
                className="text-white/50 hover:text-white transition-colors p-1 -mr-2"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm text-white/70 mb-2">Email</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email format'
                      }
                    })}
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border ${
                      errors.email ? 'border-red-400' : 'border-white/10'
                    } rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all`}
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm text-white/70 mb-2">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    className={`w-full pl-10 pr-12 py-3 bg-white/5 border ${
                      errors.password ? 'border-red-400' : 'border-white/10'
                    } rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-white/60 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-white/10 border-white/20 focus:ring-purple-500"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-purple-300 hover:text-purple-200 text-sm"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </>
                ) : 'Sign In'}
              </button>

              {/* Error Message */}
              {errors.apiError && (
                <div className="text-red-400 text-sm text-center py-2 px-3 bg-red-900/20 rounded-lg">
                  {errors.apiError.message}
                </div>
              )}

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-slate-800 text-sm text-white/50">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google Login */}
              <button
                type="button"
                onClick={googleloginhandler}
                className="w-full flex items-center justify-center gap-3 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors text-white/80 hover:text-white"
              >
                <FaGoogle className="text-red-400" />
                <span>Google</span>
              </button>

              {/* Sign Up */}
              <div className="text-center text-sm text-white/60 pt-2">
                Don't have an account?{' '}
                <button
                  type="button"
                  className="text-purple-300 hover:text-purple-200 font-medium hover:underline"
                >
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}