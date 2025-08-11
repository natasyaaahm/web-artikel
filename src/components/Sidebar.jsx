import { Bookmark, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sticky top-6 space-y-6">
      {/* Kategori */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Kategori</h2>
        <ul className="space-y-3">
          {[
            { name: 'Teknologi', count: 128 },
            { name: 'Bisnis', count: 76 },
            { name: 'Kesehatan', count: 54 },
            { name: 'Pendidikan', count: 42 },
            { name: 'Gaya Hidup', count: 39 }
          ].map((category) => (
            <li key={category.name}>
              <Link 
                to={`/category/${category.name.toLowerCase()}`}
                className="flex justify-between items-center text-gray-700 hover:text-blue-600 group"
              >
                <span className="group-hover:underline">{category.name}</span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  {category.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Artikel Populer */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
          Populer Minggu Ini
        </h2>
        <div className="space-y-4">
          {[1, 2, 3].map(item => (
            <div key={item} className="flex space-x-3 group">
              <div className="flex-shrink-0">
                <img 
                  src={`https://source.unsplash.com/random/80x80?tech=${item}`} 
                  alt="Popular" 
                  className="h-14 w-14 rounded object-cover"
                />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition">
                  <a href="#">Cara Optimalkan Performa Website Anda</a>
                </h3>
                <p className="text-xs text-gray-500 mt-1">1.5K views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Arsip */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-blue-600" />
          Arsip
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'].map(month => (
            <a 
              key={month}
              href="#"
              className="text-center text-sm text-gray-700 hover:text-blue-600 hover:underline py-1"
            >
              {month} 2023
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;