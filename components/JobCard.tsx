
import React from 'react';
import { JobPost } from '../types';
import { Calendar, Clock, MapPin, ArrowLeft, Building2, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';

interface JobCardProps {
  job: JobPost;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
      {/* "New" Badge */}
      {job.isNew && (
        <div className="absolute top-0 right-0 z-10">
          <div className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 shadow-sm rounded-bl-lg">
            جديد
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start gap-6">
        
        {/* Circular Logo/Thumbnail */}
        <div className="flex-shrink-0 relative mx-auto sm:mx-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white border-2 border-gray-100 flex items-center justify-center p-1 rounded-full shadow-md group-hover:border-brand-blue/20 transition-colors duration-300 overflow-hidden">
              <img 
                src={job.logoUrl} 
                alt={job.organization} 
                className="w-full h-full object-contain rounded-full"
              />
            </div>
        </div>

        {/* Content */}
        <div className="flex-grow w-full text-center sm:text-right">
          <Link to={`/job/${job.id}`} className="block">
            <h3 className="text-lg md:text-xl font-bold text-brand-blue leading-snug mb-2 group-hover:text-brand-orange transition-colors">
              {job.title}
            </h3>
          </Link>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-4 text-xs text-gray-500 mb-3">
            <div className="flex items-center gap-1.5 font-bold text-gray-700 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
               <Building2 size={12} />
               <span>{job.organization}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={12} className="text-brand-orange" />
              <span>{job.location}</span>
            </div>
             <div className="flex items-center gap-1">
              <Calendar size={12} className="text-gray-400" />
              <span>{job.publishDate}</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed pl-0 sm:pl-4">
            {job.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between border-t border-dashed border-gray-200 pt-3 mt-auto gap-3">
            
            {/* Enhanced Deadline Display */}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-red-50 border border-red-100 px-3 py-1.5 rounded-full shadow-sm animate-[pulse_3s_infinite]">
              <div className="relative">
                 <Timer size={16} className="text-brand-red" />
                 <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              </div>
              <span>آخر أجل: <span className="text-brand-red text-sm font-black tracking-wide">{job.deadline}</span></span>
            </div>
            
            <Link 
              to={`/job/${job.id}`} 
              className="relative overflow-hidden group/btn bg-brand-blue text-white text-xs font-bold rounded-full px-5 py-2.5 transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
            >
              <span className="relative z-10">عرض التفاصيل</span>
              <div className="absolute inset-0 bg-brand-orange transform scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-right duration-300 ease-out"></div>
              <ArrowLeft size={16} className="relative z-10 transition-transform duration-300 group-hover/btn:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
