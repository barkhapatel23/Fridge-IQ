import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Bell, 
  ShoppingCart, 
  ChefHat, 
  BarChart3, 
  Clock, 
  Map, 
  LogOut,
  Search,
  User,
  CheckCircle,
  AlertTriangle,
  TrendingDown
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Apples', quantity: 4, freshness: 'Fresh', expiry: '5 days', status: 'Good', icon: '🍎' },
    { id: 2, name: 'Bananas', quantity: 4, freshness: 'Fresh', expiry: '5 days', status: 'Good', icon: '🍌' },
    { id: 3, name: 'Oranges', quantity: 4, freshness: 'Medium', expiry: '2 days', status: 'Good', icon: '🍊' },
    { id: 4, name: 'Meat', quantity: 2, freshness: 'Frozen', expiry: '2 days', status: 'Check Stock', icon: '🥩' },
    { id: 5, name: 'Chicken Breasts', quantity: 2, freshness: 'Fair', expiry: '2 days', status: 'Good', icon: '🍗' },
    { id: 6, name: 'Milk', quantity: 11, freshness: 'Fresh', expiry: '2 days', status: 'Good', icon: '🥛' },
    { id: 7, name: 'Bread', quantity: 1, freshness: 'Fresh', expiry: '3 days', status: 'Good', icon: '🍞' }
  ]);

  const alerts = [
    { id: 1, message: 'Bananas are low stock', detail: 'Just seen last bananas', time: 'Today', severity: 'warning' },
    { id: 2, message: 'Milk will expire tomorrow', detail: 'Found 8 items', time: 'Most', severity: 'urgent' }
  ];

  const stats = {
    fresh: 24,
    expiringIn7Days: 24,
    expiringIn3Days: 66,
    lowStock: 3
  };

  const usageData = [
    { week: 'Week 1', value: 75 },
    { week: 'Week 2', value: 60 },
    { week: 'Week 3', value: 85 },
    { week: 'Week 4', value: 70 }
  ];

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
    { id: 'auto-buy', icon: ShoppingCart, label: 'Auto Buy', path: '/auto-buy' },
    { id: 'recipes', icon: ChefHat, label: 'Recipes', path: '/recipes' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'planner', icon: Map, label: 'Planner' }
  ];

  const handleMenuClick = (item) => {
    if (item.path) {
      navigate(item.path);
    } else {
      setActiveTab(item.id);
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <img 
            src="https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/96jto0b7_Fridge%20IQ%20Text%20%281%29.png" 
            alt="Fridge IQ" 
            className="h-8 w-auto"
          />
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-green-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                data-testid={`menu-${item.id}`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Fridge Status */}
        <div className="p-4 border-t border-gray-700">
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Fridge Status</p>
                <p className="text-xs text-green-400">Good</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="p-4">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-gray-400">Overview your fridge</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Bell className="w-6 h-6 text-gray-400 cursor-pointer hover:text-white" />
                <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-800 rounded-lg px-3 py-2 transition">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm">Hello, User</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-300 text-sm mb-1">Fresh Items</p>
                  <p className="text-3xl font-bold text-white">{stats.fresh}</p>
                  <p className="text-xs text-blue-300 mt-1">within 30 days</p>
                </div>
                <Package className="w-12 h-12 text-blue-400" />
              </div>
            </div>

            <div className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-300 text-sm mb-1">Expiring Soon</p>
                  <p className="text-3xl font-bold text-white">{stats.expiringIn7Days}</p>
                  <p className="text-xs text-orange-300 mt-1">within 3 days</p>
                </div>
                <AlertTriangle className="w-12 h-12 text-orange-400" />
              </div>
            </div>

            <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-300 text-sm mb-1">Expiring Soon</p>
                  <p className="text-3xl font-bold text-white">{stats.expiringIn3Days}</p>
                  <p className="text-xs text-red-300 mt-1">within 3 days</p>
                </div>
                <AlertTriangle className="w-12 h-12 text-red-400" />
              </div>
            </div>

            <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-300 text-sm mb-1">Low Stock</p>
                  <p className="text-3xl font-bold text-white">{stats.lowStock}</p>
                  <p className="text-xs text-green-300 mt-1">within 3 days</p>
                </div>
                <TrendingDown className="w-12 h-12 text-green-400" />
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Inventory Overview */}
            <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Inventory Overview</h2>
                <button className="text-green-400 hover:text-green-300 text-sm">View All</button>
              </div>
              
              {/* Table Tabs */}
              <div className="flex space-x-4 mb-4 border-b border-gray-700">
                <button className="px-4 py-2 text-sm font-medium text-green-400 border-b-2 border-green-400">Tea</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">Fruits</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">Category</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">Expiry</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">Connect</button>
              </div>

              {/* Inventory Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-400 border-b border-gray-700">
                      <th className="pb-3">Item</th>
                      <th className="pb-3">Quantity</th>
                      <th className="pb-3">Freshness</th>
                      <th className="pb-3">Expiry</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {inventory.map((item) => (
                      <tr key={item.id} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                        <td className="py-4">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{item.icon}</span>
                            <span className="text-white">{item.name}</span>
                          </div>
                        </td>
                        <td className="py-4 text-gray-300">{item.quantity}</td>
                        <td className="py-4">
                          <span className={`${
                            item.freshness === 'Fresh' ? 'text-green-400' :
                            item.freshness === 'Medium' ? 'text-yellow-400' :
                            item.freshness === 'Fair' ? 'text-orange-400' :
                            'text-blue-400'
                          }`}>{item.freshness}</span>
                        </td>
                        <td className="py-4 text-gray-300">{item.expiry}</td>
                        <td className="py-4">
                          <span className="text-green-400">{item.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button className="mt-4 text-green-400 hover:text-green-300 text-sm">
                + From Best Inventory →
              </button>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Alerts */}
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Alerts</h2>
                  <button className="text-green-400 hover:text-green-300 text-sm">View All</button>
                </div>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`p-4 rounded-lg ${
                        alert.severity === 'urgent' 
                          ? 'bg-red-500/10 border border-red-500/30' 
                          : 'bg-yellow-500/10 border border-yellow-500/30'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-full ${
                          alert.severity === 'urgent' ? 'bg-red-500/20' : 'bg-yellow-500/20'
                        }`}>
                          {alert.severity === 'urgent' ? '⚠️' : '📦'}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{alert.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{alert.detail}</p>
                          <button className="mt-2 px-3 py-1 bg-white text-gray-900 rounded text-xs font-medium hover:bg-gray-100">
                            Mark
                          </button>
                        </div>
                        <span className="text-xs text-gray-400">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Purchase Suggestions */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <h3 className="text-sm font-semibold mb-4">Milk will expire Mints scuf</h3>
                  <p className="text-xs text-gray-400 mb-4">Eco price bundle</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-lg font-bold">Yogurt</p>
                      <p className="text-xl font-bold text-white">₹53</p>
                      <p className="text-xs text-gray-400">1.6 mm delivery</p>
                      <button className="mt-2 w-full py-1 bg-purple-500 hover:bg-purple-600 text-white rounded text-sm">Select</button>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-lg font-bold">Bread</p>
                      <p className="text-xl font-bold text-white">₹91</p>
                      <p className="text-xs text-gray-400">3 liters quantity</p>
                      <button className="mt-2 w-full py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm">Select</button>
                    </div>
                  </div>
                  <button className="mt-4 w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium">
                    Approve Purchases
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Recipe Assistant */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4">Recipe Assistant</h2>
              <div className="space-y-3 mb-4">
                <div className="bg-gray-700 rounded-lg p-3">
                  <p className="text-sm text-gray-300">Add four oranges...</p>
                  <button className="mt-2 px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm">Cook!</button>
                </div>
                <p className="text-sm text-gray-400">Ver older entries</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Fruit Salad</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Banana Smoothie</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Veg Combo-re</span>
                </div>
              </div>
              <button className="text-green-400 hover:text-green-300 text-sm">View More →</button>
            </div>

            {/* Analytics Snapshot */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4">Analytics Snapshot</h2>
              <p className="text-sm text-gray-400 mb-4">Food Usage This Month</p>
              <div className="flex items-end justify-between h-32">
                {usageData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div className="w-full flex justify-center mb-2">
                      <div
                        className="w-12 bg-green-500 rounded-t"
                        style={{ height: `${data.value}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400">{data.week}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
