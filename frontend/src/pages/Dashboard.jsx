import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Bell, 
  ShoppingCart, 
  ChefHat, 
  LogOut,
  Search,
  User,
  AlertTriangle,
  TrendingDown,
  Plus,
  Apple,
  Salad,
  ShoppingBag,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const inventoryRef = useRef(null);
  const alertsRef = useRef(null);

  const [inventory, setInventory] = useState({
    fruits: [
      { id: 1, name: 'Apples', quantity: 8, expiry: '5 days', status: 'fresh' },
      { id: 2, name: 'Bananas', quantity: 6, expiry: '2 days', status: 'expiring' },
      { id: 3, name: 'Oranges', quantity: 10, expiry: '7 days', status: 'fresh' },
      { id: 4, name: 'Strawberries', quantity: 2, expiry: '1 day', status: 'expiring' }
    ],
    vegetables: [
      { id: 5, name: 'Carrots', quantity: 12, expiry: '6 days', status: 'fresh' },
      { id: 6, name: 'Broccoli', quantity: 3, expiry: '4 days', status: 'fresh' },
      { id: 7, name: 'Tomatoes', quantity: 8, expiry: '3 days', status: 'expiring' },
      { id: 8, name: 'Lettuce', quantity: 1, expiry: '2 days', status: 'low' }
    ],
    packetItems: [
      { id: 9, name: 'Milk', quantity: 2, expiry: '5 days', status: 'fresh' },
      { id: 10, name: 'Cheese', quantity: 1, expiry: '20 days', status: 'low' },
      { id: 11, name: 'Yogurt', quantity: 4, expiry: '7 days', status: 'fresh' },
      { id: 12, name: 'Butter', quantity: 1, expiry: '30 days', status: 'low' }
    ],
    anonymous: [
      { id: 13, name: 'Leftovers', quantity: 1, expiry: '1 day', status: 'expiring' }
    ]
  });

  const alerts = [
    { id: 1, message: 'Bananas are low stock', detail: 'Just seen last bananas', time: 'Today', severity: 'warning' },
    { id: 2, message: 'Milk will expire tomorrow', detail: 'Found 8 items', time: 'Most', severity: 'urgent' }
  ];

  const stats = {
    fresh: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'fresh').length,
    expiring: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'expiring').length,
    lowStock: [...inventory.fruits, ...inventory.vegetables, ...inventory.packetItems, ...inventory.anonymous]
      .filter(item => item.status === 'low').length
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
    { id: 'recipes', icon: ChefHat, label: 'Recipes', path: '/recipes' }
  ];

  const handleMenuClick = (item) => {
    setSidebarOpen(false); // Close sidebar on mobile after click
    if (item.path) {
      navigate(item.path);
    } else if (item.id === 'inventory') {
      setActiveTab(item.id);
      setTimeout(() => {
        inventoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else if (item.id === 'alerts') {
      setActiveTab(item.id);
      setTimeout(() => {
        alertsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      setActiveTab(item.id);
    }
  };

  const addAnonymousItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'New Item',
      quantity: 1,
      expiry: '7 days',
      status: 'fresh'
    };
    setInventory(prev => ({
      ...prev,
      anonymous: [...prev.anonymous, newItem]
    }));
  };

  const CategoryCard = ({ title, items, icon: Icon, color, showAddBtn }) => (
    <div className="bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-700 hover:border-gray-600 transition">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
          <div className={`p-2 rounded-lg ${color} flex-shrink-0`}>
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-white truncate">{title}</h3>
          <span className="text-xs text-gray-400 flex-shrink-0">({items.length})</span>
        </div>
        {showAddBtn && (
          <button
            onClick={addAnonymousItem}
            className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition flex-shrink-0"
            data-testid="add-anonymous-item-btn"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500 italic">No items</p>
        ) : (
          items.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center p-2 sm:p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 gap-2"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white truncate">{item.name}</p>
                <p className="text-xs text-gray-400 truncate">Qty: {item.quantity} | Exp: {item.expiry}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-full flex-shrink-0 ${
                  item.status === 'fresh'
                    ? 'bg-green-500/20 text-green-400'
                    : item.status === 'expiring'
                    ? 'bg-orange-500/20 text-orange-400'
                    : 'bg-blue-500/20 text-blue-400'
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
    <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:relative lg:translate-x-0 z-50 lg:z-auto
        w-64 h-full bg-gray-800 border-r border-gray-700 flex flex-col
        transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4 sm:p-6 border-b border-gray-700 flex items-center justify-between">
          <Link to="/">
            <img 
              src="https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/jdv4mlu2_Fridge%20IQ%20Text-white.png" 
              alt="Fridge IQ" 
              className="h-10 w-auto cursor-pointer hover:opacity-80 transition"
            />
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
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

        {/* Logout */}
        <div className="p-4 border-t border-gray-700">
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
      <main className="flex-1 overflow-auto w-full">
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 lg:mb-8 gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {/* Mobile menu button */}
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 bg-gray-800 rounded-lg text-white flex-shrink-0"
                data-testid="open-sidebar-btn"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold mb-1">Dashboard</h1>
                <p className="text-sm sm:text-base text-gray-400">Overview your fridge</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 w-40 lg:w-auto"
                />
              </div>
              <button className="md:hidden p-2 bg-gray-800 rounded-lg">
                <Search className="w-5 h-5 text-gray-400" />
              </button>
              <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 cursor-pointer hover:text-white" />
              <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-800 rounded-lg px-2 sm:px-3 py-2 transition">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm hidden sm:inline">Hello, User</span>
              </div>
            </div>
          </div>

          {/* Stats Grid - 3 boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 lg:mb-8">
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-green-300 text-sm mb-1">Fresh Items</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{stats.fresh}</p>
                  <p className="text-xs text-green-300 mt-1">within 30 days</p>
                </div>
                <Package className="w-8 h-8 sm:w-12 sm:h-12 text-green-400 flex-shrink-0" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 rounded-xl p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-orange-300 text-sm mb-1">Expiring Soon</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{stats.expiring}</p>
                  <p className="text-xs text-orange-300 mt-1">within 3 days</p>
                </div>
                <AlertTriangle className="w-8 h-8 sm:w-12 sm:h-12 text-orange-400 flex-shrink-0" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-blue-300 text-sm mb-1">Low Stock</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{stats.lowStock}</p>
                  <p className="text-xs text-blue-300 mt-1">Need to restock</p>
                </div>
                <TrendingDown className="w-8 h-8 sm:w-12 sm:h-12 text-blue-400 flex-shrink-0" />
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Inventory Overview - 4 Categories */}
            <div className="lg:col-span-2" ref={inventoryRef}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl sm:text-2xl font-semibold">Inventory Overview</h2>
                <button className="text-green-400 hover:text-green-300 text-sm">View All</button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CategoryCard
                  title="Fruits"
                  items={inventory.fruits}
                  icon={Apple}
                  color="bg-red-500"
                  showAddBtn={false}
                />
                <CategoryCard
                  title="Vegetables"
                  items={inventory.vegetables}
                  icon={Salad}
                  color="bg-green-500"
                  showAddBtn={false}
                />
                <CategoryCard
                  title="Packet Items"
                  items={inventory.packetItems}
                  icon={ShoppingBag}
                  color="bg-blue-500"
                  showAddBtn={false}
                />
                <CategoryCard
                  title="Anonymous"
                  items={inventory.anonymous}
                  icon={HelpCircle}
                  color="bg-gray-500"
                  showAddBtn={true}
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4 sm:space-y-6">
              {/* Alerts */}
              <div className="bg-gray-800 rounded-xl p-4 sm:p-6" ref={alertsRef}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg sm:text-xl font-semibold">Alerts</h2>
                  <button className="text-green-400 hover:text-green-300 text-sm">View All</button>
                </div>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`p-3 sm:p-4 rounded-lg ${
                        alert.severity === 'urgent' 
                          ? 'bg-red-500/10 border border-red-500/30' 
                          : 'bg-yellow-500/10 border border-yellow-500/30'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-full flex-shrink-0 ${
                          alert.severity === 'urgent' ? 'bg-red-500/20' : 'bg-yellow-500/20'
                        }`}>
                          <AlertTriangle className={`w-4 h-4 ${
                            alert.severity === 'urgent' ? 'text-red-400' : 'text-yellow-400'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white">{alert.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{alert.detail}</p>
                          <button className="mt-2 px-3 py-1 bg-white text-gray-900 rounded text-xs font-medium hover:bg-gray-100">
                            Mark
                          </button>
                        </div>
                        <span className="text-xs text-gray-400 flex-shrink-0">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Purchase Suggestions */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <h3 className="text-sm font-semibold mb-2">Milk will expire soon</h3>
                  <p className="text-xs text-gray-400 mb-4">Eco price bundle</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-base sm:text-lg font-bold">Yogurt</p>
                      <p className="text-lg sm:text-xl font-bold text-white">₹53</p>
                      <p className="text-xs text-gray-400">1.6 mm delivery</p>
                      <button className="mt-2 w-full py-1 bg-purple-500 hover:bg-purple-600 text-white rounded text-sm">Select</button>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3 text-center">
                      <p className="text-base sm:text-lg font-bold">Bread</p>
                      <p className="text-lg sm:text-xl font-bold text-white">₹91</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
            {/* Recipe Assistant */}
            <div className="bg-gray-800 rounded-xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-4">Recipe Assistant</h2>
              <div className="space-y-3 mb-4">
                <div className="bg-gray-700 rounded-lg p-3">
                  <p className="text-sm text-gray-300">Add four oranges...</p>
                  <button 
                    onClick={() => navigate('/recipes')}
                    className="mt-2 px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm"
                  >
                    Cook!
                  </button>
                </div>
                <p className="text-sm text-gray-400">View older entries</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Fruit Salad</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Banana Smoothie</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-xs">Veg Combo</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/recipes')}
                className="text-green-400 hover:text-green-300 text-sm"
              >
                View More →
              </button>
            </div>

            {/* Analytics Snapshot */}
            <div className="bg-gray-800 rounded-xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold mb-4">Analytics Snapshot</h2>
              <p className="text-sm text-gray-400 mb-4">Food Usage This Month</p>
              <div className="flex items-end justify-between h-32">
                {usageData.map((data) => (
                  <div key={data.week} className="flex flex-col items-center flex-1">
                    <div className="w-full flex justify-center mb-2">
                      <div
                        className="w-8 sm:w-12 bg-green-500 rounded-t"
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
