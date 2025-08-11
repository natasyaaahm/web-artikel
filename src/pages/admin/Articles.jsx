import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Search, Filter, Plus, MoreVertical, Edit, Trash2, Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { format, parseISO } from "date-fns";
import { id } from "date-fns/locale";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import ConfirmModal from "../../components/Modal";

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [selectedArticles, setSelectedArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [dateRange, setDateRange] = useState({
    start: new Date("2020-01-01"),
    end: new Date(),
  });
  const [isLoading, setIsLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const mockArticles = useMemo(
    () => [
      { id: 1, title: "Memulai dengan React", category: "Pemrograman", status: "published", createdAt: "2023-05-15", updatedAt: "2023-05-16" },
      { id: 2, title: "Getting Started with React", category: "Programming", status: "published", createdAt: "2023-05-15", updatedAt: "2023-05-16" },
      { id: 3, title: "Advanced CSS Techniques", category: "Web Design", status: "draft", createdAt: "2023-06-20", updatedAt: "2023-06-21" },
      { id: 4, title: "Node.js Best Practices", category: "Backend", status: "published", createdAt: "2023-07-10", updatedAt: "2023-07-12" },
      { id: 5, title: "Pengenalan TypeScript", category: "Pemrograman", status: "published", createdAt: "2023-08-05", updatedAt: "2023-08-07" },
      { id: 6, title: "Optimasi Performa React", category: "Pemrograman", status: "published", createdAt: "2023-09-12", updatedAt: "2023-09-15" },
      { id: 7, title: "Desain Responsif Modern", category: "Desain Web", status: "draft", createdAt: "2023-10-01", updatedAt: "2023-10-03" },
      { id: 8, title: "Autentikasi dengan JWT", category: "Keamanan", status: "published", createdAt: "2023-11-18", updatedAt: "2023-11-20" },
    ],
    []
  );

  useEffect(() => {
    setTimeout(() => {
      setArticles(mockArticles);
      setIsLoading(false);
    }, 800);
  }, [mockArticles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const searchMatch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || article.category.toLowerCase().includes(searchTerm.toLowerCase());
      const statusMatch = filterStatus === "all" || article.status === filterStatus;
      const dateMatch = !dateRange.start || !dateRange.end || (parseISO(article.createdAt) >= dateRange.start && parseISO(article.createdAt) <= dateRange.end);
      return searchMatch && statusMatch && dateMatch;
    });
  }, [articles, searchTerm, filterStatus, dateRange]);

  const { currentItems, totalPages } = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredArticles.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
    return { currentItems, totalPages };
  }, [filteredArticles, currentPage, itemsPerPage]);

  const toggleArticleSelection = (id) => {
    setSelectedArticles((prev) => (prev.includes(id) ? prev.filter((articleId) => articleId !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    if (selectedArticles.length === currentItems.length) {
      setSelectedArticles([]);
    } else {
      setSelectedArticles(currentItems.map((article) => article.id));
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setDropdownOpen(null);
  };

  // const handleDelete = (id) => {
  //   if (window.confirm("Apakah Anda yakin ingin menghapus artikel ini?")) {
  //     setArticles((prev) => prev.filter((article) => article.id !== id));
  //     setSelectedArticles((prev) => prev.filter((articleId) => articleId !== id));
  //     setDropdownOpen(null);
  //     if (currentItems.length === 1 && currentPage > 1) {
  //       setCurrentPage((prev) => prev - 1);
  //     }
  //   }
  // };
  const handleDelete = (id) => {
    setIsDeleting(true);
    setArticles((prev) => prev.filter((article) => article.id !== id));
    setSelectedArticles((prev) => prev.filter((articleId) => articleId !== id));
    setDropdownOpen(null);
    if (currentItems.length === 1 && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }, 1000);
  };

  const bulkUpdateStatus = (status) => {
    setArticles((prev) => prev.map((article) => (selectedArticles.includes(article.id) ? { ...article, status } : article)));
    setSelectedArticles([]);
  };

  const exportToCSV = () => {
    const csv = Papa.unparse(filteredArticles);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "articles.csv");
  };

  const StatusBadge = ({ status }) => (
    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${status === "published" ? "bg-green-100 text-green-800" : status === "draft" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}`}>
      {status === "published" ? "Published" : "Draft"}
    </span>
  );

  return (
    <div className="px-6 py-2">
      <Helmet>
        <title>| Manajemen Artikel</title>
        <meta name="description" content="Halaman dashboard administrator untuk memantau statistik sistem" />
        <meta name="keywords" content="dashboard, admin, statistik, pengguna, artikel" />
        <meta name="author" content="Tim Pengembang Sistem Manajemen Konten" />
      </Helmet>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Artikel</h1>
          <p className="text-gray-600">Kelola artikel Anda dengan mudah</p>
        </div>
        <div className="flex flex-row gap-2">
          <Link to="/admin/articles/create" className="btn-primary flex items-center">
            <Plus size={18} className="mr-2" /> Tambah Artikel
          </Link>
          <button onClick={exportToCSV} className="btn-primary-2">
            Export CSV
          </button>
        </div>
      </div>

      {selectedArticles.length > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg mb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center">
            <Check className="text-blue-600 mr-2" size={18} />
            <span className="font-medium">{selectedArticles.length} artikel dipilih</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => bulkUpdateStatus("published")} className="btn-secondary flex items-center">
              <Check className="mr-1" size={16} /> Set Published
            </button>
            <button onClick={() => bulkUpdateStatus("draft")} className="btn-secondary flex items-center">
              <Edit className="mr-1" size={16} /> Set Draft
            </button>
            <button
              onClick={() => {
                setShowDeleteModal(true);
              }}
              className="btn-danger flex items-center"
            >
              <Trash2 className="mr-1" size={16} /> Hapus Terpilih
            </button>
          </div>
        </div>
      )}

      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full sm:w-1/2 md:w-1/3">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari artikel..."
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="relative w-full sm:w-1/4">
            <Filter className="absolute left-3 top-3 text-gray-400" size={18} />
            <select
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition appearance-none"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">Semua Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <div className="relative flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
            {/* Date range inputs - stacked on mobile */}
            <div className="flex items-center gap-2 w-full">
              <input
                type="date"
                className="px-3 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={format(dateRange.start, "yyyy-MM-dd")}
                onChange={(e) => {
                  setDateRange({ ...dateRange, start: new Date(e.target.value) });
                  setCurrentPage(1);
                }}
                max={format(dateRange.end, "yyyy-MM-dd")}
              />
              <span className="text-gray-500 hidden sm:inline">Sampai</span>
            </div>
            <div className="flex items-center gap-2 w-full">
              <input
                type="date"
                className="px-3 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={dateRange.end ? format(dateRange.end, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd")}
                min={dateRange.start ? format(dateRange.start, "yyyy-MM-dd") : undefined}
                onChange={(e) => {
                  setDateRange({ ...dateRange, end: new Date(e.target.value) });
                  setCurrentPage(1);
                }}
              />
              <button
                onClick={() => {
                  const defaultStart = new Date("2020-01-01");
                  const defaultEnd = new Date();
                  setDateRange({ start: defaultStart, end: defaultEnd });
                  setCurrentPage(1);
                }}
                className="btn-danger"
              >
                <RotateCcw />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
        {isLoading ? (
          <div className="p-6 text-center flex justify-center items-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
            <span>Memuat data...</span>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Tidak ada artikel yang ditemukan</div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 w-10 sm:px-6">
                      <input type="checkbox" checked={selectedArticles.length === currentItems.length && currentItems.length > 0} onChange={toggleSelectAll} className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" />
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 uppercase tracking-wider sm:px-6">Judul</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 uppercase tracking-wider sm:px-6">Kategori</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 uppercase tracking-wider sm:px-6">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 uppercase tracking-wider sm:px-6">Tanggal Dibuat</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-700 uppercase tracking-wider sm:px-6">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentItems.map((article) => (
                    <tr key={article.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap sm:px-6">
                        <input type="checkbox" checked={selectedArticles.includes(article.id)} onChange={() => toggleArticleSelection(article.id)} className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" />
                      </td>
                      <td className="px-4 py-4 sm:px-6">
                        <div className="font-medium text-gray-900 truncate max-w-xs">{article.title}</div>
                      </td>
                      <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-gray-500">{article.category}</td>
                      <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
                        <StatusBadge status={article.status} />
                      </td>
                      <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-gray-500">{format(parseISO(article.createdAt), "dd MMMM yyyy", { locale: id })}</td>
                      <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-right relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDropdownOpen(dropdownOpen === article.id ? null : article.id);
                          }}
                          className="p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          aria-label="Menu aksi"
                        >
                          <MoreVertical size={18} />
                        </button>
                        {dropdownOpen === article.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10" onClick={(e) => e.stopPropagation()}>
                            <div className="py-1">
                              <Link to={`/admin/articles/edit/${article.id}`} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setDropdownOpen(null)}>
                                <Edit size={16} className="mr-2" /> Edit
                              </Link>
                              <button onClick={() => setShowDeleteModal(true)} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
                                <Trash2 size={16} className="mr-2" /> Hapus
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {filteredArticles.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="btn-secondary flex items-center">
              <ChevronLeft size={16} className="mr-1" /> Sebelumnya
            </button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => handlePageChange(page)} className={`px-3 py-1 rounded ${currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                  {page}
                </button>
              ))}
            </div>

            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="btn-secondary flex items-center">
              Selanjutnya <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Hapus Artikel"
        message="Yakin ingin menghapus artikel ini? Tindakan ini tidak dapat dibatalkan."
        confirmText={isDeleting ? "Menghapus..." : "Hapus"}
        confirmColor="red"
      />
    </div>
  );
};

export default Articles;
