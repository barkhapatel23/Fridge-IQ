import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Moon, Sun, Menu, X, ShoppingCart, ChefHat, Refrigerator } from 'lucide-react';
import '@/App.css';
import axios from 'axios';
import Dashboard from '@/pages/Dashboard';
import Features from '@/pages/Features';
import AutoBuy from '@/pages/AutoBuy';
import RecipesAssistant from '@/pages/RecipesAssistant';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function Header() {
  const [theme, setTheme] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Refrigerator className="w-8 h-8 text-green-500" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">Fridge IQ</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition">
              Home
            </Link>
            <Link to="/features" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition">
              Features
            </Link>
            <Link to="/recipes" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition">
              Recipes
            </Link>
            <Link to="/auto-buy" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition">
              Auto Buy
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              data-testid="theme-toggle-btn"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link
              to="/dashboard"
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition font-medium"
              data-testid="dashboard-btn"
            >
              Dashboard
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-200 dark:border-gray-800">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              Home
            </Link>
            <Link
              to="/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              Features
            </Link>
            <Link
              to="/recipes"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              Recipes
            </Link>
            <Link
              to="/auto-buy"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              Auto Buy
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 bg-green-500 text-white hover:bg-green-600 rounded-lg transition text-center font-medium"
            >
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

function Home() {
  const navigate = useNavigate();

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                🤖 AI-Powered Smart Solution
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                AI Powered Smart Fridge for a
                <span className="text-green-500"> Smarter You</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Never waste food again. Track freshness, get expiry alerts, receive recipe suggestions, and automate your grocery shopping with our intelligent fridge management system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition transform hover:scale-105 shadow-lg"
                  data-testid="hero-dashboard-btn"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => navigate('/features')}
                  className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold transition border-2 border-gray-200 dark:border-gray-700"
                  data-testid="hero-features-btn"
                >
                  Explore Features
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition duration-300">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">Smart Fridge</span>
                    <Refrigerator className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <span className="text-sm text-gray-700 dark:text-gray-300">Fresh Items</span>
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">28</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <span className="text-sm text-gray-700 dark:text-gray-300">Expiring Soon</span>
                      <span className="text-lg font-bold text-orange-600 dark:text-orange-400">5</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <span className="text-sm text-gray-700 dark:text-gray-300">Low Stock</span>
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Footer Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Join thousands of users who are already managing their fridge smarter with Fridge IQ
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition"
          >
            Start Now
          </button>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/features" element={<Features />} />
          <Route path="/auto-buy" element={<AutoBuy />} />
          <Route path="/recipes" element={<RecipesAssistant />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
