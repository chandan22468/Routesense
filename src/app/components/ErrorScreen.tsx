import { Button } from '@/app/components/ui/button';
import { AlertCircle, RefreshCw, WifiOff, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ErrorScreenProps {
  onRetry: () => void;
}

export function ErrorScreen({ onRetry }: ErrorScreenProps) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-900/20 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-800 rounded-2xl shadow-2xl p-8 text-center space-y-6 border border-slate-700"
        >
          {/* Animated Error Icon */}
          <div className="flex justify-center">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <div className="bg-red-500/10 p-6 rounded-full">
                <AlertCircle className="text-red-500" size={48} />
              </div>
            </motion.div>
          </div>

          {/* Error Message */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-slate-50 mb-2"
            >
              Route Not Found
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-slate-400 text-base"
            >
              We couldn't calculate a route for your request.
            </motion.p>
          </div>

          {/* Error Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-900/50 border border-slate-700 rounded-xl p-5 text-left"
          >
            <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">
              Possible Reasons
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <WifiOff size={16} className="text-slate-500 mt-0.5" />
                <span className="text-sm text-slate-300">Poor network connection</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-slate-500 mt-0.5" />
                <span className="text-sm text-slate-300">Location service unavailable</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-slate-500 mt-0.5" />
                <span className="text-sm text-slate-300">Temporary service disruption</span>
              </div>
            </div>
          </motion.div>

          {/* Retry Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={onRetry}
              className="w-full h-14 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-base shadow-lg transition-colors border border-red-500/50"
            >
              <span className="flex items-center justify-center gap-2">
                <RefreshCw size={20} />
                Try Again
              </span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
