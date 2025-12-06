
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { MOCK_JOBS } from '../constants';
import { Calendar, Clock, MapPin, Share2, Printer, ChevronRight, FileText, CheckCircle, Building2, ArrowDownCircle, Check, ArrowRight, ArrowLeft } from 'lucide-react';

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  
  // Find current job index
  const currentIndex = MOCK_JOBS.findIndex(j => j.id === id);
  const job = MOCK_JOBS[currentIndex];

  // Determine Prev/Next Jobs
  // Note: MOCK_JOBS is usually ordered Newest -> Oldest.
  // Next Job (Newer) = Index - 1
  // Prev Job (Older) = Index + 1
  const prevJob = currentIndex < MOCK_JOBS.length - 1 ? MOCK_JOBS[currentIndex + 1] : null; // Older
  const nextJob = currentIndex > 0 ? MOCK_JOBS[currentIndex - 1] : null; // Newer

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: job?.title || 'Job Offer',
          text: `شاهد هذا العرض الوظيفي: ${job?.title} - ${job?.organization}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-20 text-center dark:bg-gray-900">
        <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">عذراً، هذا الإعلان غير موجود.</h2>
        <Link to="/" className="text-brand-blue dark:text-blue-400 underline mt-4 block">العودة للصفحة الرئيسية</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] dark:bg-gray-900 font-sans transition-colors duration-300">
        
      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 print:hidden">
        <div className="container mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <Link to="/" className="hover:text-brand-blue dark:hover:text-blue-400">الرئيسية</Link>
                <ChevronRight size={12} />
                <Link to={`/${job.category === 'الوظيفة العمومية' ? 'public' : 'private'}`} className="hover:text-brand-blue dark:hover:text-blue-400">{job.category}</Link>
                <ChevronRight size={12} />
                <span className="text-gray-800 dark:text-gray-200 line-clamp-1">{job.title}</span>
            </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Article Content (8 Cols) */}
          <div className="lg:col-span-8">
            <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-sm shadow-sm overflow-hidden transition-colors print:shadow-none print:border-none">
                
                {/* Header Section */}
                <header className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-700 relative bg-gradient-to-b from-blue-50/30 to-transparent dark:from-blue-900/10 print:bg-none">
                    {job.isNew && (
                        <div className="absolute top-0 left-0 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-br shadow-sm z-10 animate-pulse print:hidden">
                            جديد
                        </div>
                    )}
                    
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Circular Logo */}
                        <div className="flex-shrink-0 mx-auto md:mx-0">
                            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white dark:bg-gray-700 border-4 border-white dark:border-gray-600 shadow-md overflow-hidden ring-1 ring-gray-100 dark:ring-gray-600 flex items-center justify-center print:border-gray-300">
                                <img 
                                    src={job.logoUrl} 
                                    alt={job.organization} 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                                />
                            </div>
                        </div>

                        {/* Title & Meta */}
                        <div className="flex-grow text-center md:text-right">
                             <h1 className="text-2xl md:text-3xl font-bold text-brand-blue dark:text-blue-400 leading-snug mb-3 print:text-black">
                                {job.title}
                            </h1>
                            
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-4 text-sm text-gray-600 dark:text-gray-300 mb-4 print:text-gray-800">
                                <div className="flex items-center gap-1.5 font-bold text-brand-blue dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full border border-blue-100 dark:border-blue-800 print:bg-transparent print:border-none print:p-0">
                                    <Building2 size={14} />
                                    <span>{job.organization}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin size={16} className="text-brand-orange" />
                                    <span>{job.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar size={16} />
                                    <span>نشر: {job.publishDate}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg border border-gray-100 dark:border-gray-600 mt-2 print:hidden">
                        <div className="flex items-center gap-2 text-brand-red dark:text-red-400 font-bold text-sm">
                            <Clock size={18} />
                            <span>آخر أجل للتقديم: {job.deadline}</span>
                        </div>
                        <div className="flex gap-3">
                            {/* Print Button */}
                            <button 
                                onClick={handlePrint}
                                className="group relative flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-4 py-2 rounded shadow-sm overflow-hidden transition-all hover:border-brand-blue hover:shadow-md active:scale-95"
                            >
                                <div className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                                <Printer size={16} className="relative z-10 group-hover:text-brand-blue transition-colors group-hover:scale-110 duration-300" />
                                <span className="relative z-10 group-hover:text-brand-blue transition-colors">طباعة</span>
                            </button>

                            {/* Share Button */}
                            <button 
                                onClick={handleShare}
                                className="group relative flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-4 py-2 rounded shadow-sm overflow-hidden transition-all hover:border-brand-orange hover:shadow-md active:scale-95"
                            >
                                <div className="absolute inset-0 bg-orange-50 dark:bg-orange-900/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                                
                                {copied ? (
                                    <Check size={16} className="relative z-10 text-green-600 animate-bounce" />
                                ) : (
                                    <Share2 size={16} className="relative z-10 group-hover:text-brand-orange transition-colors group-hover:rotate-12 duration-300" />
                                )}
                                
                                <span className={`relative z-10 transition-colors ${copied ? 'text-green-600' : 'group-hover:text-brand-orange'}`}>
                                    {copied ? 'تم النسخ!' : 'مشاركة'}
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Body Content */}
                <div className="p-6 md:p-8 space-y-8">
                    
                    {/* Introduction */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 border-r-4 border-brand-orange pr-3 print:border-black">تفاصيل الإعلان</h3>
                        <div className="text-gray-700 dark:text-gray-300 leading-8 text-justify whitespace-pre-line print:text-black">
                            {job.details || job.description}
                        </div>
                    </section>

                    {/* Requirements */}
                    {job.requirements && job.requirements.length > 0 && (
                        <section className="bg-gray-50 dark:bg-gray-700/30 p-6 rounded border border-gray-200 dark:border-gray-600 print:bg-white print:border-gray-300">
                            <h3 className="text-lg font-bold text-brand-blue dark:text-blue-400 mb-4 flex items-center gap-2 print:text-black">
                                <CheckCircle size={20} className="text-brand-blue dark:text-blue-400 print:text-black" />
                                شروط الترشيح
                            </h3>
                            <ul className="space-y-3">
                                {job.requirements.map((req, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 print:text-black">
                                        <span className="mt-1.5 w-1.5 h-1.5 bg-brand-orange rounded-full flex-shrink-0 print:bg-black"></span>
                                        <span className="leading-relaxed">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Attachments & Links - Enhanced */}
                    <section className="print:hidden">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 border-r-4 border-brand-red pr-3">ملفات ومرفقات</h3>
                        <div className="grid gap-4">
                            {job.attachments?.map((file, idx) => (
                                <a 
                                  key={idx} 
                                  href="#" 
                                  className="group relative flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-600 rounded-lg transition-all duration-300 hover:border-brand-blue hover:shadow-md bg-white dark:bg-gray-700/50 overflow-hidden"
                                >
                                    {/* Hover Background Animation */}
                                    <div className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-500 ease-out"></div>
                                    
                                    {/* Icon */}
                                    <div className="relative z-10 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                                        <FileText size={24} />
                                    </div>
                                    
                                    {/* Text */}
                                    <div className="relative z-10 flex-grow">
                                        <span className="block font-bold text-gray-700 dark:text-gray-200 group-hover:text-brand-blue dark:group-hover:text-blue-400 transition-colors">
                                            {file}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">انقر للتحميل</span>
                                    </div>

                                    {/* Download Arrow */}
                                    <div className="relative z-10 bg-gray-50 dark:bg-gray-800 p-2 rounded-full text-gray-400 group-hover:text-brand-blue group-hover:bg-white dark:group-hover:bg-gray-900 transition-all shadow-sm">
                                       <ArrowDownCircle size={20} className="group-hover:animate-bounce" />
                                    </div>
                                </a>
                            ))}
                            
                            <a 
                              href="#" 
                              className="block text-center bg-brand-orange text-white font-bold py-3 rounded shadow hover:bg-orange-700 transition-all hover:shadow-lg active:scale-[0.98]"
                            >
                                رابط التسجيل الرسمي
                            </a>
                        </div>
                    </section>

                    {/* Navigation - Next/Prev - Premium Design */}
                    <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 print:hidden">
                        {/* Next Job (Newer in time) */}
                        {nextJob ? (
                             <Link to={`/job/${nextJob.id}`} className="group relative overflow-hidden bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-brand-blue dark:hover:border-blue-500 transition-all duration-300 hover:shadow-md text-right">
                                <div className="absolute inset-0 bg-gradient-to-l from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative z-10">
                                    <span className="text-xs text-gray-400 flex items-center gap-1 mb-1 group-hover:text-brand-blue transition-colors">
                                        <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                                        الإعلان التالي
                                    </span>
                                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-blue-400 transition-colors">
                                        {nextJob.title}
                                    </h4>
                                </div>
                             </Link>
                        ) : (
                            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 opacity-50 cursor-not-allowed text-right">
                                <span className="text-xs text-gray-400 block mb-1">الإعلان التالي</span>
                                <span className="text-sm font-bold text-gray-500">لا يوجد إعلان أحدث</span>
                            </div>
                        )}

                        {/* Prev Job (Older in time) */}
                        {prevJob ? (
                             <Link to={`/job/${prevJob.id}`} className="group relative overflow-hidden bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-brand-blue dark:hover:border-blue-500 transition-all duration-300 hover:shadow-md text-left">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative z-10">
                                    <span className="text-xs text-gray-400 flex items-center justify-end gap-1 mb-1 group-hover:text-brand-blue transition-colors">
                                        الإعلان السابق
                                        <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
                                    </span>
                                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-blue-400 transition-colors">
                                        {prevJob.title}
                                    </h4>
                                </div>
                             </Link>
                        ) : (
                            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 opacity-50 cursor-not-allowed text-left">
                                <span className="text-xs text-gray-400 block mb-1">الإعلان السابق</span>
                                <span className="text-sm font-bold text-gray-500">لا يوجد إعلان أقدم</span>
                            </div>
                        )}
                    </div>
                    
                </div>
            </article>
          </div>

          {/* Sidebar Area (4 Cols) */}
          <aside className="lg:col-span-4 print:hidden">
             <Sidebar />
          </aside>

        </div>
      </main>
    </div>
  );
};

export default JobDetails;
