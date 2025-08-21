import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Plus,
  ChefHat,
  UserCheck,
  Receipt,
  BarChart3
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useStaff } from '../contexts/StaffContext';
import StaffManagement from './StaffManagement';
import RoleManagement from './RoleManagement';
import WaiterUI from './role-based/WaiterUI';
import ChefUI from './role-based/ChefUI';
import ReceptionistUI from './role-based/ReceptionistUI';

interface DashboardProps {
  currentUser: any;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser, onLogout }) => {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

  const canManageStaff = currentUser.permissions.includes('manage_staff');
  const canManageRoles = currentUser.permissions.includes('manage_roles');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    ...(canManageStaff ? [{ id: 'staff', label: 'Staff Management', icon: Users }] : []),
    ...(canManageRoles ? [{ id: 'roles', label: 'Role Management', icon: Settings }] : []),
    ...(currentUser.permissions.includes('take_orders') ? [{ id: 'waiter', label: 'Take Orders', icon: UserCheck }] : []),
    ...(currentUser.permissions.includes('view_orders') ? [{ id: 'chef', label: 'Kitchen Orders', icon: ChefHat }] : []),
    ...(currentUser.permissions.includes('generate_bills') ? [{ id: 'receptionist', label: 'Billing', icon: Receipt }] : []),
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'staff':
        return <StaffManagement />;
      case 'roles':
        return <RoleManagement />;
      case 'waiter':
        return <WaiterUI />;
      case 'chef':
        return <ChefUI />;
      case 'receptionist':
        return <ReceptionistUI />;
      default:
        return <OverviewTab currentUser={currentUser} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                Restaurant Staff Management
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {currentUser.role}
                  </p>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800 text-red-600 dark:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-400 transition-colors"
                  title="Switch Role"
                >
                  <Users className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

// Overview Tab Component
const OverviewTab: React.FC<{ currentUser: any; setActiveTab: (tab: string) => void }> = ({ currentUser, setActiveTab }) => {
  const { staff } = useStaff();
  
  const stats = [
    { label: 'Total Staff', value: staff.length, color: 'bg-blue-500' },
    { label: 'Active Staff', value: staff.filter((s: any) => s.isActive).length, color: 'bg-green-500' },
    { label: 'Roles', value: staff.reduce((acc: Set<string>, s: any) => acc.add(s.role), new Set<string>()).size, color: 'bg-purple-500' },
    { label: 'Your Role', value: currentUser.role, color: 'bg-orange-500' },
  ];

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back, {currentUser.name}!
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Here's an overview of your restaurant staff management system.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card"
          >
            <div className="flex items-center">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-lg">
                  {typeof stat.value === 'number' ? stat.value : stat.value.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentUser.permissions.includes('manage_staff') && (
            <button
              onClick={() => setActiveTab('staff')}
              className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            >
              <Plus className="w-6 h-6 text-gray-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300">Add Staff Member</span>
            </button>
          )}
          
          {currentUser.permissions.includes('take_orders') && (
            <button
              onClick={() => setActiveTab('waiter')}
              className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            >
              <UserCheck className="w-6 h-6 text-gray-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300">Take Orders</span>
            </button>
          )}
          
          {currentUser.permissions.includes('generate_bills') && (
            <button
              onClick={() => setActiveTab('receptionist')}
              className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            >
              <Receipt className="w-6 h-6 text-gray-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300">Generate Bills</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
