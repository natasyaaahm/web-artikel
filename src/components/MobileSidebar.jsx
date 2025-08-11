import { Home, Bookmark, Clock, Hash } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileSidebar = ({ isOpen, onClose }) => {
  return (
    <div 
      className={`fixed inset-y-0 left-0 w-64 bg-white z-30 shadow-lg transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden`}
    >
      <div className="h-full overflow-y-auto py-4">
        <div className="px-4 py-2 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Menu</h3>
        </div>
        
        <nav className="px-2 py-4">
          <Link 
            to="/" 
            className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md mb-1"
            onClick={onClose}
          >
            <Home className="h-5 w-5 mr-3" />
            Beranda
          </Link>
          
          <Link 
            to="/bookmarks" 
            className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md mb-1"
            onClick={onClose}
          >
            <Bookmark className="h-5 w-5 mr-3" />
            Disimpan
          </Link>
          
          <Link 
            to="/recent" 
            className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md mb-1"
            onClick={onClose}
          >
            <Clock className="h-5 w-5 mr-3" />
            Terbaru
          </Link>
          
          <div className="px-3 py-2 text-sm font-medium text-gray-500 mt-4 mb-2">
            Kategori
          </div>
          
          {['Teknologi', 'Bisnis', 'Kesehatan', 'Pendidikan', 'Gaya Hidup'].map(category => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
              className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md mb-1"
              onClick={onClose}
            >
              <Hash className="h-4 w-4 mr-3" />
              {category}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileSidebar;