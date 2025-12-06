
import React from 'react';
import { COMMON_KEYWORDS } from '../constants';
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-10 border-t-4 border-brand-blue mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          
          {/* Column 1: About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-r-4 border-brand-orange pr-3">Orientation Maroc</h3>
            <p className="leading-relaxed mb-4 text-justify">
              موقع مغربي متخصص في مستجدات الوظيفة العمومية والقطاع الخاص،
              نماذج المباريات، والتوجيه المدرسي والجامعي. هدفنا تقريب المعلومة من الشباب.
            </p>
          </div>

          {/* Column 2: Links */}
          <div>
             <h3 className="text-white font-bold text-lg mb-4 border-r-4 border-brand-blue pr-3">روابط سريعة</h3>
             <ul className="space-y-2">
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">من نحن</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">اتصل بنا</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">شروط الاستخدام</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">أعلن معنا</a></li>
             </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 border-r-4 border-brand-red pr-3">تواصل معنا</h3>
            <p className="mb-2">البريد الإلكتروني: contact@orientation-maroc.com</p>
            
            {/* Social Icons with Effects */}
            <div className="flex gap-4 mt-6">
               <a href="#" className="group relative w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="absolute inset-0 bg-[#1877F2] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Facebook size={20} className="relative z-10 text-white transition-transform group-hover:scale-110" />
               </a>
               
               <a href="#" className="group relative w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="absolute inset-0 bg-[#1DA1F2] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Twitter size={20} className="relative z-10 text-white transition-transform group-hover:scale-110" />
               </a>

               <a href="#" className="group relative w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="absolute inset-0 bg-[#0A66C2] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Linkedin size={20} className="relative z-10 text-white transition-transform group-hover:scale-110" />
               </a>
               
               <a href="#" className="group relative w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Mail size={20} className="relative z-10 text-white transition-transform group-hover:scale-110" />
               </a>
            </div>
          </div>
        </div>
        
        {/* Common Keywords Section */}
        <div className="mt-8 pt-6 border-t border-gray-800">
           <h4 className="text-white font-bold text-sm mb-3">كلمات بحث شائعة</h4>
           <div className="flex flex-wrap gap-2">
              {COMMON_KEYWORDS.map((keyword, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    className="text-xs bg-gray-800 hover:bg-brand-blue text-gray-400 hover:text-white px-3 py-1.5 rounded-full transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                      {keyword}
                  </a>
              ))}
           </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs">
           <p>&copy; {new Date().getFullYear()} Orientation Maroc. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
