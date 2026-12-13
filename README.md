# 🍳 RecipeHub — Recipe Explorer

A modern, fully responsive recipe explorer built with Vanilla JavaScript and the DummyJSON Recipes API.

Discover delicious recipes, explore different cuisines, sort meals by various criteria and save your favorite dishes in a premium interface featuring Dark and Light Mode.

## 🌐 Live Demo

**[🚀 Launch RecipeHub](https://johnyisbackk.github.io/js-recipehub/)**

## 📸 Preview

![RecipeHub Dashboard Preview](./assets/preview.png)

---

## ✨ Features

### 🍽️ Recipe Explorer

- Dynamic recipe cards powered by DummyJSON API
- High-quality food images
- Cuisine categories
- Recipe ratings and review counts
- Preparation and cooking time
- Calories per serving
- Number of servings
- Color-coded difficulty indicators
- Dynamic recipe counter

### 🔍 Search & Filtering

- Real-time recipe search by name
- Cuisine filtering
- Favorites filtering
- Combined search, filtering and sorting
- Dynamic empty state

### 📊 Sorting Options

- Default order
- Highest rated
- Lowest rated
- Shortest preparation and cooking time
- Longest preparation and cooking time
- Lowest calories
- Highest calories
- Name A–Z

### ❤️ Favorites System

- Add and remove favorite recipes
- Dynamic favorite heart indicators
- Dedicated Favorites navigation
- Real-time favorites counter
- Persistent favorites using LocalStorage

### 🎨 User Interface

- Premium food-inspired design
- Dark and Light Mode
- Persistent theme preferences
- Orange ambient background glow
- Animated sticky glass navigation
- Glassmorphism elements
- Interactive recipe card hover effects
- Smooth scrolling
- Fully responsive desktop, tablet and mobile layouts

---

## 🛠️ Technologies Used

| Technology         | Purpose                                   |
| ------------------ | ----------------------------------------- |
| HTML5              | Semantic application structure            |
| CSS3               | Styling, animations and responsive design |
| Vanilla JavaScript | Application logic and interactivity       |
| Fetch API          | External recipe data                      |
| DummyJSON API      | Recipe database                           |
| LocalStorage       | Persistent user preferences               |
| Lucide Icons       | Interface icons                           |
| Google Fonts       | Inter, Playfair Display and Caveat        |
| Git & GitHub       | Version control                           |
| GitHub Pages       | Application deployment                    |

---

## 🌍 API Integration

RecipeHub retrieves recipe data from the DummyJSON Recipes API using a single asynchronous HTTP request.

**API endpoint:**

`https://dummyjson.com/recipes?limit=0`

All search, filtering, sorting and favorites functionality is handled directly on the client side using Vanilla JavaScript.

- No API key required
- No authentication required
- No backend required
- Asynchronous data loading
- Basic API error handling

Learn more: [DummyJSON Recipes Documentation](https://dummyjson.com/docs/recipes)

---

## 🧠 JavaScript Concepts

This project focuses on practicing fundamental JavaScript concepts and building a clean, reusable application structure.

- Variables and application state
- Arrays and objects
- DOM manipulation
- Dynamic HTML rendering
- Template literals
- Event listeners
- Event delegation
- Dataset attributes
- Conditional logic
- Ternary operators
- Spread operator
- Array methods: `filter()`, `sort()`, `forEach()`, `includes()` and `push()`
- Async/Await
- Fetch API
- JSON parsing
- LocalStorage
- Application initialization

---

## ⚙️ Application Architecture

RecipeHub follows a simple, centralized application flow:

**Fetch Data → State → Filter → Sort → Render → UI**

User interactions update the application state and trigger a centralized update function.

**User Interaction → Event Listener → Update State → Update Recipes**

### Main Functions

| Function             | Responsibility                              |
| -------------------- | ------------------------------------------- |
| `saveData()`         | Save user preferences                       |
| `loadData()`         | Restore saved data                          |
| `toggleTheme()`      | Switch between Dark and Light Mode          |
| `updateHeader()`     | Handle sticky header appearance             |
| `updateNavigation()` | Switch between recipe views                 |
| `fetchRecipes()`     | Retrieve recipe data                        |
| `createRecipeCard()` | Generate individual recipe cards            |
| `renderRecipes()`    | Render recipe collections                   |
| `filterRecipes()`    | Apply search and filtering                  |
| `sortRecipes()`      | Sort recipe collections                     |
| `toggleFavorite()`   | Manage favorite recipes                     |
| `updateRecipes()`    | Coordinate filtering, sorting and rendering |
| `initApp()`          | Initialize the application                  |

The application uses a single main rendering function and a centralized state management approach without external JavaScript frameworks.

---

## 💾 Persistent Data

RecipeHub uses LocalStorage to preserve user preferences between browser sessions.

The application stores:

- Favorite recipe IDs
- Active color theme

Saved preferences are restored automatically when the application initializes.

---

## 📱 Responsive Design

RecipeHub is designed to provide a consistent experience across multiple screen sizes.

- Large desktop displays
- Laptops
- Tablets
- Mobile devices
- Small mobile screens

The recipe grid, navigation, hero section and filtering controls adapt to the available screen width.

---

## 🚀 Getting Started

1. Clone the repository:

   `git clone https://github.com/JohnyIsBackk/js-recipehub.git`

2. Navigate to the project directory:

   `cd js-recipehub`

3. Open the project in Visual Studio Code.

4. Launch `index.html` using the Live Server extension.

No installation, API keys or additional configuration are required.

---

## 🎯 Learning Objectives

RecipeHub was created as a personal frontend development project focused on strengthening core Vanilla JavaScript skills.

The primary objectives were:

- Improve independent JavaScript problem-solving
- Understand application state and UI synchronization
- Practice reusable rendering patterns
- Strengthen filtering and sorting logic
- Work with external API data
- Build persistent user preferences
- Maintain clean and understandable code

As an additional learning exercise, the JavaScript implementation was rebuilt from scratch using the original version as an occasional reference.

---

## 🙏 Credits

- Recipe data and recipe images: [DummyJSON](https://dummyjson.com/)
- Icons: [Lucide](https://lucide.dev/)
- Typography: [Google Fonts](https://fonts.google.com/)
- Featured hero food image: AI-generated

RecipeHub is an educational portfolio project using sample recipe data.

---

## 👨‍💻 Author

**Samuel Jahn — Frontend Developer**

- 🌐 Portfolio: [samueljahn.sk](https://samueljahn.sk)
- 💻 GitHub: [JohnyIsBackk](https://github.com/JohnyIsBackk)
- 📄 [My Online CV](https://johnyisbackk.github.io/frontend-developer-cv/)

---

## 📄 License

This project is licensed under the MIT License.

See the [LICENSE](./LICENSE) file for more information.

---

⭐ If you like this project, feel free to give it a star!

**Built with passion for frontend development and continuous learning.**
