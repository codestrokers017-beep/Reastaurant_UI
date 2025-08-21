import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Shield, Check, X } from 'lucide-react';
import { useStaff, Role } from '../contexts/StaffContext';

const RoleManagement: React.FC = () => {
  const { roles, addRole, updateRole, removeRole } = useStaff();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const availablePermissions = [
    'manage_staff',
    'manage_roles',
    'take_orders',
    'view_orders',
    'update_order_status',
    'manage_tables',
    'generate_bills',
    'view_reports'
  ];

  const handleAddRole = (roleData: Omit<Role, 'id'>) => {
    addRole(roleData);
    setShowAddModal(false);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setShowAddModal(true);
  };

  const handleUpdateRole = (roleData: Omit<Role, 'id'>) => {
    if (editingRole) {
      updateRole(editingRole.id, roleData);
      setEditingRole(null);
      setShowAddModal(false);
    }
  };

  const handleDeleteRole = (id: string) => {
    if (window.confirm('Are you sure you want to delete this role? This will affect all staff members with this role.')) {
      removeRole(id);
    }
  };

  const getPermissionLabel = (permission: string) => {
    const labels: { [key: string]: string } = {
      'manage_staff': 'Manage Staff',
      'manage_roles': 'Manage Roles',
      'take_orders': 'Take Orders',
      'view_orders': 'View Orders',
      'update_order_status': 'Update Order Status',
      'manage_tables': 'Manage Tables',
      'generate_bills': 'Generate Bills',
      'view_reports': 'View Reports'
    };
    return labels[permission] || permission;
  };

  return (
    <div className="px-4 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Role Management
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage roles and their permissions for your restaurant staff
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Role</span>
        </button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {role.name}
                  </h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    role.isCustom
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {role.isCustom ? 'Custom' : 'System'}
                  </span>
                </div>
              </div>
              
              {role.isCustom && (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditRole(role)}
                    className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteRole(role.id)}
                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Permissions
              </h4>
              <div className="flex flex-wrap gap-2">
                {role.permissions.map((permission) => (
                  <span
                    key={permission}
                    className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  >
                    <Check className="w-3 h-3 mr-1" />
                    {getPermissionLabel(permission)}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Role Modal */}
      <AnimatePresence>
        {showAddModal && (
          <RoleModal
            onClose={() => {
              setShowAddModal(false);
              setEditingRole(null);
            }}
            onSubmit={editingRole ? handleUpdateRole : handleAddRole}
            role={editingRole}
            availablePermissions={availablePermissions}
            getPermissionLabel={getPermissionLabel}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Role Modal Component
interface RoleModalProps {
  onClose: () => void;
  onSubmit: (role: Omit<Role, 'id'>) => void;
  role?: Role | null;
  availablePermissions: string[];
  getPermissionLabel: (permission: string) => string;
}

const RoleModal: React.FC<RoleModalProps> = ({ onClose, onSubmit, role, availablePermissions, getPermissionLabel }) => {
  const [formData, setFormData] = useState({
    name: role?.name || '',
    permissions: role?.permissions || [],
    isCustom: role?.isCustom ?? true
  });

  const handlePermissionToggle = (permission: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.permissions.length > 0) {
      onSubmit(formData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {role ? 'Edit Role' : 'Create New Role'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="e.g., Senior Waiter, Sous Chef"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Permissions
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {availablePermissions.map((permission) => (
                  <label
                    key={permission}
                    className="flex items-center space-x-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.permissions.includes(permission)}
                      onChange={() => handlePermissionToggle(permission)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {getPermissionLabel(permission)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isCustom"
                checked={formData.isCustom}
                onChange={(e) => setFormData({ ...formData, isCustom: e.target.checked })}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="isCustom" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                Custom Role (can be edited/deleted)
              </label>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!formData.name.trim() || formData.permissions.length === 0}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {role ? 'Update' : 'Create'} Role
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RoleManagement;
