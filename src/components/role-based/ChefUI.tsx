import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  Timer,
  Utensils,
  Flame,
  Check
} from 'lucide-react';

const ChefUI: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([
    {
      id: '1',
      tableNumber: '1',
      items: [
        { name: 'Margherita Pizza', quantity: 2, specialInstructions: 'Extra cheese' },
        { name: 'Caesar Salad', quantity: 1 }
      ],
      status: 'pending',
      timestamp: new Date(Date.now() - 15 * 60000), // 15 minutes ago
      estimatedTime: '20-25 min',
      priority: 'high'
    },
    {
      id: '2',
      tableNumber: '3',
      items: [
        { name: 'Pasta Carbonara', quantity: 1 },
        { name: 'Garlic Bread', quantity: 2 }
      ],
      status: 'preparing',
      timestamp: new Date(Date.now() - 8 * 60000), // 8 minutes ago
      estimatedTime: '15-20 min',
      priority: 'medium'
    },
    {
      id: '3',
      tableNumber: '4',
      items: [
        { name: 'Grilled Salmon', quantity: 3, specialInstructions: 'Medium rare' },
        { name: 'Caesar Salad', quantity: 2 }
      ],
      status: 'ready',
      timestamp: new Date(Date.now() - 25 * 60000), // 25 minutes ago
      estimatedTime: '20-25 min',
      priority: 'low'
    }
  ]);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'preparing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'ready':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getTimeElapsed = (timestamp: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - timestamp.getTime()) / 60000);
    if (diff < 1) return 'Just now';
    if (diff === 1) return '1 min ago';
    return `${diff} mins ago`;
  };

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const preparingOrders = orders.filter(order => order.status === 'preparing');
  const readyOrders = orders.filter(order => order.status === 'ready');

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <ChefHat className="w-8 h-8 mr-3 text-primary-600 dark:text-primary-400" />
          Kitchen Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor and manage order preparation
        </p>
      </div>

      {/* Order Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-800 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                Pending Orders
              </p>
              <p className="text-2xl font-bold text-yellow-800 dark:text-yellow-200">
                {pendingOrders.length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-lg flex items-center justify-center">
              <Flame className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                In Progress
              </p>
              <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                {preparingOrders.length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-green-600 dark:text-green-400">
                Ready to Serve
              </p>
              <p className="text-2xl font-bold text-green-800 dark:text-green-200">
                {readyOrders.length}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Orders by Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Orders */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-yellow-600" />
            Pending ({pendingOrders.length})
          </h3>
          <div className="space-y-4">
            {pendingOrders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Utensils className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No pending orders</p>
              </div>
            ) : (
              pendingOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStatusUpdate={updateOrderStatus}
                  getStatusColor={getStatusColor}
                  getPriorityColor={getPriorityColor}
                  getTimeElapsed={getTimeElapsed}
                />
              ))
            )}
          </div>
        </div>

        {/* Preparing Orders */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Flame className="w-5 h-5 mr-2 text-blue-600" />
            Preparing ({preparingOrders.length})
          </h3>
          <div className="space-y-4">
            {preparingOrders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Timer className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No orders in progress</p>
              </div>
            ) : (
              preparingOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStatusUpdate={updateOrderStatus}
                  getStatusColor={getStatusColor}
                  getPriorityColor={getPriorityColor}
                  getTimeElapsed={getTimeElapsed}
                />
              ))
            )}
          </div>
        </div>

        {/* Ready Orders */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
            Ready ({readyOrders.length})
          </h3>
          <div className="space-y-4">
            {readyOrders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Check className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No orders ready</p>
              </div>
            ) : (
              readyOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStatusUpdate={updateOrderStatus}
                  getStatusColor={getStatusColor}
                  getPriorityColor={getPriorityColor}
                  getTimeElapsed={getTimeElapsed}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Order Card Component
interface OrderCardProps {
  order: any;
  onStatusUpdate: (orderId: string, status: string) => void;
  getStatusColor: (status: string) => string;
  getPriorityColor: (priority: string) => string;
  getTimeElapsed: (timestamp: Date) => string;
}

const OrderCard: React.FC<OrderCardProps> = ({ 
  order, 
  onStatusUpdate, 
  getStatusColor, 
  getPriorityColor, 
  getTimeElapsed 
}) => {
  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'pending':
        return 'preparing';
      case 'preparing':
        return 'ready';
      default:
        return currentStatus;
    }
  };

  const getStatusButtonText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Start Preparing';
      case 'preparing':
        return 'Mark Ready';
      default:
        return 'Completed';
    }
  };

  const getStatusButtonColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'btn-primary';
      case 'preparing':
        return 'bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200';
      default:
        return 'bg-gray-400 text-white font-medium py-2 px-4 rounded-lg cursor-not-allowed';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      {/* Order Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">
            Table {order.tableNumber}
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {getTimeElapsed(order.timestamp)}
          </p>
        </div>
        <div className="flex flex-col items-end space-y-1">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(order.priority)}`}>
            {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)} Priority
          </span>
        </div>
      </div>

      {/* Order Items */}
      <div className="space-y-2 mb-4">
        {order.items.map((item: any, index: number) => (
          <div key={index} className="flex justify-between items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {item.quantity}x {item.name}
              </span>
              {item.specialInstructions && (
                <p className="text-xs text-orange-600 dark:text-orange-400 italic">
                  {item.specialInstructions}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Order Footer */}
      <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-600">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Est: {order.estimatedTime}
        </span>
        <button
          onClick={() => onStatusUpdate(order.id, getNextStatus(order.status))}
          disabled={order.status === 'ready'}
          className={getStatusButtonColor(order.status)}
        >
          {getStatusButtonText(order.status)}
        </button>
      </div>
    </motion.div>
  );
};

export default ChefUI;
