import React, { useState, useEffect } from 'react';
import Icon from './AppIcon';
import Button from './Button';

const Header = ({
  onJoinWaitlist,
  onTryDemo,
  isMobileDemoVisible = false,
  translations,
  currentLang,
  translateToLanguage,
  isTranslating
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);


  const languages = [
    { code: 'ko', name: '한국어', label: 'KR' },
    { code: 'en', name: 'English', label: 'EN' },
    { code: 'ja', name: '日本語', label: 'JP' },
    { code: 'es', name: 'Español', label: 'ES' },
    { code: 'vi', name: 'Tiếng Việt', label: 'VI' },
    { code: 'fr', name: 'Français', label: 'FR' },
    { code: 'th', name: 'ไทย', label: 'TH' },
    { code: 'ar', name: 'العربية', label: 'AR' },
    { code: 'ru', name: 'Русский', label: 'RU' },
    { code: 'zh', name: '中文', label: 'CN' },
    { code: 'zh-TW', name: '繁體中文', label: 'TW' },
    { code: 'sw', name: 'Kiswahili', label: 'SW' },
    { code: 'pt', name: 'Português', label: 'PT' },
    { code: 'hi', name: 'हिन्दी', label: 'IN' },
    { code: 'id', name: 'Bahasa Indonesia', label: 'ID' },
    { code: 'my', name: 'မြန်မာ', label: 'MM' },
    { code: 'tl', name: 'Filipino', label: 'PH' },
    { code: 'uz', name: 'Uzbek', label: 'UZ' },
    { code: 'ne', name: 'Nepali', label: 'NP' },
    { code: 'it', name: 'Italiano', label: 'IT' },
    { code: 'de', name: 'Deutsch', label: 'DE' },
    { code: 'tr', name: 'Türkçe', label: 'TR' },
    { code: 'el', name: 'Ελληνικά', label: 'GR' },
    { code: 'sv', name: 'Svenska', label: 'SE' },
    { code: 'fi', name: 'Suomi', label: 'FI' },
    { code: 'mn', name: 'Монгол', label: 'MN' },
  ];

  // 현재 언어 객체 찾기 (currentLang은 useTranslations에서 옴)
  const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0];

  // 언어 변경 함수 수정 (Google Translation API 사용)
  const changeLanguage = async (langCode) => {
    await translateToLanguage(langCode);
    setIsLanguageMenuOpen(false);
  };

  // 메뉴 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target?.closest?.('[data-lang-menu="true"]')) {
        setIsLanguageMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ⭐ 번역된 메뉴 텍스트 사용
  const content = [
    translations["header.intro"] || 'Intro',
    translations["header.demo"] || 'Demo',
    translations["header.video"] || 'logl Video',
  ];

  // 스크롤 처리
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      setIsScrolled(currentY > 50);
      
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        const goingDown = currentY > lastY;
        if (isMobileDemoVisible) {
          setHiddenByScroll(true);
        } else {
          setHiddenByScroll(goingDown && currentY > 10);
        }
      } else {
        setHiddenByScroll(false);
      }
      setLastY(currentY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastY, isMobileDemoVisible]);

  const handleWaitlistClick = () => {
    onJoinWaitlist?.();
  };

  const handleDemoClick = () => {
    onTryDemo?.();
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[9999] pointer-events-auto transition-all duration-300 transform ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-lg' 
            : 'bg-transparent'
        } ${hiddenByScroll ? '-translate-y-full' : 'translate-y-0'}`}>
      
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button 
              type="button" 
              aria-label="Go to hero" 
              className="flex-shrink-0"
              onClick={(e) => {
                e.preventDefault();
                const hero = document.querySelector('.hero-section');
                if (hero) {
                  hero.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <img
                src={isScrolled ? "/logl-logo.png" : "/logl-logo-white.png"}
                alt="logl logo"
                className="h-14 w-auto transition-opacity duration-300 cursor-pointer"
              />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a 
                href="#features" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`${isScrolled ? 'text-gray-600' : 'text-orange-100'} hover:text-orange-500 transition-colors duration-200 text-sm font-medium cursor-pointer`}
              >
                {content[0]}
              </a>
              <button 
                onClick={handleDemoClick} 
                className={`${isScrolled ? 'text-gray-600' : 'text-orange-100'} hover:text-orange-500 transition-colors duration-200 text-sm font-medium`}
              >
                {content[1]}
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  const videoSection = document.getElementById('video');
                  if (videoSection) {
                    videoSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`${isScrolled ? 'text-gray-600' : 'text-orange-100'} hover:text-orange-500 transition-colors duration-200 text-sm font-medium`}
              >
                {content[2]}
              </button>

              {/* Language Selector */}
              <div className="relative" data-lang-menu="true">
                <button
                  onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                  disabled={isTranslating}
                  className={`flex items-center space-x-2 ${isScrolled ? 'text-gray-600' : 'text-orange-100'} hover:text-orange-500 transition-colors duration-200 text-sm font-medium px-3 py-2 rounded-md bg-transparent hover:bg-gray-100 ${isTranslating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span className="font-semibold text-xs">{currentLanguage.label}</span>
                  <span className="hidden lg:inline">{currentLanguage.name}</span>
                  {isTranslating ? (
                    <div className="animate-spin w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full"></div>
                  ) : (
                    <Icon name="ChevronDown" size={16} className={`transition-transform duration-200 ${isLanguageMenuOpen ? 'rotate-180' : ''}`} />
                  )}
                </button>

                {isLanguageMenuOpen && !isTranslating && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50" data-lang-menu="true">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors duration-150 flex items-center space-x-2 ${
                          currentLang === lang.code ? 'bg-orange-50 text-orange-600 font-medium' : 'text-gray-500'
                        }`}
                      >
                        <span className="font-semibold text-xs w-8">{lang.label}</span>
                        <span>{lang.name}</span>
                        {currentLang === lang.code && (
                          <Icon name="Check" size={16} className="ml-auto text-orange-500" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Language Selector */}
            <div className="md:hidden flex items-center">
              <div className="relative" data-lang-menu="true">
                <button
                  onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                  disabled={isTranslating}
                  className={`p-2 rounded-md ${isScrolled ? 'text-gray-500' : 'text-orange-200'} hover:text-orange-500 transition-colors duration-200 text-sm font-medium ${isTranslating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span className="font-semibold">{currentLanguage.label}</span>
                </button>

                {isLanguageMenuOpen && !isTranslating && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50" data-lang-menu="true">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors duration-150 flex items-center space-x-2 ${
                          currentLang === lang.code ? 'bg-orange-50 text-orange-600 font-medium' : 'text-gray-500'
                        }`}
                      >
                        <span className="font-semibold text-xs w-8">{lang.label}</span>
                        <span>{lang.name}</span>
                        {currentLang === lang.code && (
                          <Icon name="Check" size={16} className="ml-auto text-orange-500" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 번역 중 표시 */}
        {isTranslating && (
          <div className="absolute top-full left-0 right-0 bg-orange-500 text-white text-center py-2 text-sm z-50">
            Translating... Please wait
          </div>
        )}
      </header>
    </>
  );
};

export default Header;