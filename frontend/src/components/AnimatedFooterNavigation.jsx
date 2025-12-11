import React from 'react';
import { motion } from 'framer-motion';
import Icon from './AppIcon';

const AnimatedFooterNavigation = ({ 
  screens = [], 
  activeScreen, 
  onScreenChange, 
  isAutoSliding = false,
  progress = 0,
  showProgress = false,
  showActiveDot = false,
  compact = false
}) => {
  const getIconForScreen = (screen) => {
    const iconMap = {
      home: 'Home',
      mingl: 'Users',
      connect: 'Link',
      talk: 'MessageCircle',
      passport: 'User'
    };
    return iconMap?.[screen] || 'Circle';
  };

  const containerPadding = compact ? 'py-[3px] px-2' : 'py-1 px-3';
  const containerJustify = compact ? 'justify-center gap-3' : 'justify-between';
  const buttonPadding = compact ? 'py-0.5 px-0.5' : 'py-0.5 px-1';
  const buttonFlex = compact ? 'flex-none' : 'flex-1 min-w-0';
  const glowMargin = compact ? '-m-[6px]' : '-m-2';

  return (
    <div className="bg-white border-t border-border shadow-lg">
      {/* 간격 축소 및 전체 폭 내 5개 메뉴 맞춤 */}
      <div className={`flex items-center ${containerJustify} ${containerPadding} relative w-full`}>
        {/* Progress bar (optional) */}
        {showProgress && (
          <div className="absolute top-0 left-0 h-0.5 bg-primary/20 w-full">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
          </div>
        )}

        {screens?.map((screen, index) => {
          const isActive = activeScreen === screen;
          const isPrevious = screens?.indexOf(activeScreen) === index - 1;
          const isNext = screens?.indexOf(activeScreen) === index + 1;
          
          return (
            <motion.button
              key={screen}
              onClick={() => onScreenChange?.(screen)}
              className={`${buttonFlex} flex flex-col items-center ${buttonPadding} transition-all duration-300 relative ${
                isActive ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Animated background circle for active screen */}
              <div className="relative">
                {isActive && (
                  <motion.div
                    className={`absolute inset-0 bg-primary/10 rounded-full ${glowMargin}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
                
                {/* Auto-sliding pulse effect (미세한 효과 유지) */}
                {isAutoSliding && isActive && (
                  <motion.div
                    className={`absolute inset-0 bg-primary/10 rounded-full ${glowMargin}`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.35, 0.15, 0.35],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                {/* Icon with enhanced animations */}
                <motion.div
                  className="relative z-10"
                  animate={{
                    y: isActive ? -2 : 0,
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Icon 
                    name={getIconForScreen(screen)} 
                    size={18} 
                    className={`transition-all duration-300 ${
                      isActive ? 'text-primary' : 'text-text-secondary'
                    }`}
                  />
                </motion.div>

                {/* Connecting line animations for flow */}
                {(isPrevious || isNext) && isAutoSliding && (
                  <motion.div
                    className={`absolute top-1/2 w-8 h-0.5 bg-primary/40 ${
                      isPrevious ? '-right-6' : '-left-6'
                    }`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                )}
              </div>
              {/* Screen label */}
              <motion.span 
                className={`text-[10px] leading-3 font-medium mt-1 transition-all duration-300 truncate ${
                  isActive ? 'text-primary font-semibold' : 'text-text-secondary'
                }`}
                animate={{
                  y: isActive ? -1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {screen}
              </motion.span>
              {/* Enhanced active indicator (optional) */}
              {showActiveDot && (
                <motion.div 
                  className={`w-1 h-1 rounded-full mt-1 transition-all duration-300 ${
                    isActive ? 'bg-primary' : 'bg-transparent'
                  }`}
                  animate={{
                    scale: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
              {/* Auto-slide direction indicator */}
              {isAutoSliding && isNext && (
                <motion.div
                  className="absolute -top-1 -right-1"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0, 1, 0], 
                    opacity: [0, 1, 0],
                    rotate: [0, 360] 
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="w-2 h-2 bg-accent rounded-full" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
      {/* 하단 Auto-sliding 문구 제거 (요청사항 3) */}
    </div>
  );
};

export default AnimatedFooterNavigation;