import { ModeIcon } from '@/app/components/ModeIcon';
import { CrowdBadge } from '@/app/components/CrowdBadge';
import { Clock, IndianRupee } from 'lucide-react';
import { motion } from 'motion/react';

export interface RouteLegData {
  mode: 'train' | 'bus' | 'auto' | 'walk' | 'cab';
  from: string;
  to: string;
  time: string;
  cost: number;
  crowd: 'low' | 'medium' | 'high';
}

interface RouteLegProps {
  leg: RouteLegData;
}

export function RouteLeg({ leg }: RouteLegProps) {
  const modeGradient = 
    leg.mode === 'train' ? 'from-cyan-500 to-blue-600' :
    leg.mode === 'bus' ? 'from-emerald-500 to-teal-600' :
    leg.mode === 'auto' ? 'from-amber-500 to-orange-500' :
    leg.mode === 'walk' ? 'from-teal-500 to-cyan-600' :
    'from-gray-500 to-gray-600';

  return (
    <motion.div
      whileHover={{ scale: 1.02, x: 5 }}
      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 space-y-3 shadow-md border-2 border-gray-100 hover:border-cyan-200 transition-all"
    >
      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
          className={`bg-gradient-to-br ${modeGradient} p-3 rounded-xl shadow-lg border-2 border-white`}
        >
          <ModeIcon mode={leg.mode} size={22} className="text-white" />
        </motion.div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 capitalize flex items-center gap-2">
            {leg.mode}
            {leg.cost === 0 && (
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">
                FREE
              </span>
            )}
          </p>
          <p className="text-sm text-gray-600 font-medium">
            {leg.from} → {leg.to}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3 text-sm">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-1.5 bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-lg font-semibold"
        >
          <Clock size={16} />
          <span>{leg.time}</span>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg font-semibold"
        >
          <IndianRupee size={16} />
          <span>₹{leg.cost}</span>
        </motion.div>
      </div>
      
      <CrowdBadge level={leg.crowd} />
    </motion.div>
  );
}
