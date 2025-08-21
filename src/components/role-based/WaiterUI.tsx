import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, 
  Plus, 
  Minus, 
  Trash2, 
  Check, 
  Clock,
  User,
  Table,
  Receipt
} from 'lucide-react';

const WaiterUI: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState<string>('');
  const [orders, setOrders] = useState<any[]>([]);
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Mock data
  const tables = [
    { id: '1', number: '1', status: 'occupied', guests: 4 },
    { id: '2', number: '2', status: 'available', guests: 0 },
    { id: '3', number: '3', status: 'occupied', guests: 2 },
    { id: '4', number: '4', status: 'occupied', guests: 6 },
    { id: '5', number: '5', status: 'available', guests: 0 },
    { id: '6', number: '6', status: 'occupied', guests: 3 },
  ];

  const menuItems = [
    { id: '1', name: 'Margherita Pizza', price: 18.99, category: 'Pizza' },
    { id: '2', name: 'Pepperoni Pizza', price: 20.99, category: 'Pizza' },
    { id: '3', name: 'Caesar Salad', price: 12.99, category: 'Salad' },
    { id: '4', name: 'Pasta Carbonara', price: 16.99, category: 'Pasta' },
    { id: '5', name: 'Grilled Salmon', price: 28.99, category: 'Main' },
    { id: '6', name: 'Chicken Alfredo', price: 19.99, category: 'Pasta' },
    { id: '7', name: 'Garlic Bread', price: 5.99, category: 'Appetizer' },
    { id: '8', name: 'Tiramisu', price: 8.99, category: 'Dessert' },
  ];

  const handleTableSelect = (tableId: string) => {
    setSelectedTable(tableId);
    setShowOrderModal(true);
  };

  const handlePlaceOrder = (orderData: any) => {
    const newOrder = {
      id: Date.now().toString(),
      tableId: selectedTable,
      tableNumber: tables.find(t => t.id === selectedTable)?.number,
      items: orderData.items,
      total: orderData.total,
      status: 'pending',
      timestamp: new Date(),
      estimatedTime: '20-25 min'
    };
    
    setOrders(prev => [...prev, newOrder]);
    setShowOrderModal(false);
    setSelectedTable('');
  };

  const getTableStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'occupied':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Waiter Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Take orders and manage table assignments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tables Section */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Table className="w-5 h-5 mr-2" />
            Table Status
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {tables.map((table) => (
              <motion.button
                key={table.id}
                onClick={() => handleTableSelect(table.id)}
                disabled={table.status === 'available'}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  table.status === 'available'
                    ? 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 cursor-not-allowed opacity-50'
                    : 'border-primary-200 hover:border-primary-400 bg-white dark:bg-gray-800 hover:shadow-md cursor-pointer'
                }`}
                whileHover={table.status === 'occupied' ? { scale: 1.02 } : {}}
                whileTap={table.status === 'occupied' ? { scale: 0.98 } : {}}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {table.number}
                  </div>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTableStatusColor(table.status)}`}>
                    {table.status === 'available' ? 'Available' : `${table.guests} Guests`}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Active Orders Section */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Active Orders
          </h3>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Utensils className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No active orders</p>
              </div>
            ) : (
              orders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-gray-200 dark:border-gray-600 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Table {order.tableNumber}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {order.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {order.status === 'pending' ? 'Pending' : 'Completed'}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    {order.items.map((item: any, index: number) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-700 dark:text-gray-300">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="text-gray-900 dark:text-white font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-600">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Est. Time: {order.estimatedTime}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Total: ${order.total.toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Order Modal */}
      <AnimatePresence>
        {showOrderModal && (
          <OrderModal
            onClose={() => setShowOrderModal(false)}
            onSubmit={handlePlaceOrder}
            tableNumber={tables.find(t => t.id === selectedTable)?.number || ''}
            menuItems={menuItems}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Order Modal Component
interface OrderModalProps {
  onClose: () => void;
  onSubmit: (order: any) => void;
  tableNumber: string;
  menuItems: any[];
}

const OrderModal: React.FC<OrderModalProps> = ({ onClose, onSubmit, tableNumber, menuItems }) => {
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addItem = (item: any) => {
    const existingItem = selectedItems.find(i => i.id === item.id);
    if (existingItem) {
      setSelectedItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setSelectedItems(prev => [...prev, { ...item, quantity: 1 }]);
    }
  };

  const removeItem = (itemId: string) => {
    setSelectedItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
    } else {
      setSelectedItems(prev => prev.map(i => 
        i.id === itemId ? { ...i, quantity } : i
      ));
    }
  };

  const total = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = () => {
    if (selectedItems.length > 0) {
      onSubmit({ items: selectedItems, total });
    }
  };

  const filteredMenuItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
      >
        <div className="flex h-full">
          {/* Menu Section */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Take Order - Table {tableNumber}
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field"
              />
            </div>

            <div className="space-y-4">
              {filteredMenuItems.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-primary-300 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.category}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      ${item.price}
                    </span>
                    <button
                      onClick={() => addItem(item)}
                      className="p-2 bg-primary-100 hover:bg-primary-200 dark:bg-primary-900 dark:hover:bg-primary-800 text-primary-600 dark:text-primary-400 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Order Summary Section */}
          <div className="w-80 border-l border-gray-200 dark:border-gray-600 p-6 flex flex-col">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Order Summary
            </h4>

            <div className="flex-1 overflow-y-auto space-y-3">
              {selectedItems.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No items selected
                </p>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 dark:text-white text-sm">
                        {item.name}
                      </h5>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        ${item.price} each
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800 text-red-600 dark:text-red-400 rounded transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 bg-green-100 hover:bg-green-200 dark:bg-green-900 dark:hover:bg-green-800 text-green-600 dark:text-green-400 rounded transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-600 pt-4 mt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total
                </span>
                <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                  ${total.toFixed(2)}
                </span>
              </div>
              
              <button
                onClick={handleSubmit}
                disabled={selectedItems.length === 0}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WaiterUI;
