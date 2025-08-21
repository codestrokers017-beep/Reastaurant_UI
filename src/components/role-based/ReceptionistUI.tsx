import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, 
  Table, 
  Users, 
  Clock, 
  CheckCircle,
  Plus,
  DollarSign,
  Printer,
  Download,
  Phone,
  Mail
} from 'lucide-react';

const ReceptionistUI: React.FC = () => {
  const [tables, setTables] = useState<any[]>([
    { id: '1', number: '1', status: 'occupied', guests: 4, startTime: new Date(Date.now() - 45 * 60000), orders: [] },
    { id: '2', number: '2', status: 'available', guests: 0, startTime: null, orders: [] },
    { id: '3', number: '3', status: 'occupied', guests: 2, startTime: new Date(Date.now() - 30 * 60000), orders: [] },
    { id: '4', number: '4', status: 'occupied', guests: 6, startTime: new Date(Date.now() - 60 * 60000), orders: [] },
    { id: '5', number: '5', status: 'available', guests: 0, startTime: null, orders: [] },
    { id: '6', number: '6', status: 'occupied', guests: 3, startTime: new Date(Date.now() - 20 * 60000), orders: [] },
  ]);

  const [showTableModal, setShowTableModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [selectedTable, setSelectedTable] = useState<any>(null);

  const handleTableAssignment = (tableData: any) => {
    setTables(prev => prev.map(table => 
      table.id === tableData.id ? { ...table, ...tableData } : table
    ));
    setShowTableModal(false);
  };

  const handleGenerateBill = (table: any) => {
    setSelectedTable(table);
    setShowBillingModal(true);
  };

  const handleTableClear = (tableId: string) => {
    setTables(prev => prev.map(table => 
      table.id === tableId 
        ? { ...table, status: 'available', guests: 0, startTime: null, orders: [] }
        : table
    ));
  };

  const getTableStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'occupied':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getTimeElapsed = (startTime: Date | null) => {
    if (!startTime) return 'N/A';
    const now = new Date();
    const diff = Math.floor((now.getTime() - startTime.getTime()) / 60000);
    if (diff < 1) return 'Just started';
    if (diff === 1) return '1 min';
    return `${diff} mins`;
  };

  const occupiedTables = tables.filter(table => table.status === 'occupied');
  const availableTables = tables.filter(table => table.status === 'available');

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Receipt className="w-8 h-8 mr-3 text-primary-600 dark:text-primary-400" />
          Reception Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage table assignments and generate bills
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-lg flex items-center justify-center">
              <Table className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Total Tables
              </p>
              <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                {tables.length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-800 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                Occupied Tables
              </p>
              <p className="text-2xl font-bold text-red-800 dark:text-red-200">
                {occupiedTables.length}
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
                Available Tables
              </p>
              <p className="text-2xl font-bold text-green-800 dark:text-green-200">
                {availableTables.length}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Table Management */}
      <div className="card mb-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <Table className="w-5 h-5 mr-2" />
            Table Status
          </h3>
          <button
            onClick={() => setShowTableModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Assign Table</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((table) => (
            <motion.div
              key={table.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                table.status === 'available'
                  ? 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                  : 'border-primary-200 bg-white dark:bg-gray-800 hover:shadow-md'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="text-center flex-1">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {table.number}
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTableStatusColor(table.status)}`}>
                    {table.status === 'available' ? 'Available' : `${table.guests} Guests`}
                  </span>
                </div>
              </div>

              {table.status === 'occupied' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Started:</span>
                    <span className="text-gray-900 dark:text-white">
                      {getTimeElapsed(table.startTime)}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleGenerateBill(table)}
                      className="btn-primary flex-1 text-xs py-1"
                    >
                      Generate Bill
                    </button>
                    <button
                      onClick={() => handleTableClear(table.id)}
                      className="btn-secondary flex-1 text-xs py-1"
                    >
                      Clear Table
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Table Assignment Modal */}
      <AnimatePresence>
        {showTableModal && (
          <TableAssignmentModal
            onClose={() => setShowTableModal(false)}
            onSubmit={handleTableAssignment}
            tables={tables.filter(t => t.status === 'available')}
          />
        )}
      </AnimatePresence>

      {/* Billing Modal */}
      <AnimatePresence>
        {showBillingModal && selectedTable && (
          <BillingModal
            table={selectedTable}
            onClose={() => {
              setShowBillingModal(false);
              setSelectedTable(null);
            }}
            onBillGenerated={() => {
              setShowBillingModal(false);
              setSelectedTable(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Table Assignment Modal Component
interface TableAssignmentModalProps {
  onClose: () => void;
  onSubmit: (tableData: any) => void;
  tables: any[];
}

const TableAssignmentModal: React.FC<TableAssignmentModalProps> = ({ onClose, onSubmit, tables }) => {
  const [formData, setFormData] = useState({
    tableId: '',
    guests: '',
    customerName: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.tableId && formData.guests) {
      const selectedTable = tables.find(t => t.id === formData.tableId);
      onSubmit({
        id: formData.tableId,
        status: 'occupied',
        guests: parseInt(formData.guests),
        startTime: new Date(),
        customerName: formData.customerName,
        phone: formData.phone,
        email: formData.email
      });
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
        className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Assign Table
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Table
              </label>
              <select
                value={formData.tableId}
                onChange={(e) => setFormData({ ...formData, tableId: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Choose a table</option>
                {tables.map((table) => (
                  <option key={table.id} value={table.id}>
                    Table {table.number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Number of Guests
              </label>
              <input
                type="number"
                min="1"
                max="12"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Customer Name (Optional)
              </label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="input-field"
                placeholder="Enter customer name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone (Optional)
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="Enter phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder="Enter email address"
              />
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
                className="btn-primary flex-1"
              >
                Assign Table
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Billing Modal Component
interface BillingModalProps {
  table: any;
  onClose: () => void;
  onBillGenerated: () => void;
}

const BillingModal: React.FC<BillingModalProps> = ({ table, onClose, onBillGenerated }) => {
  const [billData, setBillData] = useState({
    subtotal: 0,
    tax: 0,
    tip: 0,
    total: 0
  });

  // Mock order data - in real app, this would come from the orders system
  const mockOrders = [
    { name: 'Margherita Pizza', quantity: 2, price: 18.99, total: 37.98 },
    { name: 'Caesar Salad', quantity: 1, price: 12.99, total: 12.99 },
    { name: 'Soft Drinks', quantity: 4, price: 3.99, total: 15.96 }
  ];

  const subtotal = mockOrders.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.08; // 8% tax
  const tip = subtotal * 0.15; // 15% tip
  const total = subtotal + tax + tip;

  const handlePrintBill = () => {
    // In real app, this would generate and print the bill
    console.log('Printing bill for table', table.number);
    onBillGenerated();
  };

  const handleDownloadBill = () => {
    // In real app, this would generate and download a PDF
    console.log('Downloading bill for table', table.number);
    onBillGenerated();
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
              Generate Bill - Table {table.number}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ×
            </button>
          </div>

          {/* Customer Information */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Customer Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="Phone number"
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Order Summary</h4>
            <div className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Item
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
                  {mockOrders.map((item, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                        {item.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                        ${item.price}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                        ${item.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bill Total */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                <span className="text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Tax (8%):</span>
                <span className="text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Tip (15%):</span>
                <span className="text-gray-900 dark:text-white">${tip.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-300 dark:border-gray-600 pt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">Total:</span>
                  <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handlePrintBill}
              className="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Bill</span>
            </button>
            <button
              onClick={handleDownloadBill}
              className="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ReceptionistUI;
