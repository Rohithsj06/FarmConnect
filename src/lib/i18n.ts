
export type Lang = 'en' | 'kn';

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.marketPrices': 'Market Prices',
    'nav.markets': 'Nearby Markets',
    'nav.farmers': 'Our Farmers',
    'nav.weather': 'Weather',
    'nav.govtSchemes': 'Govt. Schemes',
    'nav.cropCalendar': 'Crop Calendar',
    'nav.favourites': 'Favourites',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    'nav.help': 'Help',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.dashboard': 'My Dashboard',
    'nav.logout': 'Logout',
    'nav.admin': 'Admin Panel',
    'brand.tagline': 'Local Farmer Market Information System',

    // Product Categories
    'category.Vegetables': 'Vegetables',
    'category.Fruits': 'Fruits',
    'category.Grains': 'Grains',
    'category.Pulses': 'Pulses',
    'category.Dairy': 'Dairy',
    'category.Spices': 'Spices',
    'category.Flowers': 'Flowers',
    'category.Other': 'Other',

    // Home Page
    'home.hero.badge': 'Farm to table, directly from your local farmers',
    'home.hero.title': 'Fresh Produce, Fair Prices, Direct from Farmers',
    'home.hero.subtitle':
      'FarmConnect links farmers and buyers in your district. No middlemen, honest market prices, and complete transparency.',
    'home.hero.cta': 'Browse Products',
    'home.hero.cta2': 'Join as a Farmer',
    'home.stats.farmers': 'Registered Farmers',
    'home.stats.products': 'Products Listed',
    'home.stats.markets': 'Local Markets',
    'home.how.title': 'How FarmConnect Works',
    'home.how.step1.title': 'Farmers Register',
    'home.how.step1.desc':
      'Farmers create an account and list their produce with photos, prices per kg and quantity available.',
    'home.how.step2.title': 'Customers Browse',
    'home.how.step2.desc':
      'Customers search and compare products from nearby farms with transparent per-kilo pricing.',
    'home.how.step3.title': 'Direct Contact',
    'home.how.step3.desc':
      'Buyers reach farmers directly using contact details shared with consent. No commission, no middlemen.',
    'home.cta.title': 'Are you a farmer? Start selling direct today.',
    'home.cta.subtitle':
      'Create your free account and list your harvest in minutes.',
    'home.cta.button': 'Register Now',

    // Authentication
    'auth.login.title': 'Welcome Back',
    'auth.login.subtitle': 'Sign in to your FarmConnect account',
    'auth.register.title': 'Create Your Account',
    'auth.register.subtitle':
      'Join as a farmer or customer in under a minute',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.fullName': 'Full Name',
    'auth.phone': 'Phone Number',
    'auth.location': 'Village / Town',
    'auth.farmName': 'Farm Name',
    'auth.role': 'I am a',
    'auth.role.farmer': 'Farmer',
    'auth.role.customer': 'Customer',
    'auth.login.btn': 'Sign In',
    'auth.register.btn': 'Create Account',
    'auth.noAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',
    'auth.farmerNote':
      'Farmers can add a farm name and list produce after signing in.',
    'auth.signInError': 'Invalid email or password.',
    'auth.signUpError':
      'Could not create the account. The email may already be registered.',

    // Farmer Dashboard
    'farmer.title': 'Farmer Dashboard',
    'farmer.welcome': 'Welcome back',
    'farmer.myProducts': 'My Products',
    'farmer.addProduct': 'Add Product',
    'farmer.editProduct': 'Edit Product',
    'farmer.productName': 'Product Name',
    'farmer.category': 'Category',
    'farmer.pricePerKg': 'Price per kg (₹)',
    'farmer.quantity': 'Quantity available (kg)',
    'farmer.imageUrl': 'Image URL (optional)',
    'farmer.image': 'Product Photo',
    'farmer.uploadImage': 'Choose from Gallery',
    'farmer.takePhoto': 'Take Photo',
    'farmer.removeImage': 'Remove image',
    'farmer.uploading': 'Uploading...',
    'farmer.imageHint':
      'JPG, PNG, WebP or GIF up to 5 MB. You can also paste an image link below instead.',
    'farmer.description': 'Description (optional)',
    'farmer.location': 'Location',
    'farmer.available': 'Available for sale',
    'farmer.save': 'Save Product',
    'farmer.cancel': 'Cancel',
    'farmer.delete': 'Delete',
    'farmer.edit': 'Edit',
    'farmer.confirmDelete':
      'Delete this product? This cannot be undone.',
    'farmer.empty':
      'You have not listed any products yet. Add your first product to start selling.',
    'farmer.inquiries':
      'Customers can contact you using your profile contact details.',
    'farmer.consent':
      'Show my contact details (phone and email) on my public profile',
    'farmer.consentHelp':
      'You control this. Nothing is shown to buyers until you allow it.',
    'farmer.profile': 'My Profile',
    'farmer.profileSaved': 'Profile updated.',

    // Customer Products
    'customer.title': 'Browse Fresh Produce',
    'customer.search': 'Search products...',
    'customer.allCategories': 'All Categories',
    'customer.results': 'products found',
    'customer.empty':
      'No products match your search. Try a different keyword or category.',
    'customer.contact': 'Contact Farmer',
    'customer.inStock': 'In stock',
    'customer.outOfStock': 'Out of stock',
    'customer.perKg': '/ kg',

    // Markets
    'markets.title': 'Local Markets & Prices',
    'markets.subtitle':
      "Find a market near you and check today's commodity prices.",
    'markets.all': 'All Districts',
    'markets.schedule': 'Schedule',
    'markets.prices.title': "Today's Market Prices",
    'markets.prices.commodity': 'Commodity',
    'markets.prices.min': 'Min',
    'markets.prices.max': 'Max',
    'markets.prices.avg': 'Average',
    'markets.prices.market': 'Market',
    'markets.prices.date': 'Date',
    'markets.empty': 'No markets found.',

    // Farmers Page
    'farmers.title': 'Our Farmers',
    'farmers.subtitle':
      'Local farmers who chose to share their contact details publicly. Listed only with their consent.',
    'farmers.empty':
      'No farmers have published their contact details yet.',
    'farmers.consentNote':
      'Contact details appear here only when a farmer enables the consent option in their dashboard.',

    // About Page
    'about.title': 'About FarmConnect',
    'about.mission.title': 'Our Mission',
    'about.mission.body':
      'FarmConnect is an engineering community project that builds a simple, transparent bridge between the people who grow our food and the people who eat it. We want every farmer to earn a fair price and every family to buy fresh produce with confidence.',
    'about.why.title': 'Why It Matters',
    'about.why.1':
      'Farmers often receive only a fraction of the final retail price due to long supply chains.',
    'about.why.2':
      'Customers rarely know where their food comes from or who grew it.',
    'about.why.3':
      'Market price information is scattered, outdated or hard to reach.',
    'about.how.title': 'What We Do',
    'about.how.1':
      'Give farmers a free digital storefront with photos and honest per-kilo pricing.',
    'about.how.2':
      'Publish daily local market prices so nobody trades blind.',
    'about.how.3':
      'Share farmer contact details only with explicit consent — privacy by design.',
    'about.tech.title': 'Technology',
    'about.tech.body':
      'Built with React, TypeScript and Tailwind CSS on the frontend, powered by Supabase for the database, authentication and row-level security. The interface supports English and Kannada and works on any device.',

    // Contact Page
    'contact.title': 'Contact Us',
    'contact.subtitle':
      'Questions, feedback or partnership ideas — we would love to hear from you.',
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.success':
      'Thank you! Your message has been received.',
    'contact.error':
      'Something went wrong. Please try again.',
    'contact.office': 'Office',
    'contact.officeAddress':
      'Department of Agricultre, Acharya Farming, Karnataka, India',

    // Help Page
    'help.title': 'Help Center',
    'help.subtitle': 'Quick answers to common questions.',
    'help.q1': 'How do I register as a farmer?',
    'help.a1':
      'Click Register, choose "Farmer", fill in your name, village and phone number, then create the account. Once signed in you can list products from your dashboard.',
    'help.q2': 'How do I list a product?',
    'help.a2':
      'Sign in as a farmer, open My Dashboard, click Add Product, and enter the product name, category, price per kg, quantity and location. Adding a photo URL helps buyers.',
    'help.q3': 'How do customers buy?',
    'help.a3':
      'Browse or search products, then contact the farmer directly using the details they chose to share. FarmConnect does not take any commission.',
    'help.q4': 'Who can see my phone number?',
    'help.a4':
      'Nobody by default. Your contact details appear publicly only if you switch on "Show my contact details" in your dashboard. You can turn it off at any time.',
    'help.q5': 'Are market prices live?',
    'help.a5':
      'Administrators update prices regularly from local market yards. Always confirm the final price with the farmer or market before trading.',
    'help.q6': 'I forgot my password. What now?',
    'help.a6':
      'For this college demonstration build, contact the administrator to reset your account, or register again with a different email.',

    // Admin Dashboard
    'admin.title': 'Administrator Dashboard',
    'admin.tab.farmers': 'Farmers',
    'admin.tab.customers': 'Customers',
    'admin.tab.products': 'Products',
    'admin.tab.markets': 'Markets',
    'admin.tab.prices': 'Market Prices',
    'admin.tab.messages': 'Messages',
    'admin.farmers.empty': 'No farmers registered yet.',
    'admin.customers.empty': 'No customers registered yet.',
    'admin.products.empty': 'No products listed yet.',
    'admin.markets.add': 'Add Market',
    'admin.prices.add': 'Add Price',
    'admin.messages.empty': 'No messages yet.',
    'admin.name': 'Name',
    'admin.email': 'Email',
    'admin.phone': 'Phone',
    'admin.locationCol': 'Location',
    'admin.actions': 'Actions',
    'admin.active': 'Active',
    'admin.suspended': 'Suspended',
    'admin.suspend': 'Suspend',
    'admin.activate': 'Activate',
    'admin.contact': 'Contact',
    'admin.market': 'Market',
    'admin.commodity': 'Commodity',
    'admin.avg': 'Avg Price',
    'admin.read': 'Read',
    'admin.unread': 'Unread',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'Something went wrong. Please try again.',
    'common.save': 'Save',
    'common.close': 'Close',
    'common.required': 'Required field',

    // Footer
    'footer.about':
      'FarmConnect — a community engineering project connecting local farmers directly with customers.',
    'footer.quickLinks': 'Quick Links',
    'footer.contactInfo': 'Contact',
    'footer.rights': 'All rights reserved.',
  },

  kn: {
    'nav.home': 'ಮುಖಪುಟ',
    'nav.products': 'ಉತ್ಪನ್ನಗಳು',
    'nav.marketPrices': 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    'nav.markets': 'ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಗಳು',
    'nav.farmers': 'ನಮ್ಮ ರೈತರು',
    'nav.weather': 'ಹವಾಮಾನ',
    'nav.govtSchemes': 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    'nav.cropCalendar': 'ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್',
    'nav.favourites': 'ನೆಚ್ಚಿನವುಗಳು',
    'nav.about': 'ನಮ್ಮ ಬಗ್ಗೆ',
    'nav.contact': 'ಸಂಪರ್ಕಿಸಿ',
    'nav.help': 'ಸಹಾಯ',
    'nav.login': 'ಲಾಗಿನ್',
    'nav.register': 'ನೋಂದಣಿ',
    'nav.dashboard': 'ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'nav.logout': 'ಲಾಗ್ ಔಟ್',
    'nav.admin': 'ನಿರ್ವಾಹಕ ಫಲಕ',
    'brand.tagline': 'ಸ್ಥಳೀಯ ರೈತ ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ವ್ಯವಸ್ಥೆ',

    // Product Categories
    'category.Vegetables': 'ತರಕಾರಿಗಳು',
    'category.Fruits': 'ಹಣ್ಣುಗಳು',
    'category.Grains': 'ಧಾನ್ಯಗಳು',
    'category.Pulses': 'ಬೇಳೆಕಾಳುಗಳು',
    'category.Dairy': 'ಹಾಲು ಮತ್ತು ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು',
    'category.Spices': 'ಮಸಾಲೆ ಪದಾರ್ಥಗಳು',
    'category.Flowers': 'ಹೂವುಗಳು',
    'category.Other': 'ಇತರೆ',

    // Home Page
    'home.hero.badge': 'ನೇರವಾಗಿ ಸ್ಥಳೀಯ ರೈತರಿಂದ ನಿಮ್ಮ ಮನೆಗೆ',
    'home.hero.title':
      'ತಾಜಾ ಉತ್ಪನ್ನಗಳು, ನ್ಯಾಯಯುತ ಬೆಲೆ, ನೇರವಾಗಿ ರೈತರಿಂದ',
    'home.hero.subtitle':
      'ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ರೈತರು ಮತ್ತು ಗ್ರಾಹಕರನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ. ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ, ನ್ಯಾಯಯುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಸಂಪೂರ್ಣ ಪಾರದರ್ಶಕತೆ.',
    'home.hero.cta': 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
    'home.hero.cta2': 'ರೈತರಾಗಿ ಸೇರಿ',
    'home.stats.farmers': 'ನೋಂದಾಯಿತ ರೈತರು',
    'home.stats.products': 'ಪಟ್ಟಿ ಮಾಡಿದ ಉತ್ಪನ್ನಗಳು',
    'home.stats.markets': 'ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಗಳು',
    'home.how.title': 'ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    'home.how.step1.title': 'ರೈತರು ನೋಂದಣಿ ಮಾಡುತ್ತಾರೆ',
    'home.how.step1.desc':
      'ರೈತರು ಖಾತೆ ತೆರೆದು, ಫೋಟೋ, ಕೆಜಿ ಬೆಲೆ ಮತ್ತು ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣದೊಂದಿಗೆ ತಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತಾರೆ.',
    'home.how.step2.title': 'ಗ್ರಾಹಕರು ವೀಕ್ಷಿಸುತ್ತಾರೆ',
    'home.how.step2.desc':
      'ಗ್ರಾಹಕರು ಹತ್ತಿರದ ಹೊಲಗಳ ಉತ್ಪನ್ನಗಳನ್ನು ಪಾರದರ್ಶಕ ಬೆಲೆಯೊಂದಿಗೆ ಹುಡುಕಿ ಹೋಲಿಸಬಹುದು.',
    'home.how.step3.title': 'ನೇರ ಸಂಪರ್ಕ',
    'home.how.step3.desc':
      'ಸಮ್ಮತಿಯೊಂದಿಗೆ ಹಂಚಿದ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ ಖರೀದಿದಾರರು ನೇರವಾಗಿ ರೈತರನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು. ಯಾವುದೇ ಕಮಿಷನ್ ಅಥವಾ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ.',
    'home.cta.title':
      'ನೀವು ರೈತರೇ? ಇಂದೇ ನೇರವಾಗಿ ಮಾರಾಟ ಪ್ರಾರಂಭಿಸಿ.',
    'home.cta.subtitle':
      'ನಿಮ್ಮ ಉಚಿತ ಖಾತೆಯನ್ನು ತೆರೆದು ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ.',
    'home.cta.button': 'ಈಗ ನೋಂದಾಯಿಸಿ',

    // Authentication
    'auth.login.title': 'ಸ್ವಾಗತ',
    'auth.login.subtitle':
      'ನಿಮ್ಮ ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    'auth.register.title': 'ನಿಮ್ಮ ಖಾತೆ ತೆರೆಯಿರಿ',
    'auth.register.subtitle':
      'ಒಂದು ನಿಮಿಷದಲ್ಲಿ ರೈತ ಅಥವಾ ಗ್ರಾಹಕರಾಗಿ ಸೇರಿ',
    'auth.email': 'ಇಮೇಲ್ ವಿಳಾಸ',
    'auth.password': 'ಪಾಸ್‌ವರ್ಡ್',
    'auth.fullName': 'ಪೂರ್ಣ ಹೆಸರು',
    'auth.phone': 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    'auth.location': 'ಹಳ್ಳಿ / ಪಟ್ಟಣ',
    'auth.farmName': 'ಕೃಷಿ ಕ್ಷೇತ್ರದ ಹೆಸರು',
    'auth.role': 'ನಾನು ಒಬ್ಬ',
    'auth.role.farmer': 'ರೈತ',
    'auth.role.customer': 'ಗ್ರಾಹಕ',
    'auth.login.btn': 'ಸೈನ್ ಇನ್',
    'auth.register.btn': 'ಖಾತೆ ತೆರೆಯಿರಿ',
    'auth.noAccount': 'ಖಾತೆ ಇಲ್ಲವೇ?',
    'auth.haveAccount': 'ಖಾತೆ ಇದೆಯೇ?',
    'auth.farmerNote':
      'ರೈತರು ಸೈನ್ ಇನ್ ನಂತರ ಕೃಷಿ ಕ್ಷೇತ್ರದ ಹೆಸರು ಸೇರಿಸಿ ಉತ್ಪನ್ನ ಪಟ್ಟಿ ಮಾಡಬಹುದು.',
    'auth.signInError': 'ತಪ್ಪಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.',
    'auth.signUpError':
      'ಖಾತೆ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿರಬಹುದು.',

    // Farmer Dashboard
    'farmer.title': 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'farmer.welcome': 'ಮತ್ತೆ ಸ್ವಾಗತ',
    'farmer.myProducts': 'ನನ್ನ ಉತ್ಪನ್ನಗಳು',
    'farmer.addProduct': 'ಉತ್ಪನ್ನ ಸೇರಿಸಿ',
    'farmer.editProduct': 'ಉತ್ಪನ್ನ ಸಂಪಾದಿಸಿ',
    'farmer.productName': 'ಉತ್ಪನ್ನದ ಹೆಸರು',
    'farmer.category': 'ವರ್ಗ',
    'farmer.pricePerKg': 'ಪ್ರತಿ ಕೆಜಿಗೆ ಬೆಲೆ (₹)',
    'farmer.quantity': 'ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ (ಕೆಜಿ)',
    'farmer.imageUrl': 'ಚಿತ್ರ URL (ಐಚ್ಛಿಕ)',
    'farmer.image': 'ಉತ್ಪನ್ನದ ಫೋಟೋ',
    'farmer.uploadImage': 'ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ',
    'farmer.takePhoto': 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
    'farmer.removeImage': 'ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ',
    'farmer.uploading': 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    'farmer.imageHint':
      'JPG, PNG, WebP ಅಥವಾ GIF, ಗರಿಷ್ಠ 5 MB. ಬದಲಾಗಿ ಕೆಳಗೆ ಚಿತ್ರ ಲಿಂಕ್ ಅಂಟಿಸಬಹುದು.',
    'farmer.description': 'ವಿವರಣೆ (ಐಚ್ಛಿಕ)',
    'farmer.location': 'ಸ್ಥಳ',
    'farmer.available': 'ಮಾರಾಟಕ್ಕೆ ಲಭ್ಯವಿದೆ',
    'farmer.save': 'ಉತ್ಪನ್ನ ಉಳಿಸಿ',
    'farmer.cancel': 'ರದ್ದು ಮಾಡಿ',
    'farmer.delete': 'ಅಳಿಸಿ',
    'farmer.edit': 'ಸಂಪಾದಿಸಿ',
    'farmer.confirmDelete':
      'ಈ ಉತ್ಪನ್ನವನ್ನು ಅಳಿಸಬೇಕೆ? ಅಳಿಸಿದ ನಂತರ ಇದನ್ನು ಮರುಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    'farmer.empty':
      'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನ ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ. ಮಾರಾಟ ಪ್ರಾರಂಭಿಸಲು ಮೊದಲ ಉತ್ಪನ್ನ ಸೇರಿಸಿ.',
    'farmer.inquiries':
      'ಗ್ರಾಹಕರು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.',
    'farmer.consent':
      'ನನ್ನ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು (ದೂರವಾಣಿ ಮತ್ತು ಇಮೇಲ್) ಸಾರ್ವಜನಿಕ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ತೋರಿಸಿ',
    'farmer.consentHelp':
      'ಇದು ನಿಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿದೆ. ನೀವು ಅನುಮತಿಸುವವರೆಗೆ ಯಾವುದೂ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.',
    'farmer.profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    'farmer.profileSaved': 'ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ.',

    // Customer Products
    'customer.title': 'ತಾಜಾ ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
    'customer.search': 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...',
    'customer.allCategories': 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    'customer.results': 'ಉತ್ಪನ್ನಗಳು ಸಿಕ್ಕಿವೆ',
    'customer.empty':
      'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಉತ್ಪನ್ನ ಸಿಕ್ಕಿಲ್ಲ. ಬೇರೆ ಪದ ಅಥವಾ ವರ್ಗ ಪ್ರಯತ್ನಿಸಿ.',
    'customer.contact': 'ರೈತರನ್ನು ಸಂಪರ್ಕಿಸಿ',
    'customer.inStock': 'ಲಭ್ಯವಿದೆ',
    'customer.outOfStock': 'ಲಭ್ಯವಿಲ್ಲ',
    'customer.perKg': '/ ಕೆಜಿ',

    // Markets
    'markets.title': 'ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಬೆಲೆಗಳು',
    'markets.subtitle':
      'ನಿಮ್ಮ ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ ಹುಡುಕಿ ಮತ್ತು ಇಂದಿನ ಬೆಲೆಗಳನ್ನು ನೋಡಿ.',
    'markets.all': 'ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು',
    'markets.schedule': 'ವೇಳಾಪಟ್ಟಿ',
    'markets.prices.title': 'ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    'markets.prices.commodity': 'ಸರಕು',
    'markets.prices.min': 'ಕನಿಷ್ಠ',
    'markets.prices.max': 'ಗರಿಷ್ಠ',
    'markets.prices.avg': 'ಸರಾಸರಿ',
    'markets.prices.market': 'ಮಾರುಕಟ್ಟೆ',
    'markets.prices.date': 'ದಿನಾಂಕ',
    'markets.empty': 'ಮಾರುಕಟ್ಟೆ ಸಿಕ್ಕಿಲ್ಲ.',

    // Farmers Page
    'farmers.title': 'ನಮ್ಮ ರೈತರು',
    'farmers.subtitle':
      'ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲು ಒಪ್ಪಿದ ಸ್ಥಳೀಯ ರೈತರು. ಅವರ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಮಾತ್ರ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ.',
    'farmers.empty':
      'ಇನ್ನೂ ಯಾವುದೇ ರೈತರು ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಪ್ರಕಟಿಸಿಲ್ಲ.',
    'farmers.consentNote':
      'ರೈತರು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಸಮ್ಮತಿ ಆಯ್ಕೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿದಾಗ ಮಾತ್ರ ಸಂಪರ್ಕ ವಿವರಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',

    // About Page
    'about.title': 'ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಬಗ್ಗೆ',
    'about.mission.title': 'ನಮ್ಮ ಉದ್ದೇಶ',
    'about.mission.body':
      'ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಒಂದು ಎಂಜಿನಿಯರಿಂಗ್ ಸಮುದಾಯ ಯೋಜನೆಯಾಗಿದ್ದು, ನಮ್ಮ ಆಹಾರವನ್ನು ಬೆಳೆಯುವವರು ಮತ್ತು ಸೇವಿಸುವವರ ನಡುವೆ ಸರಳ, ಪಾರದರ್ಶಕ ಸೇತುವೆಯನ್ನು ನಿರ್ಮಿಸುತ್ತದೆ. ಪ್ರತಿ ರೈತರಿಗೆ ನ್ಯಾಯಯುತ ಬೆಲೆ ಮತ್ತು ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ತಾಜಾ ಉತ್ಪನ್ನ ಸಿಗಬೇಕು.',
    'about.why.title': 'ಏಕೆ ಮುಖ್ಯ',
    'about.why.1':
      'ಉದ್ದವಾದ ಪೂರೈಕೆ ಸರಪಳಿಯಿಂದ ರೈತರಿಗೆ ಅಂತಿಮ ಚಿಲ್ಲರೆ ಬೆಲೆಯ ಭಾಗ ಮಾತ್ರ ಸಿಗುತ್ತದೆ.',
    'about.why.2':
      'ಆಹಾರ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ, ಯಾರು ಬೆಳೆದರು ಎಂದು ಗ್ರಾಹಕರಿಗೆ ಗೊತ್ತಿರುವುದಿಲ್ಲ.',
    'about.why.3':
      'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮಾಹಿತಿ ಚದುರಿದೆ, ಹಳೆಯದು ಅಥವಾ ತಲುಪಲು ಕಷ್ಟ.',
    'about.how.title': 'ನಾವು ಏನು ಮಾಡುತ್ತೇವೆ',
    'about.how.1':
      'ಫೋಟೋ ಮತ್ತು ನ್ಯಾಯಯುತ ಕೆಜಿ ಬೆಲೆಯೊಂದಿಗೆ ರೈತರಿಗೆ ಉಚಿತ ಡಿಜಿಟಲ್ ಅಂಗಡಿ ನೀಡುತ್ತೇವೆ.',
    'about.how.2':
      'ದೈನಂದಿನ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪ್ರಕಟಿಸುತ್ತೇವೆ.',
    'about.how.3':
      'ರೈತರ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಅವರ ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತೇವೆ — ಗೋಪ್ಯತೆಗೆ ಆದ್ಯತೆ.',
    'about.tech.title': 'ತಂತ್ರಜ್ಞಾನ',
    'about.tech.body':
      'ರಿಯಾಕ್ಟ್, ಟೈಪ್‌ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತು ಟೈಲ್‌ವಿಂಡ್ ಸಿಎಸ್‌ಎಸ್ ಮುಂಭಾಗದಲ್ಲಿ, ಡೇಟಾಬೇಸ್, ದೃಢೀಕರಣ ಮತ್ತು ಸಾಲು-ಮಟ್ಟದ ಭದ್ರತೆಗಾಗಿ ಸುಪಾಬೇಸ್ ಬಳಸಿ ನಿರ್ಮಿಸಲಾಗಿದೆ. ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಬೆಂಬಲವಿದೆ.',

    // Contact Page
    'contact.title': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
    'contact.subtitle':
      'ಪ್ರಶ್ನೆಗಳು, ಪ್ರತಿಕ್ರಿಯೆ ಅಥವಾ ಸಹಯೋಗ — ನಿಮ್ಮಿಂದ ಕೇಳಲು ಸಂತೋಷ.',
    'contact.name': 'ನಿಮ್ಮ ಹೆಸರು',
    'contact.email': 'ನಿಮ್ಮ ಇಮೇಲ್',
    'contact.subject': 'ವಿಷಯ',
    'contact.message': 'ಸಂದೇಶ',
    'contact.send': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
    'contact.success':
      'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಂದೇಶ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    'contact.error':
      'ಏನೋ ತೊಂದರೆಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'contact.office': 'ಕಚೇರಿ',
    'contact.officeAddress':
      'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ವಿಭಾಗ, ಎಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜು ಆವರಣ, ಕರ್ನಾಟಕ, ಭಾರತ',

    // Help Page
    'help.title': 'ಸಹಾಯ ಕೇಂದ್ರ',
    'help.subtitle': 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳ ತ್ವರಿತ ಉತ್ತರಗಳು.',
    'help.q1': 'ರೈತರಾಗಿ ಹೇಗೆ ನೋಂದಾಯಿಸುವುದು?',
    'help.a1':
      'ನೋಂದಣಿ ಒತ್ತಿ, "ರೈತ" ಆಯ್ಕೆ ಮಾಡಿ, ಹೆಸರು, ಹಳ್ಳಿ ಮತ್ತು ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಭರ್ತಿ ಮಾಡಿ. ಸೈನ್ ಇನ್ ನಂತರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಉತ್ಪನ್ನ ಪಟ್ಟಿ ಮಾಡಬಹುದು.',
    'help.q2': 'ಉತ್ಪನ್ನ ಹೇಗೆ ಪಟ್ಟಿ ಮಾಡುವುದು?',
    'help.a2':
      'ರೈತರಾಗಿ ಸೈನ್ ಇನ್ ಮಾಡಿ, ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆದು, ಉತ್ಪನ್ನ ಸೇರಿಸಿ ಒತ್ತಿ. ಹೆಸರು, ವರ್ಗ, ಕೆಜಿ ಬೆಲೆ, ಪ್ರಮಾಣ ಮತ್ತು ಸ್ಥಳ ನಮೂದಿಸಿ.',
    'help.q3': 'ಗ್ರಾಹಕರು ಹೇಗೆ ಖರೀದಿಸುತ್ತಾರೆ?',
    'help.a3':
      'ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಅಥವಾ ಹುಡುಕಿ, ನಂತರ ರೈತರು ಹಂಚಿದ ವಿವರಗಳ ಮೂಲಕ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ. ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ ಯಾವುದೇ ಕಮಿಷನ್ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.',
    'help.q4': 'ನನ್ನ ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಯಾರಿಗೆ ಗೋಚರಿಸುತ್ತದೆ?',
    'help.a4':
      'ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಯಾರಿಗೂ ಅಲ್ಲ. ನೀವು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ "ನನ್ನ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ತೋರಿಸಿ" ಸಕ್ರಿಯಗೊಳಿಸಿದರೆ ಮಾತ್ರ ಸಾರ್ವಜನಿಕವಾಗುತ್ತದೆ.',
    'help.q5': 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಲೈವ್ ಆಗಿದೆಯೇ?',
    'help.a5':
      'ನಿರ್ವಾಹಕರು ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ದರಗಳಿಂದ ನಿಯಮಿತವಾಗಿ ನವೀಕರಿಸುತ್ತಾರೆ. ವಹಿವಾಟಿಗೂ ಮೊದಲು ಅಂತಿಮ ಬೆಲೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    'help.q6': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೇನೆ. ಏನು ಮಾಡಬೇಕು?',
    'help.a6':
      'ಈ ಕಾಲೇಜು ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ, ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಬೇರೆ ಇಮೇಲ್‌ನಿಂದ ಮತ್ತೆ ನೋಂದಾಯಿಸಿ.',

    // Admin Dashboard
    'admin.title': 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'admin.tab.farmers': 'ರೈತರು',
    'admin.tab.customers': 'ಗ್ರಾಹಕರು',
    'admin.tab.products': 'ಉತ್ಪನ್ನಗಳು',
    'admin.tab.markets': 'ಮಾರುಕಟ್ಟೆಗಳು',
    'admin.tab.prices': 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    'admin.tab.messages': 'ಸಂದೇಶಗಳು',
    'admin.farmers.empty': 'ಇನ್ನೂ ರೈತರು ನೋಂದಾಯಿಸಿಲ್ಲ.',
    'admin.customers.empty': 'ಇನ್ನೂ ಗ್ರಾಹಕರು ನೋಂದಾಯಿಸಿಲ್ಲ.',
    'admin.products.empty': 'ಇನ್ನೂ ಉತ್ಪನ್ನಗಳು ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ.',
    'admin.markets.add': 'ಮಾರುಕಟ್ಟೆ ಸೇರಿಸಿ',
    'admin.prices.add': 'ಬೆಲೆ ಸೇರಿಸಿ',
    'admin.messages.empty': 'ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ.',
    'admin.name': 'ಹೆಸರು',
    'admin.email': 'ಇಮೇಲ್',
    'admin.phone': 'ದೂರವಾಣಿ',
    'admin.locationCol': 'ಸ್ಥಳ',
    'admin.actions': 'ಕ್ರಿಯೆಗಳು',
    'admin.active': 'ಸಕ್ರಿಯ',
    'admin.suspended': 'ನಿಷ್ಕ್ರಿಯ',
    'admin.suspend': 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
    'admin.activate': 'ಸಕ್ರಿಯಗೊಳಿಸಿ',
    'admin.contact': 'ಸಂಪರ್ಕ',
    'admin.market': 'ಮಾರುಕಟ್ಟೆ',
    'admin.commodity': 'ಸರಕು',
    'admin.avg': 'ಸರಾಸರಿ ಬೆಲೆ',
    'admin.read': 'ಓದಿದೆ',
    'admin.unread': 'ಓದಿಲ್ಲ',

    // Common
    'common.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    'common.error':
      'ಏನೋ ತೊಂದರೆಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'common.save': 'ಉಳಿಸಿ',
    'common.close': 'ಮುಚ್ಚಿ',
    'common.required': 'ಅಗತ್ಯ ಕ್ಷೇತ್ರ',

    // Footer
    'footer.about':
      'ಫಾರ್ಮ್‌ಕನೆಕ್ಟ್ — ಸ್ಥಳೀಯ ರೈತರನ್ನು ನೇರವಾಗಿ ಗ್ರಾಹಕರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುವ ಸಮುದಾಯ ಎಂಜಿನಿಯರಿಂಗ್ ಯೋಜನೆ.',
    'footer.quickLinks': 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
    'footer.contactInfo': 'ಸಂಪರ್ಕ',
    'footer.rights': 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
  },
};

// Translation Function
export function translate(lang: Lang, key: string): string {
  return translations[lang][key] ?? translations.en[key] ?? key;
}
