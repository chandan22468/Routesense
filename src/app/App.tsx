import { useState } from 'react';
import { HomeScreen, SearchData } from '@/app/components/HomeScreen';
import { LoadingScreen } from '@/app/components/LoadingScreen';
import { ResultsScreen } from '@/app/components/ResultsScreen';
import { ErrorScreen } from '@/app/components/ErrorScreen';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'home' | 'loading' | 'results' | 'error';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [searchData, setSearchData] = useState<SearchData | null>(null);

  const handleSearch = (data: SearchData) => {
    setSearchData(data);
    setCurrentScreen('loading');

    // Simulate API call
    setTimeout(() => {
      // 90% success rate, 10% error for demo
      const success = Math.random() > 0.1;
      setCurrentScreen(success ? 'results' : 'error');
    }, 2500);
  };

  const handleBack = () => {
    setCurrentScreen('home');
  };

  const handleRetry = () => {
    if (searchData) {
      handleSearch(searchData);
    } else {
      setCurrentScreen('home');
    }
  };

  const pageVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <motion.div
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <HomeScreen onSearch={handleSearch} />
          </motion.div>
        )}
        {currentScreen === 'loading' && (
          <motion.div
            key="loading"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <LoadingScreen />
          </motion.div>
        )}
        {currentScreen === 'results' && searchData && (
          <motion.div
            key="results"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <ResultsScreen searchData={searchData} onBack={handleBack} />
          </motion.div>
        )}
        {currentScreen === 'error' && (
          <motion.div
            key="error"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <ErrorScreen onRetry={handleRetry} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
