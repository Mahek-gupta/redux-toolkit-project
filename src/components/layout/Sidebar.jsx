import { LayoutDashboard, Package, ShoppingCart, BarChart3, Settings, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../features/auth/authSlice';

const Sidebar = () => {
  const { role } = useSelector(state => state.auth);
  const location = useLocation();
  const dispatch = useDispatch();

  const menuItems = role === 'admin' 
    ? [
        { name: 'Admin Home', icon: <LayoutDashboard size={20}/>, path: '/admin' },
        { name: 'Manage Vendors', icon: <Package size={20}/>, path: '/admin/vendors' },
        { name: 'Site Analytics', icon: <BarChart3 size={20}/>, path: '/admin/analytics' },
      ]
    : [
        { name: 'Vendor Dashboard', icon: <LayoutDashboard size={20}/>, path: '/vendor' },
        { name: 'My Products', icon: <Package size={20}/>, path: '/vendor/products' },
        { name: 'Orders', icon: <ShoppingCart size={20}/>, path: '/vendor/orders' },
        { name: 'Sales Reports', icon: <BarChart3 size={20}/>, path: '/vendor/analytics' },
      ];

  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col p-4 shadow-xl">
      <h2 className="text-2xl font-bold mb-8 text-blue-400">OmniCommerce</h2>
      
      <nav className="flex-1">
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-lg mb-2 transition-all ${
              location.pathname === item.path ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'
            }`}
          >
            {item.icon} <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-slate-700 pt-4">
        <button 
          onClick={() => dispatch(logout())}
          className="flex items-center gap-3 p-3 w-full text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
        >
          <LogOut size={20}/> <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;