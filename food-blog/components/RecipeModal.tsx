'use client';

import { Recipe } from '@/types/recipe';
import { X, Clock, Users, Star, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export default function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  useEffect(() => {
    if (recipe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [recipe]);

  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 md:h-80 bg-gray-200">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <X className="h-6 w-6 text-gray-700" />
          </button>
          {/* Badges */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-purple-600 text-white">
              {recipe.category}
            </span>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                recipe.difficulty === 'Easy'
                  ? 'bg-green-500 text-white'
                  : recipe.difficulty === 'Medium'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-red-500 text-white'
              }`}
            >
              {recipe.difficulty}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Title and Rating */}
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {recipe.title}
            </h2>
            <p className="text-gray-600 text-lg mb-4">{recipe.description}</p>
            <div className="flex items-center space-x-1">
              <Star className="h-5 w-5 fill-purple-500 text-purple-500" />
              <span className="text-lg font-semibold text-gray-900">
                {recipe.rating.toFixed(1)}
              </span>
              <span className="text-gray-500">/ 5.0</span>
            </div>
          </div>

          {/* Meta Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-purple-50 rounded-xl mb-8">
            <div className="text-center">
              <Clock className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Cook Time</p>
              <p className="font-semibold text-gray-900">{recipe.cookTime}</p>
            </div>
            <div className="text-center">
              <Users className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Servings</p>
              <p className="font-semibold text-gray-900">{recipe.servings}</p>
            </div>
            {recipe.calories && (
              <div className="text-center">
                <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Calories</p>
                <p className="font-semibold text-gray-900">{recipe.calories}</p>
              </div>
            )}
            <div className="text-center">
              <Star className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Difficulty</p>
              <p className="font-semibold text-gray-900">{recipe.difficulty}</p>
            </div>
          </div>

          {/* Dietary Tags */}
          {recipe.dietaryTags && recipe.dietaryTags.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Dietary Info
              </h3>
              <div className="flex flex-wrap gap-2">
                {recipe.dietaryTags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ingredients
            </h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-start"
                >
                  <span className="inline-block w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Instructions
            </h3>
            <ol className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <li
                  key={index}
                  className="flex items-start"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold mr-4 flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 pt-1">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
