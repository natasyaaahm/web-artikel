import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowLeft, Home, Search, Mail } from "lucide-react";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>404 Halaman Tidak Ditemukan</title>
        <meta name="description" content="Halaman yang Anda cari tidak ditemukan" />
      </Helmet>

      <div className="text-center max-w-md mx-auto">
        {/* Icon atau ilustrasi */}
        <div className="flex justify-center">
          <div className="bg-red-100 p-4 rounded-full">
            <svg
              className="h-12 w-12 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold text-gray-900 tracking-tight">
          404
        </h1>
        <p className="mt-2 text-xl font-medium text-gray-700">
          Halaman tidak ditemukan
        </p>
        <p className="mt-3 text-base text-gray-500">
          Maaf, kami tidak dapat menemukan halaman yang Anda cari. Mungkin alamat URL salah atau halaman telah dipindahkan.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
            Kembali
          </button>

          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Home className="-ml-1 mr-2 h-5 w-5" />
            Beranda
          </button>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6">
          <h3 className="text-sm font-medium text-gray-500">
            Butuh bantuan lebih lanjut?
          </h3>
          <div className="mt-4 flex justify-center space-x-4">
            <button
              onClick={() => navigate("/search")}
              className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              <Search className="mr-2 h-5 w-5" />
              Cari halaman
            </button>
            <a
              href="mailto:support@example.com"
              className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              <Mail className="mr-2 h-5 w-5" />
              Hubungi dukungan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;