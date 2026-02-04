import { motion } from 'motion/react';
import { Users } from 'lucide-react';

interface CrowdBadgeProps {
  level: 'low' | 'medium' | 'high';
  className?: string;
}

export function CrowdBadge({ level, className = '' }: CrowdBadgeProps) {
  const colors = {
    low: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-emerald-400',
    medium: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-400',
    high: 'bg-gradient-to-r from-red-500 to-orange-500 text-white border-red-400',
  };

  const labels = {
    low: 'Low Crowd',
    medium: 'Medium Crowd',
    high: 'High Crowd',
  };

  const dotColors = {
    low: 'bg-emerald-200',
    medium: 'bg-amber-200',
    high: 'bg-red-200',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 shadow-lg ${colors[level]} ${className}`}
    >
      <Users size={16} />
      <span>{labels[level]}</span>
      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className={`w-2 h-2 ${dotColors[level]} rounded-full`}
      />
    </motion.span>
  );
}
