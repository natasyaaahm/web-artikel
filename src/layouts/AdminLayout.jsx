import { useState } from 'react';
import CollapsibleSidebar from '../components/CollapsibleSidebar';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Menu } from 'lucide-react';

const AdminLayout = () => {
  const user = {
    role: "admin"
  };
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-full bg-gray-100">
      <CollapsibleSidebar 
        mobileOpen={mobileSidebarOpen} 
        onMobileToggle={setMobileSidebarOpen} 
      />
      
      <div className="flex-1 overflow-x-hidden">
        <Navbar 
          user={user} 
          onMenuClick={() => setMobileSidebarOpen(true)} 
        />
        <main className="p-4 md:p-6">
          <Outlet/>
        </main>
      </div>
    </div> 
  );
};

export default AdminLayout;