import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './Button';

const FloatingWaitlistPopup = ({ onJoinWaitlist, waitlistCount = 690 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem('waitlistPopupDismissed', 'true');
  };

  const handleJoinClick = () => {
    onJoinWaitlist?.();
    handleDismiss();
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
            >
              <Icon name="X" size={20} />
            </button>

            {/* Content */}
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-lg font-bold text-gray-900">
                  {waitlistCount?.toLocaleString()}+ 명과 함께 대기하기
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
              한국에서 처음 공개하는 베타 버전 ✨<br />지금 신청하면 정식 출시 전에 미리 써볼 수 있어요!
              </p>

              {/* CTA Button */}
              <Button
                onClick={handleJoinClick}
                className="w-full text-white font-semibold py-3 rounded-xl hover:opacity-90 hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                style={{ background: 'linear-gradient(135deg, #FF7E5F 0%, #FEB47B 100%)' }}
              >
                <span>Join Waitlist</span>
                <Icon name="ArrowRight" size={18} />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingWaitlistPopup;
