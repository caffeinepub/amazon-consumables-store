# Amazon Consumables Store

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- A product catalog page showcasing consumables (household, personal care, food/grocery, office supplies) with product cards showing image, name, short description, price, and Amazon affiliate-style "Buy on Amazon" links
- A featured/hero section on the homepage with promotional banner and highlighted deals
- Category filter navigation (All, Household, Personal Care, Food & Grocery, Office Supplies)
- Product detail view (modal or page) with expanded description, features list, and CTA
- Shopping cart sidebar/panel to collect items before redirecting to Amazon
- A simple admin interface to manage products (add, edit, remove product listings with title, description, price, category, Amazon product URL, and image URL)
- Sample seed data with ~12 consumable products across categories

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Backend: Define `Product` type with id, title, description, price, category, amazonUrl, imageUrl fields. Implement CRUD operations: `addProduct`, `getProducts`, `getProductById`, `updateProduct`, `deleteProduct`. Seed with sample consumable products.
2. Frontend: Build homepage with hero banner and featured products. Add category filter tabs. Render product grid with cards. Add product detail modal with Amazon buy button. Add cart panel for wishlist/collection. Build admin page with product management form.
