import { Helmet } from 'react-helmet';
import { Bookmark, Heart, Share2, MessageSquare, Clock, User } from 'lucide-react';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Panduan Lengkap React Hooks | RainBlog</title>
        <meta name="description" content="Pelajari cara menggunakan React Hooks untuk membangun aplikasi React yang modern dan efisien" />
      </Helmet>
      
      <article className="bg-white p-6 rounded-lg shadow-sm">
        {/* Header Artikel */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center text-sm text-gray-500 mb-4 gap-2">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Teknologi</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              5 menit baca
            </span>
            <span>•</span>
            <span>Diterbitkan 3 hari lalu</span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
            Panduan Lengkap Menggunakan React Hooks untuk Pemula
          </h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="https://randomuser.me/api/portraits/men/32.jpg" 
                alt="Penulis" 
                className="h-10 w-10 rounded-full mr-3"
              />
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-gray-500">Frontend Developer</p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-full">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-full">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>
        
        {/* Konten Artikel */}
        <div className="prose max-w-none">
          <img 
            src="https://source.unsplash.com/random/800x400?react" 
            alt="React Hooks" 
            className="w-full h-auto rounded-lg mb-6"
          />
          
          <p className="text-lg text-gray-700 mb-6">
            React Hooks telah merevolusi cara kita menulis komponen di React. Dalam artikel ini, kita akan mempelajari dasar-dasar Hooks dan bagaimana menggunakannya secara efektif dalam pengembangan aplikasi modern.
          </p>
          
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-4">Apa itu React Hooks?</h2>
          <p>
            React Hooks diperkenalkan pada React 16.8 sebagai cara untuk menggunakan state dan fitur React lainnya tanpa menulis kelas. Hooks memungkinkan Anda "mengaitkan" state dan lifecycle React dari komponen fungsi, membuat kode lebih mudah dibaca dan dipelihara.
          </p>
          
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-4">Keuntungan Menggunakan Hooks</h2>
          <ul className="space-y-2">
            <li>Kode yang lebih sederhana dan mudah dipahami</li>
            <li>Mengurangi kompleksitas komponen kelas</li>
            <li>Memudahkan penggunaan kembali logika stateful</li>
            <li>Lebih mudah untuk melakukan testing</li>
          </ul>
          
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-4">Hooks Dasar yang Perlu Diketahui</h2>
          
          <h3 className="text-lg font-semibold mt-6 mb-3">useState</h3>
          <p>
            useState memungkinkan Anda menambahkan state lokal ke komponen fungsi. Berikut contoh penggunaannya:
          </p>
          
          <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm my-4">
            {`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`}
          </pre>
          
          <h3 className="text-lg font-semibold mt-6 mb-3">useEffect</h3>
          <p>
            useEffect memungkinkan Anda melakukan side effects seperti data fetching, subscriptions, atau manually changing the DOM dalam komponen fungsi.
          </p>
          
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-4">Kesimpulan</h2>
          <p>
            React Hooks menyederhanakan pengembangan dengan React dan membuat kode lebih mudah dibaca dan dipelihara. Dengan memahami konsep dasar ini, Anda dapat mulai membangun aplikasi React yang lebih efisien dan modular. Mulailah dengan hooks dasar seperti useState dan useEffect, kemudian eksplorasi hooks lainnya seperti useContext, useReducer, dan custom hooks untuk kebutuhan yang lebih kompleks.
          </p>
        </div>
        
        {/* Footer Artikel */}
        <footer className="mt-12 pt-6 border-t border-gray-200">
          {/* Tags */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'JavaScript', 'Hooks', 'Frontend', 'Web Development'].map(tag => (
                <a 
                  key={tag}
                  href="#"
                  className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm hover:bg-gray-200"
                >
                  #{tag}
                </a>
              ))}
            </div>
          </div>
          
          {/* Aksi Sosial */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex space-x-4">
              <button className="flex items-center text-gray-700 hover:text-blue-600">
                <Heart className="h-5 w-5 mr-1" />
                <span>125 Suka</span>
              </button>
              <button className="flex items-center text-gray-700 hover:text-blue-600">
                <MessageSquare className="h-5 w-5 mr-1" />
                <span>28 Komentar</span>
              </button>
            </div>
            
            <div className="flex space-x-3">
              <span className="text-sm text-gray-500">Bagikan:</span>
              {['Facebook', 'Twitter', 'LinkedIn', 'WhatsApp'].map(social => (
                <a 
                  key={social}
                  href="#"
                  className="text-gray-500 hover:text-blue-600"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          {/* Penulis */}
          <div className="mt-8 bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center">
              <img 
                src="https://randomuser.me/api/portraits/men/32.jpg" 
                alt="Penulis" 
                className="h-16 w-16 rounded-full mr-4"
              />
              <div>
                <h3 className="text-lg font-semibold">Tentang Penulis</h3>
                <p className="text-gray-600 mt-1">John Doe adalah seorang Frontend Developer dengan pengalaman 5 tahun bekerja dengan React dan JavaScript modern.</p>
                <button className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium">
                  Lihat semua artikel oleh John Doe →
                </button>
              </div>
            </div>
          </div>
        </footer>
      </article>
      
      {/* Artikel Terkait */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Artikel Terkait</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(item => (
            <div key={item} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
              <img 
                src={`https://source.unsplash.com/random/400x300?tech=${item}`} 
                alt="Related" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center text-xs text-gray-500 mb-2">
                  <span>Teknologi</span>
                  <span className="mx-2">•</span>
                  <span>5 min read</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 hover:text-blue-600">
                  <a href="#">Mengoptimalkan Performa Aplikasi React</a>
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  Tips dan trik untuk meningkatkan kecepatan dan efisiensi aplikasi React Anda.
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <User className="h-4 w-4 mr-1" />
                  <span>Jane Smith</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;