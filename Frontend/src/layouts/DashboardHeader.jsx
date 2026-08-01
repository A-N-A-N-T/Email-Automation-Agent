import { motion } from "framer-motion";
import { Sparkles, Bell, Settings, Loader2, LogOut } from "lucide-react";

const DashboardHeader = ({ gmailProfile, isProfileLoading, onLogout }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F19]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-500 to-blue-500 shadow-lg shadow-violet-500/30">

            <Sparkles className="h-6 w-6 text-white" />

          </div>

          <div>

            <h1 className="text-xl font-bold text-white">
              Email Automation AI
            </h1>

            <p className="text-xs text-gray-400">
              Intelligent Email Assistant
            </p>

          </div>

        </div>

        {/* Right Section */}

        <div className="flex items-center gap-4">

          <button className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:bg-white/10 hover:text-white">

            <Bell size={20} />

          </button>

          <button className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:bg-white/10 hover:text-white">

            <Settings size={20} />

          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">

            {isProfileLoading ? (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/20">
                <Loader2 size={16} className="animate-spin text-violet-400" />
              </div>
            ) : gmailProfile?.emailAddress ? (
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-sm font-bold text-white">
                {gmailProfile.emailAddress.charAt(0).toUpperCase()}
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0B0F19] bg-emerald-400" />
              </div>
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <span className="text-sm font-bold text-gray-400">?</span>
              </div>
            )}

            <div className="text-left hidden sm:block">

              {isProfileLoading ? (
                <>
                  <p className="text-sm font-semibold text-white">
                    Checking...
                  </p>
                  <p className="text-xs text-gray-400">
                    Verifying Gmail
                  </p>
                </>
              ) : gmailProfile?.emailAddress ? (
                <>
                  <p className="text-sm font-semibold text-emerald-400">
                    Gmail Connected
                  </p>
                  <p className="max-w-[160px] truncate text-xs text-gray-400">
                    {gmailProfile.emailAddress}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-gray-300">
                    Gmail Not Connected
                  </p>
                  <p className="text-xs text-gray-500">
                    Click Connect Gmail
                  </p>
                </>
              )}

            </div>

          </div>

          <button
            onClick={onLogout}
            title="Logout"
            className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
          >
            <LogOut size={18} />
            <span className="hidden text-sm font-medium md:inline">
              Logout
            </span>
          </button>

        </div>

      </div>
    </motion.header>
  );
};

export default DashboardHeader;

