# 🍔 FoodExpress — Food Delivery System

A modern, responsive food delivery web application where users can browse restaurants, explore food items, manage a shopping cart, and place orders — built as part of the Sqrock IT Solutions Web Development Internship (Phase 2).

## 🚀 Features

- **Homepage** with hero banner, categories, popular restaurants, and featured items
- **Restaurant Listing** with search, cuisine filter, and rating/name sort
- **Food Menu** with search, category tabs, price range filter, and sorting
- **Cart System** — add, remove, update quantity, dynamic total (built with React Context API)
- **Checkout Form** with client-side validation (name, phone, address)
- **Order Confirmation** page showing full order summary
- **Fully Responsive** — works on mobile, tablet, and desktop
- **Sticky Navbar** with active-route highlighting and mobile hamburger menu

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend Library | React 19 (Vite) |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM v7 |
| State Management | React Context API |
| Icons | lucide-react, react-icons |

## 📁 Folder Structure

```
food-delivery-system/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── FoodCard.jsx
│   │   └── Cart/
│   │       └── CartItem.jsx
│   ├── pages/             # Route-level page components
│   │   ├── Home.jsx
│   │   ├── Restaurants.jsx
│   │   ├── Menu.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── OrderConfirmation.jsx
│   ├── context/
│   │   └── CartContext.jsx   # Global cart state (Context API)
│   ├── data/                  # Static JSON data (simulates a database)
│   │   ├── restaurants.json
│   │   └── foodItems.json
│   ├── utils/
│   │   └── validation.js      # Form validation logic
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## 💻 Installation & Setup

1. **Clone or extract the project**
   ```bash
   cd food-delivery-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

## 🖥️ Usage

- Browse restaurants and food items from the Home page or dedicated listing pages
- Use the search bar and filters to narrow down results
- Click **Add** on any food item to add it to your cart
- View and adjust your cart from the cart icon in the navbar
- Proceed to checkout, fill in delivery details, and place your order
- View your order confirmation with full order summary

## 🔮 Future Improvements

- Connect to a real backend (Node.js/Express + MongoDB) for persistent data
- User authentication (login/signup)
- Real payment gateway integration
- Order tracking and order history
- Restaurant detail pages with individual menus
- Admin dashboard for managing restaurants and orders

## 👤 Author

Built as part of the **Sqrock IT Solutions Web Development Internship — Phase 2**.

## 📄 License

This project is open source and available for educational and portfolio use.

## 🙏 Acknowledgements

- Sqrock IT Solutions for the project brief and mentorship structure
- [Lucide Icons](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons) for iconography
- [Picsum Photos](https://picsum.photos) for placeholder images
