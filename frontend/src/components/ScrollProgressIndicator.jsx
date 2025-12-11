import React from 'react';

const ScrollProgressIndicator = ({ activeSection = 0 }) => {
  const sections = ['Hero', 'Intro', 'home', 'mingl', 'connect', 'talk', 'passport', 'Wait', 'Join'];

  const scrollToSection = (index) => {
    const sectionMap = {
      0: '.hero-section',
      1: '.introduction-section',
      2: '.menu-card:nth-child(1)', // home
      3: '.menu-card:nth-child(2)', // mingl
      4: '.menu-card:nth-child(3)', // connect
      5: '.menu-card:nth-child(4)', // talk
      6: '.menu-card:nth-child(5)', // passport
      7: '.waitlist-section',
      8: '.join-us-section'
    };

    const selector = sectionMap[index];
    const element = document.querySelector(selector);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const getBarStyle = (index) => {
    if (index === activeSection) {
      // Active section
      return {
        background: 'linear-gradient(to right, #38D4CC, #85E5B0)'
      };
    } else if (index < activeSection) {
      // Passed section
      return {
        backgroundColor: 'rgba(56, 212, 204, 0.4)'
      };
    } else {
      // Future section
      return {};
    }
  };

  const getBarClasses = (index) => {
    if (index === activeSection) {
      return 'w-8 h-1 rounded-full';
    } else if (index < activeSection) {
      return 'w-6 h-1 rounded-full';
    } else {
      return 'w-4 h-1 rounded-full bg-gray-200 hover:bg-gray-300';
    }
  };

  const getLabelClasses = (index) => {
    if (index === activeSection) {
      return 'opacity-100 text-xs font-medium';
    } else if (index < activeSection) {
      return 'opacity-0 group-hover:opacity-100 text-xs font-medium';
    } else {
      return 'opacity-0 group-hover:opacity-100 text-xs font-medium text-gray-500';
    }
  };

  const getLabelColor = (index) => {
    if (index === activeSection) {
      return { color: '#38D4CC' };
    }
    return {};
  };

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <div className="flex flex-col gap-3">
        {sections.map((section, index) => (
          <div key={index} className="relative group flex items-center gap-2">
            <button
              onClick={() => scrollToSection(index)}
              className={`${getBarClasses(index)} transition-all duration-300`}
              style={getBarStyle(index)}
            />

            {/* Section Label */}
            <span
              className={`${getLabelClasses(index)} transition-opacity duration-200 whitespace-nowrap`}
              style={getLabelColor(index)}
            >
              {section}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollProgressIndicator;
