import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  PenLine,
  ShieldCheck,
  MailCheck,
  ArrowRight,
  WandSparkles,
  CheckCircle2,
} from "lucide-react";

import { registerUser } from "../../services/authApi";

const FEATURES = [
  {
    icon: PenLine,
    title: "AI-Powered Writing",
    description: "Generate professional, context-aware emails in seconds.",
    color: "text-violet-400",
    bg: "bg-violet-500/20",
    border: "border-violet-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Smart Review Loop",
    description: "Every email is auto-reviewed and polished before sending.",
    color: "text-amber-400",
    bg: "bg-amber-500/20",
    border: "border-amber-500/30",
  },
  {
    icon: MailCheck,
    title: "Gmail Integration",
    description: "Send directly through your connected Gmail account.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/20",
    border: "border-emerald-500/30",
  },
];

const PASSWORD_REQUIREMENTS = [
  { id: "length", label: "At least 8 characters" },
  { id: "letter", label: "Contains a letter" },
  { id: "number", label: "Contains a number" },
];

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch("password", "");

  const passwordChecks = {
    length: password.length >= 8,
    letter: /[a-zA-Z]/.test(password),
    number: /\d/.test(password),
  };

  const onSubmit = async (data) => {
    try {
      await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });

      toast.success("Account created successfully! Please login.");

      navigate("/login");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Registration Failed"
      );
    }
  };

  const inputBaseClass =
    "w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">

      {/* ── Background Effects ── */}
      <div className="pointer-events-none absolute inset-0">
        {/* grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* glow orbs */}
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, 25, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-violet-600/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -35, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/2 h-72 w-72 rounded-full bg-blue-600/15 blur-[110px]"
        />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex min-h-screen">

        {/* ═════════ LEFT — BRAND PANEL ═════════ */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="hidden flex-1 flex-col justify-between p-14 lg:flex xl:p-20"
        >

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-600/30">
              <MailCheck size={22} className="text-white" />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">
                MailForge
              </p>
              <p className="text-xs text-gray-500">
                AI Email Automation
              </p>
            </div>
          </div>

          {/* Headline */}
          <div className="max-w-lg">
            <h1 className="text-5xl font-extrabold leading-tight xl:text-6xl">
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Join MailForge
              </span>
              <br />
              and start writing smarter.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-400">
              Create your free account and unlock AI-powered email
              generation, smart review, and seamless Gmail integration.
            </p>

            {/* Feature list */}
            <div className="mt-10 space-y-4">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.15, duration: 0.5 }}
                    className={`flex items-start gap-4 rounded-2xl border ${feature.border} ${feature.bg} p-4 backdrop-blur-md`}
                  >
                    <div className={`rounded-xl p-2.5 ${feature.bg}`}>
                      <Icon size={22} className={feature.color} />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {feature.title}
                      </p>
                      <p className="mt-0.5 text-sm text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Footer stats */}
          <div className="flex items-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-violet-400" />
              <span>Powered by LangGraph</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-cyan-400" />
              <span>100+ email workflows</span>
            </div>
          </div>
        </motion.div>

        {/* ═════════ RIGHT — REGISTER FORM ═════════ */}
        <div className="flex w-full items-center justify-center p-6 lg:w-[45%] lg:p-14">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="w-full max-w-md"
          >

            {/* Mobile logo */}
            <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-600/30">
                <MailCheck size={22} className="text-white" />
              </div>
              <div>
                <p className="text-lg font-bold leading-tight">MailForge</p>
                <p className="text-xs text-gray-500">AI Email Automation</p>
              </div>
            </div>

            {/* Glass card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur-2xl md:p-10">

              {/* Header */}
              <div className="mb-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                  <WandSparkles size={13} />
                  Get started free
                </div>
                <h2 className="text-3xl font-bold">
                  Create your account
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Join MailForge in under a minute.
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >

                {/* Full Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-300">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type="text"
                      placeholder="John Doe"
                      className={`${inputBaseClass} ${errors.fullName ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/30" : ""}`}
                      {...register("fullName", {
                        required: "Full name is required",
                        minLength: {
                          value: 3,
                          message: "Name must be at least 3 characters",
                        },
                      })}
                    />
                  </div>
                  {errors.fullName && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.fullName.message}
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className={`${inputBaseClass} ${errors.email ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/30" : ""}`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                    />
                  </div>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-300">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className={`${inputBaseClass} ${errors.password ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/30" : ""}`}
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 8,
                          message: "Password must be at least 8 characters",
                        },
                        pattern: {
                          value: /^(?=.*[a-zA-Z])(?=.*\d)/,
                          message: "Must contain a letter and a number",
                        },
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.password.message}
                    </motion.p>
                  )}

                  {/* Password strength checklist */}
                  {password.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 space-y-1.5"
                    >
                      {PASSWORD_REQUIREMENTS.map((req) => {
                        const met = passwordChecks[req.id];
                        return (
                          <div
                            key={req.id}
                            className="flex items-center gap-2 text-xs"
                          >
                            <CheckCircle2
                              size={14}
                              className={met ? "text-emerald-400" : "text-gray-600"}
                            />
                            <span className={met ? "text-emerald-400" : "text-gray-500"}>
                              {req.label}
                            </span>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-300">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="Re-enter your password"
                      className={`${inputBaseClass} ${errors.confirmPassword ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/30" : ""}`}
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) =>
                          value === password || "Passwords do not match",
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-300"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.confirmPassword.message}
                    </motion.p>
                  )}
                </div>

                {/* Register button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/25 transition disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </motion.button>

              </form>

              {/* Divider */}
              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs uppercase tracking-wider text-gray-500">
                  or
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Google button */}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-3 font-medium text-gray-200 transition hover:border-white/25 hover:bg-white/10"
              >
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                  <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                  <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                  <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
                </svg>
                Sign up with Google
              </button>

              {/* Login link */}
              <p className="mt-7 text-center text-sm text-gray-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  Sign in
                </Link>
              </p>

            </div>

            {/* Footer */}
            <p className="mt-6 text-center text-xs text-gray-600">
              © {new Date().getFullYear()} MailForge. All rights reserved.
            </p>

          </motion.div>

        </div>

      </div>
    </div>
  );
};

export default Register;