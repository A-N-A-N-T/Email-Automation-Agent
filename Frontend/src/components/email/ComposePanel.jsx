import { useState } from "react";
import { motion } from "framer-motion";
import {
  WandSparkles,
  User,
  Mail,
  CheckCircle2,
  Loader2,
  XCircle,
  RefreshCw,
} from "lucide-react";

const ComposePanel = ({
  user,
  onGenerate,
  onProfile,
  onConnectGoogle,
  gmailProfile,
  isProfileLoading,
}) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    to: "",
    recipient_name: "",
    sender_name: user?.fullName || "",
    company_name: "",
    prompt: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);

    await onGenerate(form);

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">AI Email Composer</h2>
          <p className="text-gray-400 text-sm">
            Generate professional emails with AI.
          </p>
        </div>

        <WandSparkles size={28} className="text-violet-400" />
      </div>

      {/* ── Gmail Connection Status ── */}
      <div className="mb-6">
        {gmailProfile ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
              {gmailProfile.emailAddress ? (
                <span className="text-sm font-bold text-emerald-400">
                  {gmailProfile.emailAddress.charAt(0).toUpperCase()}
                </span>
              ) : (
                <CheckCircle2 size={20} className="text-emerald-400" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-emerald-400">
                Gmail Connected
              </p>
              <p className="text-xs text-gray-400">
                {gmailProfile.emailAddress || "Gmail account"}
              </p>
            </div>
            <button
              onClick={onProfile}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition hover:bg-emerald-500/20"
            >
              <RefreshCw size={13} />
              Refresh
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
              {isProfileLoading ? (
                <Loader2 size={20} className="animate-spin text-violet-400" />
              ) : (
                <XCircle size={20} className="text-gray-500" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-300">
                {isProfileLoading ? "Checking Gmail..." : "Gmail Not Connected"}
              </p>
              <p className="text-xs text-gray-500">
                {isProfileLoading
                  ? "Verifying your connection..."
                  : "Connect your Gmail to send emails."}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="space-y-4">
        <input
          name="to"
          value={form.to}
          onChange={handleChange}
          placeholder="Recipient Email"
          className="w-full rounded-xl border border-white/10 bg-black/20 p-3 outline-none focus:border-violet-500"
        />

        <input
          name="recipient_name"
          value={form.recipient_name}
          onChange={handleChange}
          placeholder="Recipient Name"
          className="w-full rounded-xl border border-white/10 bg-black/20 p-3 outline-none focus:border-violet-500"
        />

        <input
          name="sender_name"
          value={form.sender_name}
          onChange={handleChange}
          placeholder="Sender Name"
          className="w-full rounded-xl border border-white/10 bg-black/20 p-3 outline-none focus:border-violet-500"
        />

        <input
          name="company_name"
          value={form.company_name}
          onChange={handleChange}
          placeholder="Company Name"
          className="w-full rounded-xl border border-white/10 bg-black/20 p-3 outline-none focus:border-violet-500"
        />

        <textarea
          rows={8}
          name="prompt"
          value={form.prompt}
          onChange={handleChange}
          placeholder="Describe the email..."
          className="w-full resize-none rounded-xl border border-white/10 bg-black/20 p-3 outline-none focus:border-violet-500"
        />

        <div className="flex gap-3">
          <button
            onClick={onProfile}
            disabled={isProfileLoading}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-medium transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isProfileLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <User size={16} />
                Gmail Profile
              </>
            )}
          </button>

          <button
            onClick={onConnectGoogle}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-medium transition hover:bg-green-700"
          >
            <Mail size={16} />
            Connect Gmail
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 font-semibold transition hover:scale-[1.02]"
        >
          {loading ? "Generating..." : "✨ Generate Email"}
        </button>
      </div>
    </motion.div>
  );
};

export default ComposePanel;