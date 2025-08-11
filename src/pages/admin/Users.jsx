import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Search, Filter, Plus, MoreVertical, Edit, Trash2, Check, ChevronLeft, ChevronRight, RotateCcw, User, Mail, Lock } from "lucide-react";
import { format, parseISO } from "date-fns";
import { id } from "date-fns/locale";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import ConfirmModal from "../../components/Modal";

// Komponen Avatar untuk foto profil
const Avatar = ({ src, name, size = "md" }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12"
  };

  if (src) {
    return (
      <img
        className={`${sizeClasses[size]} rounded-full object-cover`}
        src={src}
        alt={name}
      />
    );
  }

  // Fallback ke inisial jika tidak ada gambar
  const initials = name.split(" ").map(n => n[0]).join("").toUpperCase();
  
  return (
    <div className={`${sizeClasses[size]} rounded-full bg-blue-500 flex items-center justify-center text-white font-medium`}>
      {initials}
    </div>
  );
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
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

  const mockUsers = useMemo(
    () => [
      { 
        id: 1, 
        name: "Admin Utama", 
        email: "admin@example.com", 
        role: "admin", 
        status: "active", 
        createdAt: "2023-01-15", 
        lastLogin: "2023-12-01T08:30:00",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      { 
        id: 2, 
        name: "Editor Konten", 
        email: "editor@example.com", 
        role: "editor", 
        status: "active", 
        createdAt: "2023-02-20", 
        lastLogin: "2023-12-01T10:15:00",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      { 
        id: 3, 
        name: "Penulis 1", 
        email: "writer1@example.com", 
        role: "writer", 
        status: "active", 
        createdAt: "2023-03-10", 
        lastLogin: "2023-11-30T14:45:00",
        avatar: "https://randomuser.me/api/portraits/men/75.jpg"
      },
      { 
        id: 4, 
        name: "Penulis 2", 
        email: "writer2@example.com", 
        role: "writer", 
        status: "inactive", 
        createdAt: "2023-04-05", 
        lastLogin: "2023-10-15T09:20:00",
        avatar: null // Tidak ada foto profil
      },
      { 
        id: 5, 
        name: "Subscriber Premium", 
        email: "premium@example.com", 
        role: "subscriber", 
        status: "active", 
        createdAt: "2023-05-12", 
        lastLogin: "2023-12-01T07:10:00",
        avatar: "https://randomuser.me/api/portraits/women/63.jpg"
      },
      { 
        id: 6, 
        name: "Subscriber Reguler", 
        email: "regular@example.com", 
        role: "subscriber", 
        status: "active", 
        createdAt: "2023-06-18", 
        lastLogin: "2023-11-29T16:30:00",
        avatar: "https://randomuser.me/api/portraits/men/22.jpg"
      },
      { 
        id: 7, 
        name: "Editor Senior", 
        email: "senior.editor@example.com", 
        role: "editor", 
        status: "active", 
        createdAt: "2023-07-22", 
        lastLogin: "2023-11-30T11:25:00",
        avatar: null // Tidak ada foto profil
      },
      { 
        id: 8, 
        name: "User Ditangguhkan", 
        email: "suspended@example.com", 
        role: "subscriber", 
        status: "suspended", 
        createdAt: "2023-08-30", 
        lastLogin: "2023-09-10T13:40:00",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg"
      },
    ],
    []
  );

  useEffect(() => {
    setTimeout(() => {
      setUsers(mockUsers);
      setIsLoading(false);
    }, 800);
  }, [mockUsers]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch = 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const roleMatch = filterRole === "all" || user.role === filterRole;
      const statusMatch = filterStatus === "all" || user.status === filterStatus;
      const dateMatch = !dateRange.start || !dateRange.end || 
        (parseISO(user.createdAt)) >= dateRange.start && 
        (parseISO(user.createdAt) <= dateRange.end);
      
      return searchMatch && roleMatch && statusMatch && dateMatch;
    });
  }, [users, searchTerm, filterRole, filterStatus, dateRange]);

  const { currentItems, totalPages } = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    return { currentItems, totalPages };
  }, [filteredUsers, currentPage, itemsPerPage]);

  const toggleUserSelection = (id) => {
    setSelectedUsers((prev) => 
      prev.includes(id) ? prev.filter((userId) => userId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedUsers.length === currentItems.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(currentItems.map((user) => user.id));
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setDropdownOpen(null);
  };

  const handleDelete = (id) => {
    setIsDeleting(true);
    setUsers((prev) => prev.filter((user) => user.id !== id));
    setSelectedUsers((prev) => prev.filter((userId) => userId !== id));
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
    setUsers((prev) => 
      prev.map((user) => 
        selectedUsers.includes(user.id) ? { ...user, status } : user
      )
    );
    setSelectedUsers([]);
  };

  const exportToCSV = () => {
    const csv = Papa.unparse(filteredUsers);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "users.csv");
  };

  const RoleBadge = ({ role }) => (
    <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${
      role === "admin" ? "bg-purple-100 text-purple-800" :
      role === "editor" ? "bg-blue-100 text-blue-800" :
      role === "writer" ? "bg-green-100 text-green-800" :
      "bg-gray-100 text-gray-800"
    }`}>
      {role === "admin" ? "Admin" :
       role === "editor" ? "Editor" :
       role === "writer" ? "Penulis" : "Subscriber"}
    </span>
  );

  const StatusBadge = ({ status }) => (
    <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${
      status === "active" ? "bg-green-100 text-green-800" :
      status === "inactive" ? "bg-yellow-100 text-yellow-800" :
      "bg-red-100 text-red-800"
    }`}>
      {status === "active" ? "Aktif" :
       status === "inactive" ? "Nonaktif" : "Ditangguhkan"}
    </span>
  );

  return (
    <div className="px-4 sm:px-6 py-2">
      <Helmet>
        <title>| Manajemen Pengguna</title>
        <meta name="description" content="Halaman dashboard administrator untuk mengelola pengguna sistem" />
        <meta name="keywords" content="dashboard, admin, pengguna, manajemen, role" />
        <meta name="author" content="Tim Pengembang Sistem Manajemen Konten" />
      </Helmet>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Manajemen Pengguna</h1>
          <p className="text-sm sm:text-base text-gray-600">Kelola pengguna sistem Anda</p>
        </div>
        <div className="flex flex-row gap-2 w-full md:w-auto">
          <Link to="/admin/users/create" className="btn-primary flex items-center text-sm sm:text-base">
            <Plus size={16} className="mr-1 sm:mr-2" /> 
            <span className="hidden sm:inline">Tambah Pengguna</span>
            <span className="sm:hidden">Tambah</span>
          </Link>
          <button onClick={exportToCSV} className="btn-primary-2 text-sm sm:text-base">
            Export CSV
          </button>
        </div>
      </div>

      {selectedUsers.length > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center">
            <Check className="text-blue-600 mr-2" size={18} />
            <span className="font-medium text-sm sm:text-base">{selectedUsers.length} pengguna dipilih</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => bulkUpdateStatus("active")} 
              className="btn-secondary flex items-center text-xs sm:text-sm"
            >
              <Check className="mr-1" size={14} /> <span className="hidden sm:inline">Set</span> Aktif
            </button>
            <button 
              onClick={() => bulkUpdateStatus("inactive")} 
              className="btn-secondary flex items-center text-xs sm:text-sm"
            >
              <User className="mr-1" size={14} /> <span className="hidden sm:inline">Set</span> Nonaktif
            </button>
            <button 
              onClick={() => bulkUpdateStatus("suspended")} 
              className="btn-secondary flex items-center text-xs sm:text-sm"
            >
              <Lock className="mr-1" size={14} /> Tangguhkan
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="btn-danger flex items-center text-xs sm:text-sm"
            >
              <Trash2 className="mr-1" size={14} /> Hapus
            </button>
          </div>
        </div>
      )}

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari pengguna..."
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm sm:text-base"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <select
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition appearance-none text-sm sm:text-base"
              value={filterRole}
              onChange={(e) => {
                setFilterRole(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">Semua Role</option>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="writer">Penulis</option>
              <option value="subscriber">Subscriber</option>
            </select>
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-3 text-gray-400" size={18} />
            <select
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition appearance-none text-sm sm:text-base"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
              <option value="suspended">Ditangguhkan</option>
            </select>
          </div>

          <div className="relative flex items-center gap-2">
            <input
              type="date"
              className="px-3 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm sm:text-base"
              value={format(dateRange.start, "yyyy-MM-dd")}
              onChange={(e) => {
                setDateRange({ ...dateRange, start: new Date(e.target.value) });
                setCurrentPage(1);
              }}
              max={format(dateRange.end, "yyyy-MM-dd")}
            />
            <span className="text-gray-500 text-sm hidden sm:inline">Sampai</span>
            <span className="text-gray-500 text-sm sm:hidden">-</span>
            <input
              type="date"
              className="px-3 py-2 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm sm:text-base"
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
              className="btn-danger p-2"
              title="Reset"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
        {isLoading ? (
          <div className="p-6 text-center flex justify-center items-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
            <span>Memuat data...</span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Tidak ada pengguna yang ditemukan</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 w-10 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input 
                      type="checkbox" 
                      checked={selectedUsers.length === currentItems.length && currentItems.length > 0} 
                      onChange={toggleSelectAll} 
                      className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" 
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Profil</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Bergabung</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <input 
                        type="checkbox" 
                        checked={selectedUsers.includes(user.id)} 
                        onChange={() => toggleUserSelection(user.id)} 
                        className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" 
                      />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
                      <Avatar src={user.avatar} name={user.name} size="sm" />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900 text-sm sm:text-base">{user.name}</div>
                      <div className="text-gray-500 text-xs sm:hidden">{user.email}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-gray-500 hidden md:table-cell">
                      <div className="flex items-center">
                        <Mail className="mr-2 text-gray-400 hidden sm:block" size={16} />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <StatusBadge status={user.status} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-gray-500 hidden lg:table-cell">
                      {format(parseISO(user.createdAt), "dd MMM yyyy", { locale: id })}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDropdownOpen(dropdownOpen === user.id ? null : user.id);
                        }}
                        className="p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Menu aksi"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {dropdownOpen === user.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10" onClick={(e) => e.stopPropagation()}>
                          <div className="py-1">
                            <Link 
                              to={`/admin/users/edit/${user.id}`} 
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" 
                              onClick={() => setDropdownOpen(null)}
                            >
                              <Edit size={16} className="mr-2" /> Edit
                            </Link>
                            <button 
                              onClick={() => setShowDeleteModal(true)}
                              className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                            >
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
        )}
      </div>

      {filteredUsers.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button 
              onClick={() => handlePageChange(currentPage - 1)} 
              disabled={currentPage === 1} 
              className="btn-secondary flex items-center text-sm sm:text-base"
            >
              <ChevronLeft size={16} className="mr-1" /> Sebelumnya
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button 
                  key={page} 
                  onClick={() => handlePageChange(page)} 
                  className={`px-3 py-1 rounded text-sm sm:text-base ${
                    currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button 
              onClick={() => handlePageChange(currentPage + 1)} 
              disabled={currentPage === totalPages} 
              className="btn-secondary flex items-center text-sm sm:text-base"
            >
              Selanjutnya <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          if (selectedUsers.length > 0) {
            // Bulk delete
            setUsers(prev => prev.filter(user => !selectedUsers.includes(user.id)));
            setSelectedUsers([]);
          } else if (dropdownOpen) {
            // Single delete
            handleDelete(dropdownOpen);
          }
        }}
        title={selectedUsers.length > 0 ? "Hapus Pengguna Terpilih" : "Hapus Pengguna"}
        message={
          selectedUsers.length > 0 
            ? `Yakin ingin menghapus ${selectedUsers.length} pengguna terpilih? Tindakan ini tidak dapat dibatalkan.`
            : "Yakin ingin menghapus pengguna ini? Tindakan ini tidak dapat dibatalkan."
        }
        confirmText={isDeleting ? "Menghapus..." : "Hapus"}
        confirmColor="red"
      />
    </div>
  );
};

export default Users;