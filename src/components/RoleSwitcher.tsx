import React from 'react';
import { motion } from 'framer-motion';
import { Users, ChefHat, UserCheck, Receipt, Settings } from 'lucide-react';

interface RoleSwitcherProps {
  onRoleSwitch: (user: any) => void;
}

const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ onRoleSwitch }) => {
  const roles = [
    {
      id: 'admin',
      name: 'Admin',
      description: 'Full access to all features',
      icon: Settings,
      color: 'bg-purple-500',
      permissions: ['manage_staff', 'manage_roles', 'view_reports']
    },
    {
      id: 'chef',
      name: 'Chef',
      description: 'Kitchen order management',
      icon: ChefHat,
      color: 'bg-orange-500',
      permissions: ['view_orders', 'update_order_status']
    },
    {
      id: 'waiter',
      name: 'Waiter',
      description: 'Take orders and manage tables',
      icon: UserCheck,
      color: 'bg-blue-500',
      permissions: ['take_orders', 'view_tables']
    },
    {
      id: 'receptionist',
      name: 'Receptionist',
      description: 'Table management and billing',
      icon: Receipt,
      color: 'bg-green-500',
      permissions: ['manage_tables', 'generate_bills']
    }
  ];

  const handleRoleSwitch = (role: any) => {
    const user = {
      id: `demo-${role.id}`,
      name: `Demo ${role.name}`,
      role: role.id,
      permissions: role.permissions,
      phone: '+1234567890',
      email: `${role.id}@demo.com`
    };
    onRoleSwitch(user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Restaurant Staff Management
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose a role to test the different dashboards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <motion.button
                key={role.id}
                onClick={() => handleRoleSwitch(role)}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`w-16 h-16 ${role.color} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {role.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {role.description}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    <strong>Permissions:</strong>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {role.permissions.map((permission, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                      >
                        {permission.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            This is a demo environment. Click any role to see the corresponding dashboard.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200"
          >
            <Users className="w-4 h-4 mr-2" />
            Traditional Login
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RoleSwitcher;
