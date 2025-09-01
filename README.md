# Moonde's Collection - E-commerce Website

A beautiful, fully functional e-commerce website for fashion items including men's wear, women's wear, kids' wear, men's sneakers, and women's heels.

## 🌟 Features

### ✨ Design
- **Girly Aesthetic**: Beautiful purple and mint green color scheme (no pink as requested)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant hover effects and transitions without page shaking
- **Professional Typography**: Clean Poppins font throughout

### 🛒 E-commerce Functionality
- **Shopping Cart**: Fully functional cart with add/remove/quantity controls
- **Product Catalog**: 12 products per category with real images from free sources
- **Checkout Process**: Complete checkout flow with success notifications
- **Persistent Cart**: Cart contents saved in browser storage

### 🔐 User Authentication
- **Login System**: User login with form validation
- **Signup System**: User registration with terms acceptance
- **Session Management**: Login state persistence across pages
- **Dynamic UI**: Login/signup links hidden after user logs in

### 📱 Mobile Features
- **Hamburger Menu**: Smooth toggle navigation for mobile devices
- **Touch Friendly**: Optimized button sizes and interactions
- **Responsive Grid**: Adaptive layouts for all screen sizes

## 📁 File Structure

```
moondes_collection/
├── index.html              # Homepage
├── login.html              # Login page
├── signup.html             # Signup page
├── men.html                # Men's wear products
├── women.html              # Women's wear products
├── kids.html               # Kids' wear products
├── mens_shoes.html         # Men's sneakers
├── womens_heels.html       # Women's heels
├── style.css               # Main stylesheet
├── script.js               # JavaScript functionality
├── babs_collection_logo.png # Website logo
└── upload/search_images/   # Product images
```

## 🚀 Setup Instructions

1. **Extract Files**: Unzip the website files to your desired directory
2. **Open Website**: Open `index.html` in any modern web browser
3. **Local Server** (Optional): For best experience, serve files through a local web server

### Using a Local Server (Recommended)

**Option 1: Python**
```bash
# Navigate to website directory
cd moondes_collection

# Python 3
python -m http.server 8000

# Visit: http://localhost:8000
```

**Option 2: Node.js**
```bash
# Install serve globally
npm install -g serve

# Navigate to website directory and serve
cd moondes_collection
serve -s . -l 8000

# Visit: http://localhost:8000
```

## 🎯 How to Use

### For Customers
1. **Browse Products**: Navigate through different categories
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart icon to see your items
4. **Manage Cart**: Increase/decrease quantities or remove items
5. **Checkout**: Click checkout button (requires login)
6. **Create Account**: Use the signup page to register
7. **Login**: Use the login page to access your account

### For Developers
- **Responsive Testing**: Resize browser window to test mobile layout
- **Cart Persistence**: Cart contents are saved in localStorage
- **Form Validation**: Real-time validation on login/signup forms
- **Notifications**: Success/error messages for user actions

## 🎨 Color Scheme

- **Primary Purple**: #6b46c1
- **Mint Green**: #b8e6b8
- **Warm Accent**: #ffd6cc
- **Success Green**: #10b981
- **Warning Orange**: #f59e0b
- **Error Red**: #ef4444

## 📞 Contact Information

- **Email**: saraphina_mbowura19@gmail.com
- **Phone**: +233 57 870 8102

## 🔧 Technical Details

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with flexbox and grid layouts
- **Vanilla JavaScript**: No external dependencies
- **Font Awesome**: Icons for enhanced UI
- **Google Fonts**: Poppins font family
- **LocalStorage**: Client-side data persistence

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎉 Special Features

- **No Page Shaking**: Carefully designed hover effects
- **Smooth Transitions**: 0.3s ease transitions throughout
- **Keyboard Navigation**: Full keyboard accessibility
- **Loading States**: Visual feedback for user actions
- **Error Handling**: Graceful error messages
- **Mobile-First**: Responsive design approach

## 📝 Notes

- All product images are sourced from free online sources (Unsplash, Pexels)
- The website is fully functional for demonstration purposes
- Cart and user data persist in browser localStorage
- No backend server required for basic functionality

Enjoy your beautiful new e-commerce website! 🛍️✨

