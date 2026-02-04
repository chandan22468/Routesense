import { useState } from 'react';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Switch } from '@/app/components/ui/switch';
import { MapPin, Clock, Sparkles, TrendingDown, Users, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeScreenProps {
  onSearch: (data: SearchData) => void;
}

export interface SearchData {
  origin: string;
  destination: string;
  time: string;
  preferences: {
    cheapest: boolean;
    leastCrowded: boolean;
    fastest: boolean;
  };
}

export function HomeScreen({ onSearch }: HomeScreenProps) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [time, setTime] = useState('09:00');
  const [preferences, setPreferences] = useState({
    cheapest: false,
    leastCrowded: false,
    fastest: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ origin, destination, time, preferences });
  };

  // Floating animation variants
  const floatingVariant = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="relative z-10 max-w-md mx-auto p-4 pt-8">
        {/* Header with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <motion.div
            variants={floatingVariant}
            animate="animate"
            className="inline-block mb-4"
          >
            <div className="bg-slate-800/50 backdrop-blur-md p-4 rounded-3xl border border-slate-700 shadow-xl">
              <Sparkles className="text-yellow-400" size={32} />
            </div>
          </motion.div>
          <h1 className="text-3xl font-bold text-slate-50 mb-2">
            Smart Commute
          </h1>
          <p className="text-slate-400 text-base">
            Your intelligent Mumbai journey planner
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Origin & Destination Card */}
          <motion.div
            className="bg-slate-800 rounded-2xl shadow-lg p-6 space-y-4 border border-slate-700"
          >
            <div className="space-y-2">
              <Label htmlFor="origin" className="text-slate-200 font-semibold flex items-center gap-2">
                <MapPin size={18} className="text-yellow-400" />
                From
              </Label>
              <div className="relative group">
                <motion.div
                  whileFocus={{ scale: 1.01 }}
                  className="relative"
                >
                  <Input
                    id="origin"
                    type="text"
                    placeholder="e.g., Andheri Station"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="h-14 rounded-xl bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-50 placeholder:text-slate-500 transition-all font-medium"
                    required
                  />
                </motion.div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="destination" className="text-slate-200 font-semibold flex items-center gap-2">
                <MapPin size={18} className="text-yellow-400" />
                To
              </Label>
              <div className="relative group">
                <motion.div
                  whileFocus={{ scale: 1.01 }}
                  className="relative"
                >
                  <Input
                    id="destination"
                    type="text"
                    placeholder="e.g., BKC Office"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="h-14 rounded-xl bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-50 placeholder:text-slate-500 transition-all font-medium"
                    required
                  />
                </motion.div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="text-slate-200 font-semibold flex items-center gap-2">
                <Clock size={18} className="text-yellow-400" />
                When
              </Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="h-14 rounded-xl bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-50 transition-all font-medium"
                required
              />
            </div>
          </motion.div>

          {/* Preferences Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-slate-800 rounded-2xl shadow-lg p-6 space-y-4 border border-slate-700"
          >
            <h2 className="font-bold text-slate-50 mb-4 flex items-center gap-2 text-lg">
              <Sparkles size={20} className="text-yellow-400" />
              Optimize Your Journey
            </h2>

            <motion.div
              whileHover={{ x: 2 }}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-700"
            >
              <div className="flex items-center gap-3">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <TrendingDown size={20} className="text-emerald-400" />
                </div>
                <div>
                  <Label htmlFor="cheapest" className="text-slate-200 font-semibold block">
                    Cheapest
                  </Label>
                  <p className="text-xs text-slate-400">Save money on travel</p>
                </div>
              </div>
              <Switch
                id="cheapest"
                checked={preferences.cheapest}
                onCheckedChange={(checked) =>
                  setPreferences({ ...preferences, cheapest: checked })
                }
                className="data-[state=checked]:bg-emerald-500"
              />
            </motion.div>

            <motion.div
              whileHover={{ x: 2 }}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-700"
            >
              <div className="flex items-center gap-3">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <Users size={20} className="text-yellow-400" />
                </div>
                <div>
                  <Label htmlFor="leastCrowded" className="text-slate-200 font-semibold block">
                    Least Crowded
                  </Label>
                  <p className="text-xs text-slate-400">Comfortable journey</p>
                </div>
              </div>
              <Switch
                id="leastCrowded"
                checked={preferences.leastCrowded}
                onCheckedChange={(checked) =>
                  setPreferences({ ...preferences, leastCrowded: checked })
                }
                className="data-[state=checked]:bg-yellow-400"
              />
            </motion.div>

            <motion.div
              whileHover={{ x: 2 }}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-700"
            >
              <div className="flex items-center gap-3">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <Zap size={20} className="text-blue-500" />
                </div>
                <div>
                  <Label htmlFor="fastest" className="text-slate-200 font-semibold block">
                    Fastest
                  </Label>
                  <p className="text-xs text-slate-400">Reach quickly</p>
                </div>
              </div>
              <Switch
                id="fastest"
                checked={preferences.fastest}
                onCheckedChange={(checked) =>
                  setPreferences({ ...preferences, fastest: checked })
                }
                className="data-[state=checked]:bg-blue-600"
              />
            </motion.div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-bold shadow-lg border border-blue-500/50"
            >
              <span className="flex items-center justify-center gap-2">
                Find Best Route
              </span>
            </Button>
          </motion.div>
        </motion.form>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-slate-500 text-xs text-center">
            Powered by AI • Real-time Updates • Mumbai Local
          </p>
        </motion.div>
      </div>
    </div>
  );
}
