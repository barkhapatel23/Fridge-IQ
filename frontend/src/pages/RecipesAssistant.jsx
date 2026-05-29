import { useState } from 'react';
import { ChefHat, Send, Sparkles, Clock, Users, Zap } from 'lucide-react';

const AI_RESPONSE_DELAY_MS = 1500;

function RecipesAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hi! I'm your AI Recipe Assistant. I can suggest recipes based on what's in your fridge. What would you like to cook today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedRecipes = [
    {
      id: 1,
      name: 'Apple Cinnamon Oatmeal',
      time: '15 min',
      servings: '2',
      difficulty: 'Easy',
      ingredients: ['Apples', 'Oats', 'Cinnamon', 'Milk'],
      image: '🍎'
    },
    {
      id: 2,
      name: 'Fresh Garden Salad',
      time: '10 min',
      servings: '4',
      difficulty: 'Easy',
      ingredients: ['Lettuce', 'Tomatoes', 'Carrots', 'Cheese'],
      image: '🥗'
    },
    {
      id: 3,
      name: 'Veggie Stir Fry',
      time: '25 min',
      servings: '3',
      difficulty: 'Medium',
      ingredients: ['Broccoli', 'Carrots', 'Butter', 'Rice'],
      image: '🍲'
    }
  ];

  const quickPrompts = [
    "What can I make with apples?",
    "Quick breakfast ideas",
    "Healthy dinner recipes",
    "Use expiring ingredients"
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: `Based on your fridge inventory, I recommend making a delicious dish with ${input}. Here's a great recipe: Mix your available ingredients and create a nutritious meal. Would you like step-by-step instructions?`
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, AI_RESPONSE_DELAY_MS);
  };

  const handlePromptClick = (prompt) => {
    setInput(prompt);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Recipe Assistant
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Get personalized recipe suggestions based on your fridge inventory</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden flex flex-col" style={{ height: '600px' }}>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        message.type === 'user'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                      }`}
                    >
                      {message.type === 'assistant' && (
                        <div className="flex items-center space-x-2 mb-2">
                          <ChefHat className="w-4 h-4" />
                          <span className="text-xs font-semibold">Recipe Assistant</span>
                        </div>
                      )}
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Prompts */}
              <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handlePromptClick(prompt)}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask for recipe suggestions..."
                    className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"
                    data-testid="recipe-input"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 text-white rounded-lg transition"
                    data-testid="send-recipe-btn"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Suggested Recipes Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <span>Suggested for You</span>
              </h3>

              <div className="space-y-4">
                {suggestedRecipes.map(recipe => (
                  <div
                    key={recipe.id}
                    className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer group"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-4xl">{recipe.image}</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition">
                          {recipe.name}
                        </h4>
                        <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{recipe.time}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{recipe.servings}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Zap className="w-3 h-3" />
                            <span>{recipe.difficulty}</span>
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {recipe.ingredients.slice(0, 3).map((ing) => (
                            <span key={ing} className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
              <h4 className="text-sm font-semibold text-purple-900 dark:text-purple-300 mb-2">
                💡 Pro Tips
              </h4>
              <ul className="space-y-1 text-xs text-purple-800 dark:text-purple-400">
                <li>• Ask about specific ingredients</li>
                <li>• Request dietary restrictions</li>
                <li>• Get cooking time estimates</li>
                <li>• Save your favorite recipes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipesAssistant;
