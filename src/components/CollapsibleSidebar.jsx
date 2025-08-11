import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { 
  House, 
  User, 
  Newspaper, 
  Settings, 
  Minus, 
  CircleUserRound,
  ChevronRight,
  LogOut,
  X
} from "lucide-react";

const CollapsibleSidebar = ({ mobileOpen, onMobileToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileOpen && !event.target.closest('.sidebar-container')) {
        onMobileToggle(false);
      }
    };
    
    if (mobileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileOpen, onMobileToggle]);

  // Handle hover behavior for desktop
  useEffect(() => {
    let hoverTimer;
    if (!mobileOpen) { // Only apply hover effects when not in mobile mode
      if (isHovered) {
        setIsCollapsed(false);
      } else {
        hoverTimer = setTimeout(() => {
          if (!showDropdown) { // Only collapse if dropdown is not open
            setIsCollapsed(true);
          }
        }, 300);
      }
    }
    return () => clearTimeout(hoverTimer);
  }, [isHovered, mobileOpen, showDropdown]);

  // Auto-collapse when switching to mobile view
  useEffect(() => {
    if (mobileOpen) {
      setIsCollapsed(false);
    } else {
      setIsCollapsed(true);
      setShowDropdown(false);
    }
  }, [mobileOpen]);

  const navItems = [
    { to: "/admin/articles", icon: <Newspaper size={20} />, text: "Manajemen Artikel" },
    { to: "/admin/users", icon: <User size={20} />, text: "Manajemen User" },
    {
      to: "#", 
      icon: <Settings size={20} />, 
      text: "Pengaturan",
      isDropdown: true,
      items: [
        { text: "Profile", action: () => console.log("Profile clicked"), icon: <CircleUserRound size={16} /> },
        { text: "Logout", action: () => console.log("Logout clicked"), icon: <LogOut size={16} /> }
      ]
    },
  ];

  const handleLogout = () => {
    console.log("User logged out");
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-blue-800 text-white z-50 sidebar-container
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-16" : "w-64 shadow-xl"}
          ${mobileOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"}`}
        onMouseEnter={() => !mobileOpen && setIsHovered(true)}
        onMouseLeave={() => !mobileOpen && setIsHovered(false)}
      >
        {/* Mobile close button */}
        {mobileOpen && (
          <button 
            className="md:hidden absolute top-4 right-4 p-1 rounded-full hover:bg-blue-700"
            onClick={() => onMobileToggle(false)}
          >
            <X size={24} />
          </button>
        )}

        <div className="p-4 h-full flex flex-col">
          <div className="mb-8 flex justify-center">
            {isCollapsed && !mobileOpen ? (
              <div className="text-2xl font-bold">CU</div>
            ) : (
              <div>
                <h1 className="text-2xl font-bold">Cahaya Utama</h1>
                <p className="text-sm text-blue-200">Admin Panel</p>
              </div>
            )}
          </div>

          <nav className="flex-1">
            <ul>
              <li>
                <NavLink 
                  to="/admin/dashboard" 
                  className={({ isActive }) => 
                    `flex items-center px-2 py-3 rounded-lg transition-colors ${
                      isActive ? "bg-blue-700" : "hover:bg-blue-700"
                    } ${(isCollapsed && !mobileOpen) ? "justify-center" : ""}`
                  }
                  onClick={() => mobileOpen && onMobileToggle(false)}
                >
                  <House size={20} />
                  {(!isCollapsed || mobileOpen) && <span className="ml-3">Beranda</span>}
                </NavLink>
              </li>
            </ul>
            
            {(!isCollapsed || mobileOpen) ? (
              <p className="my-3 text-sm text-blue-200">Pages</p>
            ) : (
              <span className="flex justify-center text-lg my-3">
                <Minus />
              </span>
            )}
            
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.text} className="relative">
                  {item.isDropdown ? (
                    <>
                      <button
                        className={`flex items-center justify-between w-full px-2 py-3 rounded-lg transition-colors hover:bg-blue-700 ${
                          (isCollapsed && !mobileOpen) ? "justify-center" : ""
                        }`}
                        onClick={() => {
                          setShowDropdown(!showDropdown);
                          if (mobileOpen && !showDropdown) {
                            setIsCollapsed(false);
                          }
                        }}
                      >
                        <div className="flex items-center">
                          <span className="text-lg">{item.icon}</span>
                          {(!isCollapsed || mobileOpen) && <span className="ml-3">{item.text}</span>}
                        </div>
                        {(!isCollapsed || mobileOpen) && (
                          <ChevronRight 
                            size={16} 
                            className={`transition-transform ${
                              showDropdown ? "rotate-90" : ""
                            }`}
                          />
                        )}
                      </button>
                      
                      {/* Dropdown Menu */}
                      {showDropdown && (!isCollapsed || mobileOpen) && (
                        <div className="ml-2 mt-1 pl-6 border-l-2 border-blue-600">
                          <ul className="space-y-1 py-1">
                            {item.items.map((dropdownItem) => (
                              <li key={dropdownItem.text}>
                                <button
                                  className="flex items-center w-full px-3 py-2 text-sm rounded hover:bg-blue-600 transition-colors"
                                  onClick={() => {
                                    dropdownItem.action();
                                    mobileOpen && onMobileToggle(false);
                                  }}
                                >
                                  {dropdownItem.icon && (
                                    <span className="mr-2">{dropdownItem.icon}</span>
                                  )}
                                  {dropdownItem.text}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center px-2 py-3 rounded-lg transition-colors ${
                          isActive ? "bg-blue-700" : "hover:bg-blue-700"
                        } ${(isCollapsed && !mobileOpen) ? "justify-center" : ""}`
                      }
                      onClick={() => mobileOpen && onMobileToggle(false)}
                    >
                      <span className="text-lg">{item.icon}</span>
                      {(!isCollapsed || mobileOpen) && <span className="ml-3">{item.text}</span>}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-4 border-t border-blue-700">
            {(isCollapsed && !mobileOpen) ? (
              <div className="flex justify-center">
                <CircleUserRound size={20} />
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Admin</p>
                  <p className="text-xs text-blue-300">admin@acme.com</p>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="p-1 rounded-full hover:bg-blue-700 transition-colors" 
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-tranparant z-40 md:hidden"
          onClick={() => onMobileToggle(false)}
        />
      )}

      {/* Content spacer */}
      <div className={`transition-all duration-300 ease-in-out 
        ${mobileOpen ? "ml-0" : isCollapsed ? "ml-0 md:ml-16" : "ml-0 md:ml-64"}`} />
    </>
  );
};

export default CollapsibleSidebar;