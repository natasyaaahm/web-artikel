import { Helmet } from "react-helmet";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend } from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import AdminLayout from "../../layouts/AdminLayout";

// Daftarkan komponen ChartJS
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);

const Dashboard = () => {
  // Data pertumbuhan pengguna
  const userData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
    datasets: [
      {
        label: "Pengguna Baru",
        data: [65, 59, 80, 81, 56, 72],
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  // Data artikel
  const articleData = {
    labels: ["Publikasi", "Draf", "Arsip"],
    datasets: [
      {
        label: "Artikel",
        data: [45, 12, 8],
        backgroundColor: ["rgba(16, 185, 129, 0.8)", "rgba(245, 158, 11, 0.8)", "rgba(239, 68, 68, 0.8)"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="px-6 py-2">
      <Helmet>
        <title>| Dashboard Admin</title>
        <meta name="description" content="Halaman Pengelolaan Artikel untuk membuat, mengedit, dan menghapus" />
        <meta name="keywords" content="artikel" />
        <meta name="author" content="Tim Pengembang Sistem Manajemen Konten" />
      </Helmet>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Admin</h1>
        <p className="text-gray-600">Selamat datang kembali! Berikut adalah ringkasan data lowongan kerja hari ini.</p>
      </div>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <h3 className="text-sm font-medium text-gray-500">Total Pengguna</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">1.024</p>
          <p className="text-xs sm:text-sm text-green-500 mt-1">↑ 12% dari bulan lalu</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-500">Total Artikel</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">56</p>
          <p className="text-xs sm:text-sm text-green-500 mt-1">↑ 5% dari bulan lalu</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
          <h3 className="text-sm font-medium text-gray-500">Sesi Aktif</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">24</p>
          <p className="text-xs sm:text-sm text-red-500 mt-1">↓ 8% dari minggu lalu</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Pertumbuhan Pengguna</h3>
          <div className="h-64 sm:h-80">
            <Line data={userData} options={options} />
          </div>
        </div>

        {/* Grafik Batang */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Statistik Artikel</h3>
          <div className="h-64 sm:h-80">
            <Bar data={articleData} options={options} />
          </div>
        </div>
      </div>

      {/* Aktivitas Terkini */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Aktivitas Terkini</h2>
          <button className="text-sm text-blue-600 hover:text-blue-800">Lihat Semua</button>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-start pb-4 border-b border-gray-100 last:border-0">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Pengguna baru terdaftar</p>
                <p className="text-xs text-gray-500">10 menit yang lalu</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
