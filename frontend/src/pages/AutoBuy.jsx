import { useState } from 'react';
import { ShoppingCart, Plus, Trash2, CheckCircle, Calendar, Package } from 'lucide-react';

function AutoBuy() {
  const [autoOrderEnabled, setAutoOrderEnabled] = useState(true);
  const [shoppingList, setShoppingList] = useState([
    { id: 1, name: 'Milk', quantity: 2, category: 'Dairy', autoAdd: true },
    { id: 2, name: 'Eggs', quantity: 12, category: 'Dairy', autoAdd: true },
    { id: 3, name: 'Bread', quantity: 1, category: 'Bakery', autoAdd: false },
    { id: 4, name: 'Apples', quantity: 6, category: 'Fruits', autoAdd: true },
    { id: 5, name: 'Chicken Breast', quantity: 2, category: 'Meat', autoAdd: false }
  ]);

  const [upcomingOrders] = useState([
    { id: 1, date: '2025-05-10', items: 5, total: '$42.50', status: 'scheduled' },
    { id: 2, date: '2025-05-17', items: 3, total: '$28.00', status: 'scheduled' }
  ]);

  const toggleAutoAdd = (id) => {
    setShoppingList(prev =>
      prev.map(item => (item.id === id ? { ...item, autoAdd: !item.autoAdd } : item))
    );
  };

  const removeItem = (id) => {
    setShoppingList(prev => prev.filter(item => item.id !== id));
  };

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'New Item',
      quantity: 1,
      category: 'Other',
      autoAdd: false
    };
    setShoppingList(prev => [...prev, newItem]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Auto Buy
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Automate your grocery shopping based on fridge inventory</p>
          </div>
          <div className="flex items-center space-x-3 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Auto-Order</span>
            <button
              onClick={() => setAutoOrderEnabled(!autoOrderEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                autoOrderEnabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
              }`}
              data-testid="auto-order-toggle"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  autoOrderEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Shopping List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Shopping List</h2>
            <button
              onClick={addNewItem}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
              data-testid="add-item-btn"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>

          <div className="space-y-3">
            {shoppingList.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <Package className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.category} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleAutoAdd(item.id)}
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium transition ${
                      item.autoAdd
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {item.autoAdd && <CheckCircle className="w-3 h-3" />}
                    <span>{item.autoAdd ? 'Auto' : 'Manual'}</span>
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Orders */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3 mb-6">
            <Calendar className="w-6 h-6 text-green-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Upcoming Orders</h2>
          </div>

          <div className="space-y-4">
            {upcomingOrders.map(order => (
              <div
                key={order.id}
                className="flex items-center justify-between p-5 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg border border-green-200 dark:border-green-800"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-500 rounded-lg">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Order #{order.id}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {order.items} items • {order.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">{order.total}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-2">
            💡 How Auto Buy Works
          </h3>
          <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
            <li>• Items marked as "Auto" will be automatically added to your order when stock is low</li>
            <li>• Orders are placed weekly based on your consumption patterns</li>
            <li>• You can review and modify orders before they're confirmed</li>
            <li>• Save time and never run out of essentials again!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AutoBuy;
