import { Search, BookOpen, Home, Bookmark, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const UserNavbar = ({ onMenuToggle, isMobileMenuOpen }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Header */}
        <div className="flex justify-between items-center h-16 lg:hidden">
          <button 
            onClick={onMenuToggle}
            className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
          
          <Link to="/" className="flex items-center">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">RainBlog</span>
          </Link>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
            >
              <Search className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <div className="lg:hidden mt-2 pb-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between h-16">
          {/* Logo dan Navigasi Utama */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">RainBlog</span>
            </Link>
            
            <div className="flex space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 flex items-center text-sm font-medium">
                <Home className="h-5 w-5 mr-1" />
                Beranda
              </Link>
              <Link to="/categories" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Kategori
              </Link>
              <Link to="/popular" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Populer
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Tentang
              </Link>
            </div>
          </div>

          {/* Pencarian dan User Menu */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden lg:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
            
            <div className="hidden lg:flex items-center space-x-4">
              <button className="p-1 text-gray-500 hover:text-blue-600">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="p-1 text-gray-500 hover:text-blue-600">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;