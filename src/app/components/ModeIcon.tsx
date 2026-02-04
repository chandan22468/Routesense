import { Train, Bus, Car, Footprints, TramFront } from 'lucide-react';
import { motion } from 'motion/react';

interface ModeIconProps {
  mode: 'train' | 'bus' | 'auto' | 'walk' | 'cab';
  size?: number;
  className?: string;
  animated?: boolean;
}

export function ModeIcon({ mode, size = 20, className = '', animated = false }: ModeIconProps) {
  const iconProps = { size, className };
  
  const getIcon = () => {
    switch (mode) {
      case 'train':
        return <Train {...iconProps} />;
      case 'bus':
        return <Bus {...iconProps} />;
      case 'auto':
        return <TramFront {...iconProps} />;
      case 'walk':
        return <Footprints {...iconProps} />;
      case 'cab':
        return <Car {...iconProps} />;
      default:
        return null;
    }
  };

  if (animated) {
    return (
      <motion.div
        whileHover={{ scale: 1.2, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        {getIcon()}
      </motion.div>
    );
  }

  return getIcon();
}
