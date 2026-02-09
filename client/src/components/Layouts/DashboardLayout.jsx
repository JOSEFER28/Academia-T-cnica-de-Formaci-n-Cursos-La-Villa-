// src/layouts/DashboardLayout.jsx
import { Outlet } from "react-router-dom";
import useAuthStore from '../../store/useAuthStore';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

// Componente Divider personalizado
  const Divider = () => (
    <hr className="border-t border-white/10 my-2" />
  );

const DashboardLayout = ({ menuItems }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { logout } = useAuthStore();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div className="h-full flex flex-col bg-indigo-800 text-white">
      {/* Header del drawer */}
      <div className="p-4 flex items-center justify-center bg-indigo-900">
        <h2 className="text-xl font-bold">Panel de Control</h2>
      </div>
      
      <Divider />
      
      {/* Menú principal */}
      <nav className="flex-1 overflow-y-auto">
        <ul className="space-y-1 p-2">
          {menuItems.map((item) => (
            <li key={item.text}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  location.pathname === item.path 
                    ? 'bg-indigo-600 text-white' 
                    : 'hover:bg-indigo-700/50 text-white/90'
                }`}
              >
                <span className="mr-3 [&>svg]:h-5 [&>svg]:w-5">
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <Divider />
      
      {/* Footer del drawer */}
      <div className="p-2">
        <button
          onClick={logout}
          className="w-full flex items-center p-3 rounded-lg text-white/90 hover:bg-indigo-700/50 transition-colors"
        >
          <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );

  

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden" 
          onClick={handleDrawerToggle}
        />
      )}
      
      {/* Mobile sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 transform ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto`}>
        {drawer}
      </aside>
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navbar */}
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <button
                  className="lg:hidden text-gray-500 hover:text-gray-600"
                  onClick={handleDrawerToggle}
                >
                  {mobileOpen ? (
                    <XMarkIcon className="h-6 w-6" />
                  ) : (
                    <Bars3Icon className="h-6 w-6" />
                  )}
                </button>
              </div>
              
              {/* Aquí puedes agregar elementos adicionales al header si es necesario */}
              <div></div>
            </div>
          </div>
        </header>
        
        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

