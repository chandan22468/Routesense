import { motion } from 'motion/react';
import { Train, Bus, Car, Footprints, TramFront, Sparkles } from 'lucide-react';

export function LoadingScreen() {
  const icons = [
    { Icon: Train, color: 'text-blue-500', delay: 0 },
    { Icon: Bus, color: 'text-amber-500', delay: 0.2 },
    { Icon: TramFront, color: 'text-red-500', delay: 0.4 },
    { Icon: Car, color: 'text-indigo-500', delay: 0.6 },
    { Icon: Footprints, color: 'text-slate-400', delay: 0.8 },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-800/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-800 rounded-2xl shadow-2xl p-8 space-y-8 border border-slate-700"
        >
          {/* Animated Icons Circle */}
          <div className="relative h-48 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="relative w-40 h-40"
            >
              {icons.map(({ Icon, color, delay }, index) => {
                const angle = (index * 360) / icons.length;
                const radius = 70;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;

                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: delay,
                      ease: "easeInOut"
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                    }}
                  >
                    <div className="bg-slate-900 p-3 rounded-xl shadow-lg border border-slate-700">
                      <Icon className={color} size={24} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Center Sparkle */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 p-4 rounded-full shadow-xl shadow-blue-500/20"
            >
              <Sparkles className="text-white" size={28} />
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="text-center space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-slate-50"
            >
              Finding Routes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-400 text-base"
            >
              Calculating the best options for you...
            </motion.p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="h-full bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
              />
            </div>

            {/* Loading Steps */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex justify-between text-xs text-slate-500 px-1 font-medium"
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Checking routes
              </motion.span>
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              >
                Calculating time
              </motion.span>
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
              >
                Comparing prices
              </motion.span>
            </motion.div>
          </div>

          {/* Fun Facts */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50"
          >
            <p className="text-slate-400 text-xs text-center italic">
              Did you know? Mumbai local trains carry over 7.5 million passengers daily!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
