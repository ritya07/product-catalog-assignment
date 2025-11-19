# 📦 Product Catalog Assignment  
A modern, responsive product catalog built with **Angular 20**, featuring search functionality, animated UI components, modal product details, Cypress E2E tests, and unit testing.

---

## 🚀 Features

### ✅ Product Listing
- Displays a list of products from `products.json`
- Clean card layout using TailwindCSS
- Smooth animations (Animate.css)

### 🔍 Search Functionality
- Real-time product filtering
- Case-insensitive search

### 🪟 Product Details Modal
- Opens on card click
- Shows image, name, price, description
- Includes close button with animation

### 🧩 Angular Architecture
- Standalone components (Angular 20)
- Product Service
- Product Interface
- Proper data binding

---

## 🧪 Testing

### 🔵 Unit Tests (Jasmine + Karma)
- Component creation
- Service returns products
- Search filter logic
- Modal open/close behavior

### 🟢 Cypress E2E Tests
Located in `cypress/e2e/product.cy.js`  
Tests:
- Product count
- Search functionality
- Modal details
- Close button

---

## 🛠️ Technologies Used
- Angular 20
- TailwindCSS
- Animate.css
- TypeScript
- Cypress
- Jasmine / Karma
- Node.js 22

---

## 📁 Project Structure

product-catalog/
├── src/
│ ├── app/
│ │ ├── app.component.ts
│ │ ├── app.component.html
│ │ ├── product.service.ts
│ │ └── product.ts
│ ├── assets/
│ │ ├── products.json
│ │ └── images/
│ └── styles.css
├── cypress/
├── angular.json
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md


---

## ▶️ How to Run the Project

1. Install dependencies:

npm install

then

npm start

then

click on http://localhost:4200/
