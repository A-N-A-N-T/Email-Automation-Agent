import { motion } from "framer-motion";
import { Brain, PenLine, SearchCheck, MailCheck, Loader2 } from "lucide-react";

const STEPS = [
  { id: 0, label: "Planning", icon: Brain, color: "text-violet-400", bg: "bg-violet-500/20", border: "border-violet-500/50" },
  { id: 1, label: "Writing", icon: PenLine, color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/50" },
  { id: 2, label: "Reviewing", icon: SearchCheck, color: "text-amber-400", bg: "bg-amber-500/20", border: "border-amber-500/50" },
  { id: 3, label: "Ready", icon: MailCheck, color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/50" },
];

const EmailProgress = ({ currentStep }) => {
  return (
    <div className="space-y-3">
      {STEPS.map((step) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;

        return (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.id * 0.15, duration: 0.3 }}
            className={`flex items-center gap-3 rounded-xl border p-3 transition-all duration-300 ${
              isActive
                ? `${step.border} ${step.bg}`
                : isCompleted
                ? "border-green-500/30 bg-green-500/10"
                : "border-white/10 bg-black/20 opacity-50"
            }`}
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              isActive
                ? `${step.bg} ${step.color}`
                : isCompleted
                ? "bg-green-500/20 text-green-400"
                : "bg-white/5 text-gray-500"
            }`}>
              {isActive ? <Loader2 size={18} className="animate-spin" /> : <Icon size={18} />}
            </div>

            <div className="flex-1">
              <p className={`text-sm font-medium ${
                isActive ? step.color : isCompleted ? "text-green-400" : "text-gray-500"
              }`}>
                {step.label}
              </p>
            </div>

            <div className="text-right">
              {isActive && <span className={`text-xs font-semibold ${step.color}`}>Working...</span>}
              {isCompleted && <span className="text-xs font-semibold text-green-400">✓ Done</span>}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default EmailProgress;