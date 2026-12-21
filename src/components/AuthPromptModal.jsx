import React from "react";
import { useNavigate } from "react-router-dom";
import { FiUserPlus, FiLogIn, FiX, FiLock } from "react-icons/fi";

/**
 * Modal shown when an unauthenticated (guest) user attempts to perform
 * an interactive action on a view-only page.
 */
export default function AuthPromptModal({
  isOpen,
  onClose,
  title = "Registration Required",
  message = "Guests can only view this page. Please register to continue, or log in if you have already signed up.",
}) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3.5 pr-6">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-[#E8436E] flex items-center justify-center shrink-0">
            <FiLock className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif-display text-xl font-bold text-[#112540]">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("/register");
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#E8436E] to-rose-500 text-white font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/20 hover:from-[#d6335d] hover:to-rose-600 transition-all cursor-pointer"
          >
            <FiUserPlus className="w-4 h-4" />
            <span>Register Now</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("/login");
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-slate-200 bg-slate-50 text-[#112540] hover:bg-slate-100 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <FiLogIn className="w-4 h-4" />
            <span>Already Signed Up? Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}
