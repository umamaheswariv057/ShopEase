SHOPEASE REACT E-COMMERCE DEMO

Features:
- Product listing
- Product search
- Category filter
- Sort by price and rating
- Pagination
- React Router single product page
- Responsive layout

HOW TO RUN:
1. Extract ecommerce-app.zip.
2. Open the extracted ecommerce-app folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: npm install
5. Run: npm run dev
6. Open the localhost URL shown in the terminal.

This is a frontend demo with sample product data. Product photos and Google Fonts require an internet connection. No real checkout/payment is connected.

GITHUB PAGES DEPLOYMENT:
- This project is configured for the repository URL:
  https://umamaheswariv057.github.io/ShopEase/
- Keep vite.config.js and .github/workflows/deploy.yml in the project root
  (the same folder as package.json).
- In GitHub repository Settings > Pages, set Source to GitHub Actions.
- Push/commit the project files to the main branch. The Deploy ShopEase
  workflow will build and publish the site.
