import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', { email, password });
    alert('Login berhasil! (Demo mode)');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* ITS Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-[#0080C8] rounded-full flex items-center justify-center shadow-lg">
              <div className="text-white">ITS</div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-center mb-8">
            Masuk ke BarangTemu
          </h1>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email/NRP Input */}
            <div>
              <label htmlFor="email" className="block mb-2 text-gray-700">
                Email ITS / NRP
              </label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent"
                placeholder="contoh@its.ac.id atau 05111234567890"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block mb-2 text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0080C8] focus:border-transparent pr-12"
                  placeholder="Masukkan password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => alert('Fitur reset password (Demo)')}
                className="text-sm text-[#0080C8] hover:text-[#0060A0] hover:underline"
              >
                Lupa Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors shadow-md"
            >
              Masuk
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">atau</span>
            </div>
          </div>

          {/* Register Link */}
          <p className="text-center text-gray-600">
            Belum punya akun?{' '}
            <button
              onClick={() => alert('Halaman registrasi (Demo)')}
              className="text-[#0080C8] hover:text-[#0060A0] hover:underline"
            >
              Daftar sekarang
            </button>
          </p>
        </div>

        {/* Footer Text */}
        <p className="text-center mt-6 text-sm text-gray-600">
          © 2024 Institut Teknologi Sepuluh Nopember
        </p>
      </div>
    </div>
  );
}
