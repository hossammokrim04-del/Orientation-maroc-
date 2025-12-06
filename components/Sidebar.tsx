
import React, { useState } from 'react';
import { Search, Mail, Sparkles, ChevronLeft, Facebook, Send, TrendingUp, Eye, Instagram, Tag, CheckCircle, Loader2 } from 'lucide-react';
import { CATEGORIES, QUICK_LINKS, MOST_VIEWED, COMMON_KEYWORDS } from '../constants';
import { getCareerAdvice } from '../services/geminiService';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Newsletter State
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const navigate = useNavigate();

  const handleAiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setLoading(true);
    setAiResponse('');
    const result = await getCareerAdvice(aiQuery);
    setAiResponse(result);
    setLoading(false);
  };

  const handleSiteSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubscribing(false);
      setIsSubscribed(true);
      // Reset after a few seconds
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Internal Search Widget */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-sm shadow-sm transition-colors">
        <h4 className="border-r-4 border-brand-orange pr-3 text-brand-blue dark:text-white font-bold mb-4">
          بحث في الموقع
        </h4>
        <form onSubmit={handleSiteSearch} className="relative">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن وظيفة..." 
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-2 pr-3 pl-10 text-sm focus:outline-none focus:border-brand-blue rounded-sm"
          />
          <button type="submit" className="absolute left-1 top-1 bg-brand-orange text-white p-1 rounded-sm">
            <Search size={16} />
          </button>
        </form>
      </div>

      {/* 2. Most Viewed Widget (List Only as requested) */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm shadow-sm overflow-hidden transition-colors">
        <div className="bg-brand-gray dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 p-3 flex items-center gap-2">
           <TrendingUp className="text-brand-red" size={20} />
           <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm">الأكثر مشاهدة</h4>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {MOST_VIEWED.map((item, index) => (
                <a key={item.id} href="#" className="block p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group">
                    <div className="flex items-start gap-3">
                        <span className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${index < 3 ? 'bg-brand-blue text-white' : 'bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300'}`}>
                            {index + 1}
                        </span>
                        <div>
                             <h5 className="text-sm font-bold text-gray-700 dark:text-gray-300 leading-tight group-hover:text-brand-orange mb-1">
                                {item.title}
                            </h5>
                            <div className="flex items-center gap-1 text-[10px] text-gray-400">
                                <Eye size={10} />
                                <span>{item.views.toLocaleString()} مشاهدة</span>
                            </div>
                        </div>
                    </div>
                </a>
            ))}
        </div>
      </div>

      {/* 2.5 Common Keywords Widget (New) */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm shadow-sm transition-colors p-4">
        <h4 className="flex items-center gap-2 text-gray-800 dark:text-white font-bold mb-4 text-sm">
          <Tag size={16} className="text-brand-orange" />
          كلمات بحث شائعة
        </h4>
        <div className="flex flex-wrap gap-2">
           {COMMON_KEYWORDS.map((keyword, idx) => (
              <Link 
                to={`/?q=${keyword}`}
                key={idx} 
                className="text-xs bg-gray-100 dark:bg-gray-700 hover:bg-brand-blue dark:hover:bg-brand-blue text-gray-600 dark:text-gray-300 hover:text-white px-2.5 py-1.5 rounded transition-all duration-300 shadow-sm hover:shadow"
              >
                  {keyword}
              </Link>
           ))}
        </div>
      </div>

      {/* 3. Social Like Box - Premium Design (WhatsApp Style) */}
      <div className="space-y-4">
          
          {/* Facebook Widget */}
          <a href="#" className="group relative block overflow-hidden rounded-xl bg-gradient-to-br from-[#1877F2] to-[#1259b8] hover:to-[#0f4a9b] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
             <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-10 transition-opacity"></div>
             {/* Shine Effect */}
             <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
             
             {/* Decorative */}
             <div className="absolute -right-6 -bottom-6 text-white/10 rotate-12">
               <Facebook size={100} fill="currentColor" />
             </div>
             
             <div className="relative p-5 flex flex-col items-center text-center">
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform text-[#1877F2]">
                    <Facebook size={24} fill="currentColor" />
                 </div>
                 <h4 className="text-white font-black text-lg mb-1">فيسبوك</h4>
                 <p className="text-blue-100 text-xs mb-4">انضم لصفحتنا الرسمية الآن</p>
                 <span className="bg-white/20 hover:bg-white text-white hover:text-[#1877F2] border border-white/40 rounded-full px-6 py-1.5 text-xs font-bold transition-colors w-full">
                    إعجاب للصفحة
                 </span>
             </div>
          </a>

          {/* Instagram Widget */}
          <a href="#" className="group relative block overflow-hidden rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:bg-gradient-to-bl transition-all duration-500 shadow-md hover:shadow-lg transform hover:-translate-y-1">
             <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              {/* Shine Effect */}
             <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

              {/* Decorative */}
             <div className="absolute -left-4 -top-4 text-white/20 -rotate-12">
               <Instagram size={90} />
             </div>
             
             <div className="relative p-5 flex flex-col items-center text-center">
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform text-[#dc2743]">
                    <Instagram size={24} />
                 </div>
                 <h4 className="text-white font-black text-lg mb-1">إنستغرام</h4>
                 <p className="text-pink-100 text-xs mb-4">صور ومستجدات حصرية</p>
                 <span className="bg-white/20 hover:bg-white text-white hover:text-[#dc2743] border border-white/40 rounded-full px-6 py-1.5 text-xs font-bold transition-colors w-full">
                    متابعة
                 </span>
             </div>
          </a>
      </div>

      {/* 4. AI Assistant Widget (Gemini) */}
      <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border border-blue-200 dark:border-blue-900 p-4 rounded-sm shadow-sm">
        <h4 className="flex items-center gap-2 text-brand-blue dark:text-blue-400 font-bold mb-3">
          <Sparkles className="text-brand-orange" size={20} />
          مستشار التوجيه الذكي
        </h4>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
          اسأل الذكاء الاصطناعي عن التوجيه، المدارس، أو كيفية التحضير للمباريات.
        </p>
        <form onSubmit={handleAiSearch} className="mb-3">
          <textarea 
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder="مثال: ماهي المدارس التي تقبل 12/20 في العلوم؟"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-2 text-sm rounded-sm mb-2 h-20 focus:outline-none focus:border-brand-blue resize-none"
          />
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full bg-brand-blue text-white text-sm py-2 rounded-sm font-bold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
             {loading ? 'جاري التفكير...' : <><span>اسأل المستشار</span> <Send size={14}/></>}
          </button>
        </form>
        {aiResponse && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 rounded text-sm text-gray-700 dark:text-gray-300 leading-relaxed max-h-60 overflow-y-auto">
            {aiResponse}
          </div>
        )}
      </div>

      {/* 5. Newsletter Widget (Updated with Animation) */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-sm transition-colors">
        <h4 className="border-r-4 border-brand-red pr-3 text-brand-blue dark:text-white font-bold mb-4">
          القائمة البريدية
        </h4>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
          اشترك في قائمتنا البريدية للتوصل بجديد الوظائف يومياً.
        </p>
        
        {isSubscribed ? (
            <div className="flex flex-col items-center justify-center p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-sm text-center animate-[pulse_0.5s_ease-in-out]">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mb-3">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
                </div>
                <span className="text-green-800 dark:text-green-200 font-bold text-sm">تم الاشتراك بنجاح!</span>
                <span className="text-green-600 dark:text-green-300 text-xs mt-1">شكراً لانضمامك إلينا.</span>
            </div>
        ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                    <Mail className="absolute right-3 top-2.5 text-gray-400" size={16} />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="أدخل بريدك الإلكتروني" 
                        className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-2 pr-10 text-sm focus:outline-none focus:border-brand-blue rounded-sm disabled:opacity-50"
                        disabled={isSubscribing}
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={isSubscribing}
                    className="w-full bg-brand-red text-white py-2 text-sm font-bold rounded-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSubscribing ? (
                        <>
                            <span>جاري المعالجة...</span>
                            <Loader2 size={16} className="animate-spin" />
                        </>
                    ) : (
                        'اشتراك'
                    )}
                </button>
            </form>
        )}
      </div>

      {/* 6. Categories Widget */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm transition-colors">
         <h4 className="bg-brand-blue text-white p-3 font-bold text-sm">
          تصنيفات الوظائف
        </h4>
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {CATEGORIES.map(cat => (
            <li key={cat.id} className="group">
              <a href="#" className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2">
                    <ChevronLeft size={14} className="text-gray-400 group-hover:text-brand-orange" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-medium group-hover:text-brand-blue dark:group-hover:text-blue-400">{cat.name}</span>
                </div>
                <span className="bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {cat.count}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* 7. Quick Links Widget */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-sm transition-colors">
        <h4 className="border-r-4 border-brand-orange pr-3 text-brand-blue dark:text-white font-bold mb-4">
          روابط مهمة
        </h4>
        <div className="grid grid-cols-2 gap-2">
            {QUICK_LINKS.map((link, idx) => (
                <a key={idx} href={link.url} className="text-xs text-gray-600 dark:text-gray-300 hover:text-brand-blue dark:hover:text-blue-400 hover:underline bg-gray-50 dark:bg-gray-700 p-2 rounded text-center border border-gray-100 dark:border-gray-600 transition-colors">
                    {link.name}
                </a>
            ))}
        </div>
      </div>

      {/* 8. Square Ad Placeholder */}
      <div className="bg-gray-200 dark:bg-gray-700 h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 border border-gray-300 dark:border-gray-600 text-sm rounded-sm">
        مساحة إعلانية
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
