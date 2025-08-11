import { ChevronRight, Home, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ user, onMenuClick }) => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left side - Menu button and logo/title */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-1 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={onMenuClick}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Right side - Desktop breadcrumb and panel title */}
          <div className="hidden md:flex items-center justify-start">
            {/* Desktop breadcrumb */}
            <div className="flex items-center text-sm text-gray-600">
              <Link to="/admin/dashboard" className="text-blue-600 hover:text-blue-800">
                <Home size={16}/>
              </Link>
              {pathnames.slice(1).map((path, index) => {
                const routeTo = `/${pathnames.slice(0, index + 2).join("/")}`;
                const isLast = index === pathnames.length - 2;
                const pathName = path.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

                return (
                  <div key={path} className="flex items-center">
                    <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
                    {isLast ? (
                      <span className="text-gray-500">{pathName}</span>
                    ) : (
                      <Link to={routeTo} className="text-blue-600 hover:text-blue-800">
                        {pathName}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop panel title */}
            <h1 className="ml-6 text-xl font-bold text-gray-800 border-l pl-6 border-gray-200">
              {user.role === "admin" ? "Admin Panel" : "User Dashboard"}
            </h1>
          </div>

          {/* Mobile current page - only shown on mobile */}
          <div className="md:hidden text-lg font-semibold text-gray-800">
            {pathnames[pathnames.length - 1] 
              ? pathnames[pathnames.length - 1].replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
              : "Dashboard"}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;