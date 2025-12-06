
import React from 'react';
import { Megaphone, BellRing } from 'lucide-react';

interface NewsTickerProps {
  items: string[];
}

const NewsTicker: React.FC<NewsTickerProps> = ({ items }) => {
  // Combine all items into one string with separators
  const singleContent = items.join('   ✦   ');
  
  // We need the content to be duplicated exactly once for the -50% translate hack to loop perfectly
  // Structure: [Content] [Separator] [Content]
  // Animation moves from 0 to -50%. At -50%, the second [Content] is exactly where the first one started.
  
  return (
    <div className="bg-gray-900 text-white text-sm py-0 px-0 flex items-center overflow-hidden border-b-4 border-brand-orange shadow-lg relative z-20 h-14" dir="ltr">
      
      {/* Redesigned Urgent Badge - Solid Red as requested */}
      <div className="relative z-30 h-full flex-shrink-0 cursor-default select-none" dir="rtl">
        <div className="h-full flex items-center bg-red-600 px-6 relative overflow-hidden shadow-[5px_0_20px_rgba(0,0,0,0.5)]">
           
           {/* Subtle texture/stripes */}
           <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.1)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.1)_75%,transparent_75%,transparent)] bg-[length:30px_30px] opacity-30"></div>
           
           <div className="relative z-10 flex items-center gap-3">
              {/* Animated Icon */}
              <div className="relative">
                 <div className="absolute inset-0 bg-white/30 rounded-full animate-ping"></div>
                 <BellRing size={18} className="text-white fill-white animate-[wiggle_1s_ease-in-out_infinite] relative z-10" />
              </div>
              
              <span className="text-white font-black text-sm tracking-wider uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                عاجل
              </span>
           </div>

           {/* Stylized Angled Divider */}
           <div className="absolute top-0 -left-4 w-8 h-full bg-red-700 transform -skew-x-12 border-l border-white/20 shadow-[-5px_0_10px_rgba(0,0,0,0.3)]"></div>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="flex-grow h-full bg-gray-900 relative flex items-center overflow-hidden">
          {/* Gradient fade on edges for smooth look */}
          <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-gray-900 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-gray-900 to-transparent z-20 pointer-events-none"></div>
          
          {/* Continuous Scroll Animation (Right to Left) */}
          {/* Note: We use dir="rtl" on parent or manual CSS to ensure text flows correctly. 
              Here we use flex and translate. 
              To scroll R->L, we translate negative X. */}
          <div className="whitespace-nowrap flex items-center animate-[marquee_60s_linear_infinite] hover:[animation-play-state:paused]">
              {/* Block 1 */}
              <span className="text-gray-100 font-bold text-sm md:text-base mx-4 inline-flex items-center gap-4 flex-shrink-0">
                 {singleContent}
                 <span className="text-brand-orange mx-4">✦</span>
              </span>
              {/* Block 2 (Duplicate for loop) */}
              <span className="text-gray-100 font-bold text-sm md:text-base mx-4 inline-flex items-center gap-4 flex-shrink-0">
                 {singleContent}
                 <span className="text-brand-orange mx-4">✦</span>
              </span>
          </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } 
        }
        @keyframes wiggle {
            0%, 100% { transform: rotate(-10deg); }
            50% { transform: rotate(10deg); }
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
