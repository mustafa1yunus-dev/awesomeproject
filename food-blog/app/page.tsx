'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import RecipeCard from '@/components/RecipeCard';
import RecipeModal from '@/components/RecipeModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Recipe } from '@/types/recipe';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All Recipes');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    filterRecipes();
  }, [recipes, selectedCategory, searchQuery]);

  const filterRecipes = () => {
    let filtered = recipes;

    if (selectedCategory !== 'All Recipes') {
      filtered = filtered.filter(
        (recipe) => recipe.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          recipe.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredRecipes(filtered);
  };

  const generateRecipe = async (category?: string) => {
    setIsGenerating(true);
    setShowWelcome(false);
    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category: category === 'All Recipes' ? null : category,
          prompt: '',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recipe');
      }

      const newRecipe = await response.json();
      setRecipes((prev) => [newRecipe, ...prev]);
    } catch (error) {
      console.error('Error generating recipe:', error);
      alert('Failed to generate recipe. Please check your Gemini API key.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearch={handleSearch}
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Generate Recipe Button */}
        <div className="mb-8 flex justify-center">
          <button
            onClick={() => generateRecipe(selectedCategory)}
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-2"
          >
            <Sparkles className="h-6 w-6" />
            <span>
              {isGenerating ? 'Generating Recipe...' : 'Generate New Recipe with AI'}
            </span>
          </button>
        </div>

        {/* Welcome Message */}
        {showWelcome && recipes.length === 0 && !isGenerating && (
          <div className="text-center py-16">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Welcome to FoodieDelights!
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Your AI-powered recipe companion. Click the button above to generate
                delicious recipes using Google Gemini AI.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl mb-3">🤖</div>
                  <h3 className="font-bold text-lg mb-2">AI-Generated</h3>
                  <p className="text-gray-600 text-sm">
                    Every recipe is uniquely created by Google Gemini AI
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl mb-3">🎨</div>
                  <h3 className="font-bold text-lg mb-2">Beautiful Design</h3>
                  <p className="text-gray-600 text-sm">
                    Inspired by the best food blogs with modern UI
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-3xl mb-3">🔍</div>
                  <h3 className="font-bold text-lg mb-2">Easy Discovery</h3>
                  <p className="text-gray-600 text-sm">
                    Search and filter recipes by category instantly
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isGenerating && <LoadingSpinner />}

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        ) : (
          !isGenerating &&
          !showWelcome &&
          recipes.length > 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600">
                No recipes found. Try a different search or category.
              </p>
            </div>
          )
        )}

        {/* Recipe Count */}
        {recipes.length > 0 && (
          <div className="mt-8 text-center text-gray-600">
            Showing {filteredRecipes.length} of {recipes.length} recipes
          </div>
        )}
      </main>

      {/* Recipe Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}
