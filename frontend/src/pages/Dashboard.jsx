import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, AlertTriangle, TrendingDown, Plus, ShoppingCart, ChefHat, Apple, Salad, ShoppingBag, HelpCircle } from 'lucide-react';

function Dashboard() {
  const [inventory, setInventory] = useState({
    fruits: [
      { id: 1, name: 'Apples', quantity: 8, expiry: '2025-05-15', status: 'fresh' },
      { id: 2, name: 'Bananas', quantity: 6, expiry: '2025-05-08', status: 'expiring' },
      { id: 3, name: 'Oranges', quantity: 10, expiry: '2025-05-20', status: 'fresh' },
      { id: 4, name: 'Strawberries', quantity: 2, expiry: '2025-05-05', status: 'expiring' }
    ],
    vegetables: [
      { id: 5, name: 'Carrots', quantity: 12, expiry: '2025-05-12', status: 'fresh' },
      { id: 6, name: 'Broccoli', quantity: 3, expiry: '2025-05-10', status: 'fresh' },
      { id: 7, name: 'Tomatoes', quantity: 8, expiry: '2025-05-09', status: 'expiring' },
      { id: 8, name: 'Lettuce', quantity: 1, expiry: '2025-05-07', status: 'low' }
    ],
    packetItems: [
      { id: 9, name: 'Milk', quantity: 2, expiry: '2025-05-11', status: 'fresh' },
      { id: 10, name: 'Cheese', quantity: 1, expiry: '2025-05-25', status: 'low' },
      { id: 11, name: 'Yogurt', quantity: 4, expiry: '2025-05-13', status: 'fresh' },
      { id: 12, name: 'Butter', quantity: 1, expiry: '2025-06-01', status: 'low' }
    ],
    anonymous: [
      { id: 13, name: 'Leftovers', quantity: 1, expiry: '2025-05-06', status: 'expiring' }
    ]
  });

  const [alerts] = useState([
    { id: 1, type: 'expiry', message: 'Bananas expiring in 2 days', severity: 'warning' },
    { id: 2, type: 'stock', message: 'Low stock: Lettuce (1 left)', severity: 'info' },
    { id: 3, type: 'expiry', message: 'Strawberries expiring today', severity: 'urgent' }
  ]);

  const addAnonymousItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'New Item',
      quantity: 1,
      expiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'fresh'
    };
    setInventory(prev => ({
      ...prev,
      anonymous: [...prev.anonymous, newItem]
    }));
  };

  const stats = {
    fresh: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'fresh').length,
    expiring: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'expiring').length,
    lowStock: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'low').length
  };

  const CategoryCard = ({ title, items, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        </div>
        {title === 'Anonymous' && (
          <button
            onClick={addAnonymousItem}
            className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
            data-testid="add-anonymous-item-btn"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="space-y-2">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">No items</p>
        ) : (
          items.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
            >
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity} | Exp: {item.expiry}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  item.status === 'fresh'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : item.status === 'expiring'
                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                }`}
              >
                {item.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2" data-testid="dashboard-title">
            Overview of Your Fridge
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor your inventory, alerts, and smart features</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Fresh Items</p>
                <p className="text-3xl font-bold">{stats.fresh}</p>
              </div>
              <Package className="w-12 h-12 text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm mb-1">Expiring Soon</p>
                <p className="text-3xl font-bold">{stats.expiring}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-orange-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Low Stock</p>
                <p className="text-3xl font-bold">{stats.lowStock}</p>
              </div>
              <TrendingDown className="w-12 h-12 text-blue-200" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/auto-buy"
            className="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 transition group"
            data-testid="auto-buy-link"
          >
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg group-hover:bg-green-500 transition">
              <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400 group-hover:text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Auto Buy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automatic grocery ordering</p>
            </div>
          </Link>

          <Link
            to="/recipes"
            className="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 transition group"
            data-testid="recipes-link"
          >
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg group-hover:bg-purple-500 transition">
              <ChefHat className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recipe Assistant</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get AI-powered recipe suggestions</p>
            </div>
          </Link>
        </div>

        {/* Alerts */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Active Alerts</h2>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div
                key={alert.id}
                className={`flex items-start space-x-3 p-4 rounded-lg ${
                  alert.severity === 'urgent'
                    ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                    : alert.severity === 'warning'
                    ? 'bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800'
                    : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                }`}
              >
                <AlertTriangle
                  className={`w-5 h-5 mt-0.5 ${
                    alert.severity === 'urgent'
                      ? 'text-red-600 dark:text-red-400'
                      : alert.severity === 'warning'
                      ? 'text-orange-600 dark:text-orange-400'
                      : 'text-blue-600 dark:text-blue-400'
                  }`}
                />
                <p className="text-sm text-gray-900 dark:text-white">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Overview */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Inventory Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CategoryCard
              title="Fruits"
              items={inventory.fruits}
              icon={Apple}
              color="bg-red-500"
            />
            <CategoryCard
              title="Vegetables"
              items={inventory.vegetables}
              icon={Salad}
              color="bg-green-500"
            />
            <CategoryCard
              title="Packet Items"
              items={inventory.packetItems}
              icon={ShoppingBag}
              color="bg-blue-500"
            />
            <CategoryCard
              title="Anonymous"
              items={inventory.anonymous}
              icon={HelpCircle}
              color="bg-gray-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
