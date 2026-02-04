import { useState } from 'react';
import { ModeIcon } from '@/app/components/ModeIcon';
import { CrowdBadge } from '@/app/components/CrowdBadge';
import { RouteLeg, RouteLegData } from '@/app/components/RouteLeg';
import { Clock, IndianRupee, ChevronDown, ChevronUp, Award, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface RouteData {
  id: string;
  title: string;
  legs: RouteLegData[];
  totalTime: string;
  totalCost: number;
  overallCrowd: 'low' | 'medium' | 'high';
  isBest?: boolean;
}

interface RouteCardProps {
  route: RouteData;
}

export function RouteCard({ route }: RouteCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const crowdColor =
    route.overallCrowd === 'low' ? 'text-green-400' :
      route.overallCrowd === 'medium' ? 'text-yellow-400' :
        'text-red-400';

  // Subdued backgrounds for cards
  const cardBg = route.isBest
    ? 'bg-slate-800 border-blue-500 shadow-xl shadow-blue-500/10'
    : 'bg-slate-800 border-slate-700 shadow-md';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className={`rounded-2xl border ${cardBg} overflow-hidden relative`}
    >
      {/* Best Route Ribbon */}
      {route.isBest && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-center py-1.5 font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
        >
          <Award size={14} />
          <span>RECOMMENDED ROUTE</span>
          <Award size={14} />
        </motion.div>
      )}

      <div className={`p-5 ${route.isBest ? 'pt-12' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-50">
            {route.title}
          </h3>
          {route.isBest && (
            <div className="bg-blue-500/10 p-1.5 rounded-lg">
              <TrendingUp className="text-blue-400" size={20} />
            </div>
          )}
        </div>

        {/* Route Chain */}
        <div className="flex items-center justify-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {route.legs.map((leg, index) => (
            <div key={index} className="flex items-center gap-2 flex-shrink-0">
              <div
                className={`p-3 rounded-xl border border-slate-600 bg-slate-700`}
              >
                <ModeIcon mode={leg.mode} size={20} className="text-slate-200" />
              </div>
              {index < route.legs.length - 1 && (
                <div className="text-slate-600 font-bold text-sm">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-slate-900/50 rounded-xl p-3 text-center border border-slate-700">
            <Clock size={18} className="text-blue-400 mx-auto mb-1.5" />
            <p className="text-sm font-bold text-slate-200">{route.totalTime}</p>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-3 text-center border border-slate-700">
            <IndianRupee size={18} className="text-emerald-400 mx-auto mb-1.5" />
            <p className="text-sm font-bold text-slate-200">₹{route.totalCost}</p>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-3 text-center border border-slate-700">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${route.overallCrowd === 'low' ? 'bg-green-500' :
                route.overallCrowd === 'medium' ? 'bg-yellow-500' :
                  'bg-red-500'
              }`}
            />
            <p className={`text-sm font-bold capitalize ${crowdColor}`}>{route.overallCrowd}</p>
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors"
        >
          {isExpanded ? (
            <>
              Hide Details <ChevronUp size={16} />
            </>
          ) : (
            <>
              View Full Journey <ChevronDown size={16} />
            </>
          )}
        </motion.button>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-700 bg-slate-800/50 overflow-hidden"
          >
            <div className="p-5 space-y-4">
              {route.legs.map((leg, index) => (
                <div key={index}>
                  <div className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-2">
                    <div className="w-5 h-5 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 text-[10px]">
                      {index + 1}
                    </div>
                    Step {index + 1}
                  </div>
                  <RouteLeg leg={leg} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
