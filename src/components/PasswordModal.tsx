import React, { useState } from 'react';
import { Lock, Eye, EyeOff, X, ShieldAlert } from 'lucide-react';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '@101810R13') {
      setError('');
      setPassword('');
      onSuccess();
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-[#11131c] border border-white/10 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl z-10 transition-all duration-300">
        {/* Glow Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-[#e50914] blur-sm rounded-full" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="flex flex-col items-center text-center mt-2 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#e50914]/15 border border-[#e50914]/30 flex items-center justify-center text-[#e50914] mb-3 shadow-lg shadow-[#e50914]/10 animate-pulse">
            <Lock className="w-5 h-5 stroke-[2.5]" />
          </div>
          <h3 className="text-lg font-black tracking-wider uppercase text-white font-sans">
            ADMIN VERIFICATION
          </h3>
          <p className="text-xs font-mono text-gray-400 mt-1">
            Access to "Add Drama" is restricted. Enter password to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-[10px] font-mono tracking-wider text-gray-400 uppercase font-bold">
              Secure Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••••••••"
                className="w-full bg-[#181a24] border border-white/10 rounded-xl pl-4 pr-11 py-3 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] font-mono transition-all"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 text-xs text-[#e50914] bg-[#e50914]/10 border border-[#e50914]/20 p-3 rounded-lg font-mono">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl text-xs font-black tracking-wide text-white bg-[#e50914] hover:bg-[#b8070f] shadow-lg shadow-[#e50914]/20 hover:shadow-[#e50914]/30 transition-all cursor-pointer"
            >
              Verify & Enter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
