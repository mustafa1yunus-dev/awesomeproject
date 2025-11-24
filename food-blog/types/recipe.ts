export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  cookTime: string;
  servings: number;
  rating: number;
  ingredients: string[];
  instructions: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories?: number;
  dietaryTags?: string[];
}

export interface RecipeCategory {
  name: string;
  slug: string;
  icon: string;
}
