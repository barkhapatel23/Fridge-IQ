import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';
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
  const location = useLocation();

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

  // Don't show header on dashboard page
  if (location.pathname === '/dashboard') {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src={theme === 'dark' 
                ? "https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/jdv4mlu2_Fridge%20IQ%20Text-white.png"
                : "https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/96jto0b7_Fridge%20IQ%20Text%20%281%29.png"
              }
              alt="Fridge IQ" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition font-medium">
              Home
            </Link>
            <Link to="/features" className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition font-medium">
              Features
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
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition font-semibold"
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
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 bg-green-500 text-white hover:bg-green-600 rounded-lg transition text-center font-semibold"
            >
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

function Footer() {
  const [theme] = useState(localStorage.getItem('theme') || 'dark');
  
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-2">
            <img 
              src={theme === 'dark' 
                ? "https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/jdv4mlu2_Fridge%20IQ%20Text-white.png"
                : "https://customer-assets.emergentagent.com/job_fridge-iq-smart/artifacts/96jto0b7_Fridge%20IQ%20Text%20%281%29.png"
              }
              alt="Fridge IQ" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              AI-powered smart fridge management system that helps you reduce waste, save money, and simplify your life.
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition text-sm">Home</Link></li>
              <li><Link to="/features" className="text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition text-sm">Features</Link></li>
              <li><Link to="/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition text-sm">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>&copy; 2025 Fridge IQ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function Home() {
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
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/30 text-green-400 rounded-full text-sm font-medium backdrop-blur-sm">
                🤖 AI-Powered Smart Solution
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                AI Powered Smart Fridge for a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                  Smarter You
                </span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                Detects, tracks and manages your food in real-time. Reduces waste. Saves money. Simplifies life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/dashboard"
                  className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition transform hover:scale-105 shadow-lg text-center"
                >
                  Go to Dashboard
                </Link>
                <Link
                  to="/features"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/20 rounded-lg font-semibold transition text-center"
                >
                  Explore Features
                </Link>
              </div>
            </div>

            {/* Right Visual - Smart Fridge Representation */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-700">
                {/* Fridge Screen Simulation */}
                <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-600">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-bold text-white">Smart Fridge AI</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* Feature Indicators */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500/30 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <span className="text-white font-medium">AI Detection</span>
                      </div>
                      <span className="text-green-400 text-sm">Active</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500/30 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-white font-medium">Freshness Check</span>
                      </div>
                      <span className="text-green-400 text-sm">Good</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-yellow-500/30 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                        </div>
                        <span className="text-white font-medium">Smart Alerts</span>
                      </div>
                      <span className="text-orange-400 text-sm">3 alerts</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-500/30 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                        <span className="text-white font-medium">Auto Buy</span>
                      </div>
                      <span className="text-blue-400 text-sm">Enabled</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-4 shadow-2xl border border-green-400">
                <p className="text-green-100 text-xs mb-1">Fresh Items</p>
                <p className="text-3xl font-bold text-white">28</p>
              </div>

              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 shadow-2xl border border-blue-400">
                <p className="text-blue-100 text-xs mb-1">Money Saved</p>
                <p className="text-3xl font-bold text-white">$240</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Feature Boxes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* AI Detection */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-750 transition group">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">AI Detection</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Identifies food & counts</p>
            </div>

            {/* Freshness Check */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-750 transition group">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Freshness Check</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Analyzes freshness & life</p>
            </div>

            {/* Smart Alerts */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-750 transition group">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Smart Alerts</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Notifies expiry & low stock</p>
            </div>

            {/* Auto Buy */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-750 transition group">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Auto Buy</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Buys from best prices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Kitchen?
          </h2>
          <p className="text-green-50 text-lg mb-8">
            Join thousands of smart households saving money and reducing food waste
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-8 py-4 bg-white text-green-600 hover:bg-gray-100 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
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
