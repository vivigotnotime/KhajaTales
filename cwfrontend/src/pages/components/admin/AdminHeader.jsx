import { useAuth } from '../../../contexts/AuthContext';

const AdminHeader = ({ mobile = false }) => {
  const { user } = useAuth();
  
  return (
    <div className={`flex ${mobile ? 'justify-between' : 'justify-end'} items-center`}>
      {mobile && (
        <h1 className="text-xl font-bold text-white">Admin Panel</h1>
      )}
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-medium text-pastel-dark">{user?.name}</p>
          <p className="text-sm text-pastel-dark/70">{user?.role}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-pastel-green flex items-center justify-center text-white">
          {user?.name?.charAt(0) || 'A'}
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;