import React, { createContext, useContext, useState } from 'react';

export interface StaffMember {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: string;
  permissions: string[];
  isActive: boolean;
  createdAt: Date;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
  isCustom: boolean;
}

interface StaffContextType {
  staff: StaffMember[];
  roles: Role[];
  addStaff: (staff: Omit<StaffMember, 'id' | 'createdAt'>) => void;
  updateStaff: (id: string, updates: Partial<StaffMember>) => void;
  removeStaff: (id: string) => void;
  addRole: (role: Omit<Role, 'id'>) => void;
  updateRole: (id: string, updates: Partial<Role>) => void;
  removeRole: (id: string) => void;
}

const StaffContext = createContext<StaffContextType | undefined>(undefined);

export const useStaff = () => {
  const context = useContext(StaffContext);
  if (context === undefined) {
    throw new Error('useStaff must be used within a StaffProvider');
  }
  return context;
};

export const StaffProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [staff, setStaff] = useState<StaffMember[]>([
    {
      id: '1',
      name: 'Admin User',
      phone: '+1234567890',
      email: 'admin@restaurant.com',
      role: 'admin',
      permissions: ['manage_staff', 'manage_roles', 'view_reports'],
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Chef Gordon',
      phone: '+1234567891',
      email: 'chef@restaurant.com',
      role: 'chef',
      permissions: ['view_orders', 'update_order_status'],
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Waiter Sarah',
      phone: '+1234567892',
      email: 'waiter@restaurant.com',
      role: 'waiter',
      permissions: ['take_orders', 'view_tables'],
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '4',
      name: 'Receptionist Mike',
      phone: '+1234567893',
      email: 'reception@restaurant.com',
      role: 'receptionist',
      permissions: ['manage_tables', 'generate_bills'],
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '5',
      name: 'Sous Chef Lisa',
      phone: '+1234567894',
      email: 'souschef@restaurant.com',
      role: 'chef',
      permissions: ['view_orders', 'update_order_status'],
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '6',
      name: 'Waiter John',
      phone: '+1234567895',
      email: 'john@restaurant.com',
      role: 'waiter',
      permissions: ['take_orders', 'view_tables'],
      isActive: true,
      createdAt: new Date()
    }
  ]);

  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: 'Chef',
      permissions: ['view_orders', 'update_order_status'],
      isCustom: false
    },
    {
      id: '2',
      name: 'Waiter',
      permissions: ['take_orders', 'view_tables'],
      isCustom: false
    },
    {
      id: '3',
      name: 'Receptionist',
      permissions: ['manage_tables', 'generate_bills'],
      isCustom: false
    },
    {
      id: '4',
      name: 'Manager',
      permissions: ['manage_staff', 'manage_roles', 'view_reports', 'take_orders', 'generate_bills'],
      isCustom: true
    },
    {
      id: '5',
      name: 'Bartender',
      permissions: ['take_orders', 'view_tables'],
      isCustom: true
    }
  ]);

  const addStaff = (staffData: Omit<StaffMember, 'id' | 'createdAt'>) => {
    const newStaff: StaffMember = {
      ...staffData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const updateStaff = (id: string, updates: Partial<StaffMember>) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const removeStaff = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
  };

  const addRole = (roleData: Omit<Role, 'id'>) => {
    const newRole: Role = {
      ...roleData,
      id: Date.now().toString()
    };
    setRoles(prev => [...prev, newRole]);
  };

  const updateRole = (id: string, updates: Partial<Role>) => {
    setRoles(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const removeRole = (id: string) => {
    setRoles(prev => prev.filter(r => r.id !== id));
  };

  return (
    <StaffContext.Provider value={{
      staff,
      roles,
      addStaff,
      updateStaff,
      removeStaff,
      addRole,
      updateRole,
      removeRole
    }}>
      {children}
    </StaffContext.Provider>
  );
};
