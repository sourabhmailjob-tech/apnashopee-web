# PRD : Introduction 
# ApnaShopee-2.1 | Payment gateway | Checkout added

This project is ApnaShopee-Web, a full-featured e-commerce web application. It provides a modern and clean interface for customers to browse products, manage their shopping cart, and complete purchases. It also includes a comprehensive dashboard for administrators to manage the store's inventory, users, and promotions. The application is built with a focus on providing a secure, role-based experience for both customers and admins.
Based on the code, here are the features currently implemented:

# User Authentication: 
Secure sign-up and sign-in for users using email and password, powered by Firebase Authentication.

# Role-Based Authorization: 
The application distinguishes between regular users and admins. An admin role provides access to a protected administrative area.

# Admin Dashboard: 
A secure back-office for store management, which includes:
o	Statistical overview of products, low stock items, categories, and active promos.
o	Management tables for Products, Categories, Users, and Promo Codes.
o	The ability to grant or revoke admin privileges for any user.

# Product Catalog & Shop:
o	A main shop page (/shop) to display all products.
o	Functionality to search for products by name and filter by category.
o	A dedicated detail page for each product, showing images, description, price, and stock status.

# Shopping Cart:
o	A fully client-side cart where users can add/remove items and update quantities.
o	The cart persists even if the user closes the browser, using local storage.
o	Real-time calculation of subtotal, discounts, and total value.

# Promo Code System:
o	Users can apply discount codes to their cart.
o	The system supports both percentage-based and flat-rate discounts and validates them against minimum order values and expiry dates.

# Multi-Step Checkout Process:
o	A guided checkout flow with breadcrumbs (Shipping -> Payment -> Done).
o	Handles both guest users and logged-in users.
o	Collects shipping address and allows users to select a shipping method.

# Secure Payment Integration:
o	A dedicated payment page that integrates with Stripe for secure transactions.
o	Includes options for credit cards as well as Apple Pay, Google Pay, and PayPal.

# Order Confirmation: 
A "Thank You" page is shown to the user upon successful order placement.
The application is built using a modern and powerful set of technologies:
•	Framework: Next.js (using the App Router).
•	Language: TypeScript.
•	Styling: Tailwind CSS for utility-first styling, along with ShadCN/UI for a pre-built, accessible component library.

# Backend & Database: 
Firebase is used for the backend services:
o	Firestore: As the NoSQL database for storing product, user, and order data.
o	Firebase Authentication: For managing user sign-up and login.
•	State Management: A combination of React Hooks (useState, useEffect) and React Context API for global state like the shopping cart (CartProvider).
•	Form Handling: React Hook Form is used for managing complex forms, like in the checkout process.

# AI/Generative AI: 
Genkit is integrated, likely for future AI-powered features, although it's not being used for any core e-commerce logic at the moment.

# Icons: 
Lucide React for a consistent and clean icon set.
It's a very solid and scalable foundation for an e-commerce platform!


