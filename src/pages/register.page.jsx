import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaGoogle,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaLock,
  FaTimes
} from 'react-icons/fa';
import { authdatacontext } from '../context/authcontext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import { userdatacontext } from '../context/usercontext';
import { useForm } from 'react-hook-form';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { serverurl } = useContext(authdatacontext);
  const { getuserdetail } = useContext(userdatacontext);

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm();

  const onSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        serverurl + '/api/user/register',
        formData,
        { withCredentials: true }
      );

      alert('Registration successful!');
      await getuserdetail();
      navigate('/');
    } catch (error) {
      const serverMessage = error?.response?.data?.message;
      if (serverMessage) {
        setError('apiError', { message: serverMessage });
      } else {
        setError('apiError', { message: 'Registration failed' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;

      const name = user.displayName;
      const email = user.email;

      await axios.post(
        serverurl + "/api/user/googlelogin",
        { name, email },
        { withCredentials: true }
      );

      await getuserdetail();
      navigate("/");
    } catch (error) {
      console.log("Error in Google Auth:", error);
    }
  };

  const handleSignInClick = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {/* Solid white card (non-transparent) */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 relative z-10">
        {/* Home button */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 p-2 rounded-full bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-300 group shadow-sm"
        >
          <FaTimes className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <h2 className="text-3xl font-bold text-center text-gray-800">Create Account</h2>
        <p className="text-center text-gray-600 text-sm mb-6">Join us today and get started</p>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Full Name"
              {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                errors.name ? 'border-red-400' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="email"
              placeholder="Email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email',
                },
              })}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                errors.email ? 'border-red-400' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
              })}
              className={`w-full pl-10 pr-12 py-3 rounded-lg border ${
                errors.password ? 'border-red-400' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Server Error */}
          {errors.apiError && (
            <p className="text-center text-red-500 text-sm">{errors.apiError.message}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-2 text-sm text-gray-500">Or</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Google Signup */}
        <button
          onClick={handleGoogleSignup}
          className="w-full flex items-center justify-center gap-3 py-3 bg-white border border-gray-300 rounded-lg text-gray-800 hover:bg-gray-50"
        >
          <FaGoogle className="text-red-500" />
          Continue with Google
        </button>

        {/* Sign in link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <button
            onClick={handleSignInClick}
            className="text-purple-600 hover:underline font-medium"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}