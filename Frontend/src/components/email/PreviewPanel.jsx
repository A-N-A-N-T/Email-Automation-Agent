import { motion } from "framer-motion";
import { MailCheck, Loader2 } from "lucide-react";

const PreviewPanel = ({
  subject,
  body,
  onSubjectChange,
  onBodyChange,
  onSend,
  isSending
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Header */}

      <div className="flex items-center gap-3 border-b border-white/10 px-8 py-6">

        <div className="rounded-xl bg-blue-600/20 p-3">

          <MailCheck
            size={24}
            className="text-blue-400"
          />

        </div>

        <div>

          <h2 className="text-2xl font-bold text-white">
            Live Preview
          </h2>

          <p className="text-sm text-gray-400">
            You can edit the email before sending.
          </p>

        </div>

      </div>

      {/* Subject */}

      <div className="border-b border-white/10 px-8 py-6">

        <p className="mb-2 text-sm text-gray-400">
          Subject
        </p>

        <input
          type="text"
          value={subject}
          onChange={onSubjectChange}
          placeholder="Edit subject..."
          className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50"
        />

      </div>

      {/* Email Body */}

      <div className="px-8 py-8">

        <textarea
          value={body}
          onChange={onBodyChange}
          rows={18}
          placeholder="Edit email content..."
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-6 leading-8 text-gray-300 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50"
        />

      </div>

      {/* Footer */}

      <div className="border-t border-white/10 p-6">

        <button
          onClick={onSend}
          disabled={isSending}
          className="w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 py-3 font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 size={18} className="animate-spin" />
              Sending...
            </span>
          ) : (
            "📨 Send Email"
          )}
        </button>

      </div>

    </motion.div>
  );
};

export default PreviewPanel;