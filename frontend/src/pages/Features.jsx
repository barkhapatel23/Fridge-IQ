import { Sparkles, Shield, BarChart3, Bell, ShoppingCart, ChefHat } from 'lucide-react';

function Features() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Tracking',
      description: 'Advanced computer vision and ML algorithms automatically track items as you add or remove them from your fridge.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Freshness Monitoring',
      description: 'Real-time freshness tracking with temperature and humidity sensors to ensure optimal food storage conditions.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get timely notifications about expiring items, low stock, and temperature fluctuations via mobile app or email.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights into your food consumption patterns, waste reduction, and savings over time.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: ShoppingCart,
      title: 'Auto-Ordering',
      description: 'Automatically generate shopping lists and place orders when items run low, saving you time and trips to the store.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: ChefHat,
      title: 'Recipe Suggestions',
      description: 'AI-powered recipe recommendations based on available ingredients, helping reduce waste and inspire creativity.',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-4">
            ✨ Features
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need to
            <span className="text-green-500"> Manage Your Fridge</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Fridge IQ combines cutting-edge AI technology with intuitive design to revolutionize how you store and manage your food.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
                data-testid={`feature-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-green-500 to-blue-500 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Kitchen?
            </h2>
            <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of smart households already saving money and reducing food waste with Fridge IQ.
            </p>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="px-8 py-4 bg-white text-green-600 hover:bg-gray-100 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg"
              data-testid="features-cta-btn"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
