
import React, { useState, useEffect } from 'react';
import NewsTicker from '../components/NewsTicker';
import Sidebar from '../components/Sidebar';
import JobCard from '../components/JobCard';
import { MOCK_JOBS } from '../constants';
import { MessageCircle, SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

const ITEMS_PER_PAGE = 10;

const Home: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');

  // Dynamically get the latest 4 jobs for the ticker
  const breakingNews = MOCK_JOBS.slice(0, 4).map(job => `${job.title} - ${job.organization}`);

  // Filter Jobs based on Search Query
  const filteredJobs = searchQuery 
    ? MOCK_JOBS.filter(job => 
        job.title.includes(searchQuery) || 
        job.organization.includes(searchQuery) || 
        job.category.includes(searchQuery) ||
        job.description.includes(searchQuery)
      )
    : MOCK_JOBS;

  // Pagination Logic (Applied after filtering)
  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const currentJobs = filteredJobs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Generate page numbers
  const renderPaginationButtons = () => {
    let pages = [];
    if (totalPages <= 5) {
         pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
        // Simple logic for brevity: First 3, then ..., then last
        if (currentPage <= 3) {
            pages = [1, 2, 3, 4, '...', totalPages];
        } else if (currentPage > totalPages - 3) {
            pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        } else {
            pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
        }
    }

    return pages.map((page, index) => {
        if (page === '...') return <span key={`dots-${index}`} className="px-2 py-2 text-gray-400">...</span>;
        return (
            <button
                key={page}
                onClick={() => handlePageChange(page as number)}
                className={`px-4 py-2 border rounded-sm font-bold transition-colors ${
                    currentPage === page 
                    ? 'bg-brand-blue text-white border-brand-blue' 
                    : 'bg-white border-gray-300 hover:bg-gray-100 text-gray-700'
                }`}
            >
                {page}
            </button>
        );
    });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* Ticker Section */}
      <NewsTicker items={breakingNews} />

      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content Area (8 Cols) */}
          <div className="lg:col-span-8">
            
            {/* Main Header of Content */}
            <div className="flex items-center justify-between mb-6 border-b-2 border-gray-200 pb-2">
              <h2 className="text-2xl font-bold text-brand-blue border-b-4 border-brand-orange pb-2 -mb-3 inline-block">
                {searchQuery ? `نتائج البحث: "${searchQuery}"` : 'آخر عروض التوظيف والمباريات'}
              </h2>
              {totalPages > 0 && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  الصفحة {currentPage} من {totalPages}
                </span>
              )}
            </div>

            {/* Job Posts Feed */}
            <div className="space-y-4">
              {currentJobs.length > 0 ? (
                currentJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="text-center py-10 bg-white border border-gray-200 rounded-lg">
                    <div className="flex justify-center mb-3">
                        <SearchX size={48} className="text-gray-300" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-600 mb-2">لم يتم العثور على وظائف</h3>
                    <p className="text-gray-500 text-sm">حاول البحث بكلمات مفتاحية أخرى أو تصفح الأقسام.</p>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="mt-8 flex justify-center gap-2 items-center flex-wrap">
                <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-100 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    السابق
                </button>
                
                {renderPaginationButtons()}

                <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-100 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    التالي
                </button>
                </div>
            )}

            {/* WhatsApp CTA Section */}
            <div className="mt-12 mb-6">
                <a 
                  href="https://whatsapp.com/channel/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-xl bg-gradient-to-r from-green-500 via-green-600 to-green-500 bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  
                  {/* Decorative circles */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

                  <div className="relative p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
                      
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md animate-[bounce_2s_infinite]">
                            <MessageCircle size={36} className="text-green-600 fill-green-600" />
                        </div>
                        <div className="flex flex-col text-white">
                            <h3 className="text-xl md:text-2xl font-black mb-1">انضم إلى قناتنا على الواتساب الآن!</h3>
                            <p className="text-green-50 text-sm md:text-base opacity-90 font-medium">
                                توصل بجديد المباريات والوظائف فور إعلانها مباشرة على هاتفك.
                            </p>
                        </div>
                      </div>

                      <div className="bg-white text-green-700 hover:text-green-800 px-8 py-3 rounded-full font-bold shadow-md transition-transform group-hover:scale-105 whitespace-nowrap">
                          اشترك مجاناً
                      </div>
                  </div>
                </a>
            </div>

          </div>

          {/* Sidebar Area (4 Cols) */}
          <aside className="lg:col-span-4">
            <Sidebar />
          </aside>

        </div>
      </main>
    </div>
  );
};

export default Home;
