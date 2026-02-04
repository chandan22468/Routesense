import { RouteCard, RouteData } from '@/app/components/RouteCard';
import { SearchData } from '@/app/components/HomeScreen';
import { Button } from '@/app/components/ui/button';
import { ArrowLeft, ExternalLink, Car, Clock, IndianRupee, Sparkles, MapPin, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface ResultsScreenProps {
  searchData: SearchData;
  onBack: () => void;
}

export function ResultsScreen({ searchData, onBack }: ResultsScreenProps) {
  // Mock data for routes
  const bestRoute: RouteData = {
    id: '1',
    title: 'Best Route Today',
    isBest: true,
    legs: [
      {
        mode: 'train',
        from: 'Andheri',
        to: 'Goregaon',
        time: '15 min',
        cost: 10,
        crowd: 'high',
      },
      {
        mode: 'auto',
        from: 'Goregaon Station',
        to: 'JP Morgan',
        time: '8 min',
        cost: 25,
        crowd: 'low',
      },
      {
        mode: 'walk',
        from: 'Auto Drop',
        to: 'Office',
        time: '3 min',
        cost: 0,
        crowd: 'low',
      },
    ],
    totalTime: '55 min',
    totalCost: 35,
    overallCrowd: 'medium',
  };

  const cheapestRoute: RouteData = {
    id: '2',
    title: 'Cheapest Option',
    legs: [
      {
        mode: 'train',
        from: 'Andheri',
        to: 'Goregaon',
        time: '15 min',
        cost: 10,
        crowd: 'high',
      },
      {
        mode: 'bus',
        from: 'Goregaon Station',
        to: 'JP Morgan',
        time: '22 min',
        cost: 8,
        crowd: 'medium',
      },
      {
        mode: 'walk',
        from: 'Bus Stop',
        to: 'Office',
        time: '5 min',
        cost: 0,
        crowd: 'low',
      },
    ],
    totalTime: '68 min',
    totalCost: 18,
    overallCrowd: 'medium',
  };

  const leastCrowdedRoute: RouteData = {
    id: '3',
    title: 'Least Crowded Option',
    legs: [
      {
        mode: 'bus',
        from: 'Andheri',
        to: 'Malad',
        time: '25 min',
        cost: 15,
        crowd: 'low',
      },
      {
        mode: 'auto',
        from: 'Malad',
        to: 'JP Morgan',
        time: '12 min',
        cost: 30,
        crowd: 'low',
      },
    ],
    totalTime: '62 min',
    totalCost: 45,
    overallCrowd: 'low',
  };

  const cabProviders = [
    {
      name: 'Ola',
      gradient: 'from-emerald-500 to-teal-600',
      icon: '🚖'
    },
    {
      name: 'Uber',
      gradient: 'from-gray-800 to-black',
      icon: '🚗'
    },
    {
      name: 'Rapido',
      gradient: 'from-amber-500 to-orange-500',
      icon: '🏍️'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="relative z-10 max-w-md mx-auto p-4 pb-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-20 bg-slate-800/90 backdrop-blur-md rounded-2xl shadow-lg p-4 mb-6 mt-4 border border-slate-700"
        >
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={onBack}
                className="rounded-full bg-slate-700 text-slate-200 hover:bg-slate-600 hover:text-white"
              >
                <ArrowLeft size={20} />
              </Button>
            </motion.div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={16} className="text-blue-500" />
                <h1 className="text-lg font-bold text-slate-100">
                  {searchData.origin} → {searchData.destination}
                </h1>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Calendar size={14} />
                <span>Today • {searchData.time}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Best Route Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="text-yellow-400" size={20} />
            <h2 className="text-xl font-bold text-slate-100">Top Pick for You</h2>
          </div>
          <RouteCard route={bestRoute} />
        </motion.div>

        {/* Alternatives Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
            <div className="w-1 h-5 bg-blue-500 rounded-full" />
            Alternative Routes
          </h2>
          <div className="space-y-4">
            <RouteCard route={cheapestRoute} />
            <RouteCard route={leastCrowdedRoute} />
          </div>
        </motion.div>

        {/* Cab Option */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-700 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #fff 10px, #fff 20px)',
            }} />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-slate-700 p-3 rounded-xl shadow-md border border-slate-600">
                <Car className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100">
                  Skip the Hassle
                </h3>
                <p className="text-sm text-slate-400">Book a direct cab ride</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-slate-900 rounded-xl p-3 border border-slate-700">
                <div className="flex items-center gap-1 text-slate-400 mb-1">
                  <IndianRupee size={14} />
                  <span className="text-xs font-semibold">Est. Fare</span>
                </div>
                <p className="text-xl font-bold text-slate-200">₹180</p>
              </div>

              <div className="bg-slate-900 rounded-xl p-3 border border-slate-700">
                <div className="flex items-center gap-1 text-slate-400 mb-1">
                  <Clock size={14} />
                  <span className="text-xs font-semibold">Est. Time</span>
                </div>
                <p className="text-xl font-bold text-slate-200">40 min</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-bold text-slate-300 mb-2">Quick Book:</p>
              {cabProviders.map((provider, index) => (
                <motion.div
                  key={provider.name}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className={`w-full bg-slate-700 hover:bg-slate-600 text-white h-12 rounded-xl font-semibold border border-slate-600 flex items-center justify-between px-6`}
                    onClick={() => {
                      console.log(`Redirecting to ${provider.name}`);
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <span>{provider.icon}</span>
                      {provider.name}
                    </span>
                    <ExternalLink size={16} className="text-slate-400" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
