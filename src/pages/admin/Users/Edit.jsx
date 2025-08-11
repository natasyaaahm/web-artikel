import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft, Trash2, Eye, EyeOff, Upload, X } from "lucide-react";
import { Helmet } from "react-helmet";
import InputField from "../../../components/InputField";
import Select from "react-select";
import ConfirmModal from "../../../components/Modal";
import { format } from "date-fns";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    status: "active",
    avatar: null,
    bio: "",
    phone: "",
    address: "",
    createdAt: new Date(),
    lastLogin: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [errors, setErrors] = useState({});

  // Role options
  const roleOptions = [
    { value: "superadmin", label: "Super Admin" },
    { value: "admin", label: "Administrator" },
    { value: "editor", label: "Editor" },
    { value: "author", label: "Author" },
    { value: "user", label: "Regular User" },
  ];

  // Status options
  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "suspended", label: "Suspended" },
  ];

  useEffect(() => {
    // Simulate API fetch
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        
        // Mock user data
        const mockUser = {
          id,
          name: "John Doe",
          email: "john.doe@example.com",
          password: "", // Password typically not returned in GET requests
          role: "admin",
          status: "active",
          avatar: {
            url: "https://randomuser.me/api/portraits/men/32.jpg",
            alt: "John Doe"
          },
          bio: "Senior web developer with 5 years experience",
          phone: "+6281234567890",
          address: "123 Main St, Jakarta, Indonesia",
          createdAt: "2023-01-15T08:30:00Z",
          lastLogin: "2023-06-20T14:45:00Z",
        };

        setTimeout(() => {
          setUser(mockUser);
          setIsLoading(false);
        }, 800);
      } catch (error) {
        console.error("Failed to load user", error);
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
    setHasChanges(true);
    
    // Clear error when field changes
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleRoleChange = (selectedOption) => {
    setUser(prev => ({
      ...prev,
      role: selectedOption.value
    }));
    setHasChanges(true);
  };

  const handleStatusChange = (selectedOption) => {
    setUser(prev => ({
      ...prev,
      status: selectedOption.value
    }));
    setHasChanges(true);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type and size
      if (!file.type.match("image.*")) {
        setErrors(prev => ({
          ...prev,
          avatar: "Only image files are allowed"
        }));
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          avatar: "File size must be less than 2MB"
        }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setUser(prev => ({
          ...prev,
          avatar: {
            file,
            preview: reader.result
          }
        }));
        setHasChanges(true);
        
        // Clear error if any
        if (errors.avatar) {
          setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.avatar;
            return newErrors;
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = () => {
    setUser(prev => ({ ...prev, avatar: null }));
    setHasChanges(true);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!user.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!user.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      newErrors.email = "Invalid email format";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setHasChanges(false);
      navigate("/admin/users");
    } catch (error) {
      console.error("Error saving user:", error);
      setErrors({
        submit: "Failed to save user. Please try again."
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="px-6 py-2">
      <Helmet>
        <title>| Edit User</title>
        <meta name="description" content="Edit existing user" />
      </Helmet>

      <div className="mb-6 gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate("/admin/users")}
              className="mr-4 text-gray-600 hover:text-gray-800"
              type="button"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Edit User</h1>
          </div>
        </div>
        <div className="ml-[36px]">
          <p className="text-gray-600 mt-1">
            Member since: {format(new Date(user.createdAt), 'dd MMMM yyyy')}
            {user.lastLogin && ` | Last login: ${format(new Date(user.lastLogin), 'dd MMMM yyyy HH:mm')}`}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <InputField
                  label="Full Name"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />

                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={user.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />

                <div>
                  <div className="relative">
                    <InputField
                      name="password"
                      label="New Password"
                      type={showPassword ? "text" : "password"}
                      value={user.password}
                      onChange={handleChange}
                      placeholder="Leave blank to keep current password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {user.password && (
                    <p className="mt-1 text-xs text-gray-500">
                      Password must be at least 8 characters
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <Select
                      options={roleOptions}
                      value={roleOptions.find(option => option.value === user.role)}
                      onChange={handleRoleChange}
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <Select
                      options={statusOptions}
                      value={statusOptions.find(option => option.value === user.status)}
                      onChange={handleStatusChange}
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  </div>
                </div>

                <InputField
                  label="Phone Number"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                  error={errors.phone}
                />

                <InputField
                  label="Address"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                  error={errors.address}
                  as="textarea"
                  rows={3}
                />

                <InputField
                  label="Bio"
                  name="bio"
                  value={user.bio}
                  onChange={handleChange}
                  error={errors.bio}
                  as="textarea"
                  rows={3}
                />
              </div>

              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-gray-800 mb-4">Profile Photo</h3>
                  <div className="space-y-4">
                    {user.avatar ? (
                      <div className="relative">
                        <img
                          src={user.avatar.url || user.avatar.preview}
                          alt="Profile preview"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={removeAvatar}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div
                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition"
                        onClick={() => fileInputRef.current.click()}
                      >
                        <Upload className="mx-auto text-gray-400" size={24} />
                        <p className="mt-2 text-sm text-gray-600">
                          Upload profile photo
                        </p>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleAvatarChange}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>
                    )}
                    {errors.avatar && (
                      <p className="text-sm text-red-600">{errors.avatar}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {errors.submit && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <X className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{errors.submit}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => navigate("/admin/users")}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isSaving || !hasChanges}
                  className={`btn-primary flex items-center ${
                    !hasChanges ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <Save size={18} className="mr-2" />
                  {isSaving ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};

export default UserEdit;