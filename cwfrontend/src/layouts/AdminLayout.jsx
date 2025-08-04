import { Outlet } from 'react-router-dom';
import AdminHeader from '../pages/components/admin/AdminHeader';

export default function AdminLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Mobile Header (hidden on desktop) */}
      <div className="md:hidden bg-pastel-green p-4">
        <AdminHeader mobile={true} />
      </div>
      
      {/* Desktop Header (hidden on mobile) */}
      <div className="hidden md:block mb-6">
        <AdminHeader />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 md:p-8 bg-pastel-light">
        {/* Page Content */}
        <div className="bg-pastel-card p-6 rounded-lg shadow-sm min-h-[calc(100vh-180px)]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}