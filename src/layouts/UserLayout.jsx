import { Outlet } from 'react-router-dom';
import ArticleNavbar from '../components/UserNavbar';
import ArticleFooter from '../components/UserFooter';
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import MobileSidebar from '../components/MobileSidebar';

const UserLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <ArticleNavbar 
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
        isMobileMenuOpen={isMobileMenuOpen}
      />
      
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && windowWidth < 1024 && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:w-1/4">
              <Sidebar />
            </aside>
            
            {/* Mobile Sidebar */}
            <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
            
            {/* Konten Utama */}
            <div className="w-full lg:w-2/4">
              <Outlet />
            </div>
            
            {/* Sidebar Kanan */}
            <aside className="hidden lg:block lg:w-1/4">
              <div className="sticky top-6 space-y-6">
                <TagCloud />
                <NewsletterForm />
                <TrendingArticles />
              </div>
            </aside>
          </div>
        </div>
      </main>
      
      <ArticleFooter />
    </div>
  );
};

// Komponen Pendukung
const TagCloud = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <h2 className="text-lg font-semibold mb-4">Tag Populer</h2>
    <div className="flex flex-wrap gap-2">
      {['React', 'JavaScript', 'Web Development', 'UI/UX', 'Programming', 'Tips', 'CSS', 'Node.js'].map(tag => (
        <a 
          key={tag} 
          href="#" 
          className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm hover:bg-gray-200 transition"
        >
          #{tag}
        </a>
      ))}
    </div>
  </div>
);

const NewsletterForm = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <h2 className="text-lg font-semibold mb-4">Newsletter</h2>
    <p className="text-gray-600 mb-4 text-sm">
      Dapatkan artikel terbaru langsung ke email Anda
    </p>
    <form className="space-y-3">
      <input 
        type="email" 
        placeholder="Alamat email Anda" 
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        required
      />
      <button 
        type="submit" 
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition text-sm font-medium"
      >
        Berlangganan
      </button>
    </form>
  </div>
);

const TrendingArticles = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <h2 className="text-lg font-semibold mb-4">Trending</h2>
    <div className="space-y-4">
      {[1, 2, 3].map(item => (
        <div key={item} className="flex space-x-3 group">
          <div className="flex-shrink-0">
            <img 
              src={`https://source.unsplash.com/random/80x80?technology=${item}`} 
              alt="Trending" 
              className="h-16 w-16 rounded object-cover"
            />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition">
              <a href="#">10 Tips Meningkatkan Performa Aplikasi React Anda</a>
            </h3>
            <p className="text-xs text-gray-500 mt-1">1.2K views</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default UserLayout;