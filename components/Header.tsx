
import React, { useState, useEffect } from 'react';
import { Menu, X, Search, GraduationCap, Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <header className="flex flex-col w-full bg-white dark:bg-gray-900 shadow-sm relative z-50 transition-colors duration-300">
      
      {/* Top Bar (Date & Utility) */}
      <div className="bg-brand-gray dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs py-1 px-4 border-b border-gray-200 dark:border-gray-700 hidden md:flex justify-between items-center transition-colors">
        <span>
          {new Date().toLocaleDateString('ar-MA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
        <div className="flex gap-4">
            <a href="#" className="hover:text-brand-blue dark:hover:text-blue-400">من نحن</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-blue-400">سياسة الخصوصية</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-blue-400">اتصل بنا</a>
        </div>
      </div>

      {/* Main Header Area (Logo & Banner) */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo Section - Elegant Design */}
          <Link to="/" className="flex items-center gap-3 group">
             <div className="relative">
               {/* Elegant Icon Container */}
               <div className="w-14 h-14 bg-gradient-to-br from-brand-blue to-blue-900 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                  <GraduationCap size={32} strokeWidth={2} className="text-white drop-shadow-sm" />
               </div>
               {/* Accent Dot */}
               <div className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange rounded-full border-2 border-white dark:border-gray-900"></div>
             </div>
             <div className="flex flex-col">
                <h1 className="text-3xl font-extrabold text-brand-blue dark:text-white tracking-tight leading-none font-sans">
                  Orientation <span className="text-brand-orange">Maroc</span>
                </h1>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-bold tracking-wider mt-0.5">بوابتك نحو المستقبل المهني</span>
             </div>
          </Link>

          {/* Leaderboard Ad Banner (Mock) */}
          <div className="hidden md:block w-[728px] h-[90px] bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center relative overflow-hidden group cursor-pointer rounded-sm">
             <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 opacity-50"></div>
             <div className="text-center z-10">
               <span className="text-gray-400 text-xs font-bold block mb-1">إعلان</span>
               <span className="text-gray-300 dark:text-gray-600 font-bold text-xl">مساحة إعلانية متميزة 728x90</span>
             </div>
             <div className="absolute top-0 right-0 w-16 h-16 bg-brand-orange opacity-10 rounded-bl-full"></div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-brand-blue text-white sticky top-0 shadow-md border-t-4 border-brand-orange z-40 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-14">
            
            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-1 h-full">
               <li className="h-full">
                  <Link to="/" className="h-full flex items-center px-6 bg-brand-orange font-bold text-sm hover:bg-orange-700 transition-colors">
                    الرئيسية
                  </Link>
               </li>
               {NAV_LINKS.slice(1).map((link, index) => (
                 <li key={index} className="h-full">
                   <Link 
                    to={link.path} 
                    className="h-full flex items-center px-4 text-sm font-medium relative group overflow-hidden transition-all duration-300"
                   >
                     {/* Text with slight transparency that becomes full on hover */}
                     <span className="relative z-10 opacity-90 group-hover:opacity-100 transition-opacity">{link.name}</span>
                     
                     {/* Elegant Bottom Border Slide */}
                     <span className="absolute bottom-0 left-0 w-full h-1 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center opacity-50"></span>
                     
                     {/* Subtle Top Shine */}
                     <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                   </Link>
                 </li>
               ))}
            </ul>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center justify-between w-full">
               {/* Enhanced Gradient Text for Main Menu */}
               <span className="font-extrabold text-lg px-2 bg-gradient-to-r from-white via-brand-orange to-white bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-x_3s_linear_infinite]">
                 القائمة الرئيسية
               </span>
               <div className="flex items-center gap-2">
                 <button onClick={toggleDarkMode} className="p-2 text-white/80 hover:text-white">
                   {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                 </button>
                 <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 hover:bg-blue-800 rounded">
                   {mobileMenuOpen ? <X /> : <Menu />}
                 </button>
               </div>
            </div>

            {/* Desktop Utilities (Dark Mode & Search) */}
            <div className="hidden md:flex items-center h-full">
                
                {/* Dark Mode Toggle */}
                <button 
                  onClick={toggleDarkMode} 
                  className="h-full px-4 text-white/80 hover:text-white hover:bg-blue-800 transition-colors border-l border-blue-800/30 flex items-center justify-center"
                  title="تغيير الوضع"
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {/* Search Button */}
                <div className="h-full px-4 hover:bg-brand-orange hover:text-white cursor-pointer border-l border-blue-800/30 flex items-center justify-center transition-colors duration-300">
                   <Search size={18} />
                </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-blue border-t border-blue-800 shadow-xl animate-in slide-in-from-top-5 duration-200">
             <ul className="flex flex-col">
               {NAV_LINKS.map((link, index) => (
                 <li key={index}>
                   <Link 
                     to={link.path} 
                     className="block py-3 px-4 border-b border-blue-800 hover:bg-blue-700 text-sm font-medium"
                     onClick={() => setMobileMenuOpen(false)}
                   >
                     {link.name}
                   </Link>
                 </li>
               ))}
             </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
