
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import JobDetails from './pages/JobDetails';

// Placeholder components for other pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="container mx-auto px-4 py-20 text-center min-h-[50vh]">
    <h1 className="text-3xl font-bold text-brand-blue dark:text-white mb-4">{title}</h1>
    <p className="text-gray-600 dark:text-gray-300">هذه الصفحة قيد الإنشاء حالياً.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-[#f9f9f9] dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetails />} />
          <Route path="/public" element={<PlaceholderPage title="الوظيفة العمومية" />} />
          <Route path="/private" element={<PlaceholderPage title="القطاع الخاص" />} />
          <Route path="/establishments" element={<PlaceholderPage title="مؤسسات ومكاتب عمومية" />} />
          <Route path="/exams" element={<PlaceholderPage title="نماذج المباريات" />} />
          <Route path="/internships" element={<PlaceholderPage title="طلبات التدريب" />} />
          <Route path="/contact" element={<PlaceholderPage title="اتصل بنا" />} />
        </Routes>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
