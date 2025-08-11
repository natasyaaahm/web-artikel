import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const UserFooter = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Tentang */}
          <div>
            <h3 className="text-lg font-semibold mb-4">RainBlog</h3>
            <p className="text-gray-400 text-sm">
              Platform berbagi pengetahuan dan artikel terbaik untuk pengembangan diri dan profesional.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Navigasi */}
          <div>
            <h4 className="text-md font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2">
              {['Beranda', 'Artikel', 'Kategori', 'Penulis', 'Tentang Kami'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Kategori */}
          <div>
            <h4 className="text-md font-semibold mb-4">Kategori</h4>
            <ul className="space-y-2">
              {['Teknologi', 'Bisnis', 'Kesehatan', 'Pendidikan', 'Gaya Hidup'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Kontak */}
          <div>
            <h4 className="text-md font-semibold mb-4">Kontak Kami</h4>
            <address className="text-gray-400 not-italic text-sm">
              <p className="mb-2">Jl. Contoh No. 123</p>
              <p className="mb-2">Jakarta, Indonesia</p>
              <p className="mb-2">Email: info@rainblog.com</p>
              <p>Telepon: (021) 1234-5678</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} RainBlog. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-white">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default UserFooter;