# FoodieDelights - AI-Powered Food Blog 🍳✨

A beautiful, modern food blog web application that generates unique recipes using Google Gemini AI. Inspired by the best food blogs with an impressive UI design.

![Food Blog Demo](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?style=for-the-badge&logo=google)

## ✨ Features

- 🤖 **AI-Generated Recipes**: Every recipe is uniquely created using Google Gemini AI
- 🎨 **Beautiful UI**: Modern, responsive design inspired by top food blogs like kirbiecravings.com
- 🔍 **Smart Search**: Search recipes by title, description, or category
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🏷️ **Category Filtering**: Browse recipes by categories (Breakfast, Lunch, Dinner, Desserts, etc.)
- ⭐ **Recipe Details**: View full recipes with ingredients, instructions, ratings, and dietary information
- 🎯 **Difficulty Levels**: Recipes marked as Easy, Medium, or Hard
- 📊 **Nutritional Info**: Calorie counts and dietary tags included

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (get one at [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd food-blog
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your environment variables:**

   Open `.env.local` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   You can get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

1. **Generate Recipes**: Click the "Generate New Recipe with AI" button to create a new recipe
2. **Browse by Category**: Use the navigation menu to filter recipes by category
3. **Search**: Use the search bar to find specific recipes
4. **View Details**: Click on any recipe card to see the full recipe with ingredients and instructions
5. **Explore**: Generate multiple recipes and build your collection!

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini AI
- **Icons**: Lucide React
- **Images**: Unsplash API (dynamic recipe images)

## 📁 Project Structure

```
food-blog/
├── app/
│   ├── api/
│   │   └── generate-recipe/
│   │       └── route.ts          # API endpoint for Gemini AI
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── components/
│   ├── Header.tsx                # Navigation and search
│   ├── RecipeCard.tsx            # Recipe card component
│   ├── RecipeModal.tsx           # Recipe detail modal
│   └── LoadingSpinner.tsx        # Loading animation
├── types/
│   └── recipe.ts                 # TypeScript interfaces
└── .env.local                    # Environment variables
```

## 🎨 Design Features

The UI is inspired by modern food blogs and includes:

- **Purple Accent Colors**: (#a180b8, #8863a5) for buttons and highlights
- **Clean Typography**: Using Geist Sans font for readability
- **High-Quality Images**: Dynamic food images from Unsplash
- **Smooth Animations**: Hover effects and transitions
- **Card-Based Layout**: Clean grid layout for recipe browsing
- **Custom Scrollbar**: Purple-themed scrollbar styling

## 🔧 Customization

### Change Color Theme

Edit `app/globals.css` and modify the purple color codes to your preference:

```css
::-webkit-scrollbar-thumb {
  background: #your-color;
}
```

Update the purple colors in components (search for `purple-600`, `purple-500`, etc.)

### Modify Categories

Edit the categories array in `components/Header.tsx`:

```typescript
const categories = [
  'All Recipes',
  'Your Category 1',
  'Your Category 2',
  // Add more categories
];
```

### Customize AI Prompts

Modify the prompt in `app/api/generate-recipe/route.ts` to change recipe generation behavior.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project to [Vercel](https://vercel.com)
3. Add your `GEMINI_API_KEY` environment variable in Vercel settings
4. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from [Kirbie's Cravings](https://kirbiecravings.com/)
- Powered by [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)

## 📧 Support

If you encounter any issues or have questions, please check:
- Google Gemini API documentation
- Next.js documentation
- Create an issue in the repository

---

Made with ❤️ and powered by AI
