# Solaris Echo 🌍✈️

A modern, responsive travel guide website showcasing destinations, tours, and hotel accommodations with real-time database integration.

**Live Demo**: Available at [your-domain.com](https://your-domain.com) | **GitHub**: [Your Repository Link]

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Installation & Setup](#installation--setup)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Key Code Snippets](#key-code-snippets)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

**Solaris Echo** is a comprehensive travel guide platform designed to help users discover and explore travel destinations across Bali and beyond. The platform provides:

- **Destination Exploration**: Browse curated destinations with detailed information
- **Tour Packages**: Discover guided tours with pricing, duration, and amenities
- **Hotel Listings**: Find and compare accommodation options
- **Travel Blog**: Read travel stories and guides
- **Contact System**: Connect with travel advisors
- **Real-time Data**: Dynamic content powered by Supabase backend

### Target Audience
- Adventure travelers
- Budget-conscious backpackers
- Luxury travel enthusiasts
- Travel planners and groups

---

## ✨ Features

### Core Features
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
✅ **Dynamic Content Loading** - Real-time data from Supabase database  
✅ **Destination Carousel** - Interactive carousel with destination showcase  
✅ **Tour Grid Display** - Browse multiple tours with filters  
✅ **Hotel Directory** - Complete hotel listing with amenities  
✅ **Blog Section** - Travel guides and featured articles  
✅ **Contact Form** - Direct communication with platform  
✅ **Smooth Animations** - Parallax effects and smooth transitions  

### Technical Features
🔧 **RESTful API Integration** - Supabase backend for data management  
🔧 **Dynamic Content Injection** - HTML templates powered by database  
🔧 **Responsive Grid System** - Bootstrap-based layout  
🔧 **jQuery Enhancements** - Smooth interactions and effects  

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with Bootstrap framework
- **JavaScript (jQuery)** - Interactive features and animations
- **Bootstrap 4** - Responsive grid and components

### Backend & Database
- **Supabase** - PostgreSQL database + Real-time API
- **Supabase JavaScript Client** - SDK for database queries

### External Libraries
- **Owl Carousel** - Image carousel functionality
- **Magnific Popup** - Lightbox image viewer
- **Animate.css** - CSS animations
- **jQuery Plugins**:
  - jQuery Stellar - Parallax effects
  - jQuery Waypoints - Scroll animations
  - jQuery EasingNumber - Number animations
  - Bootstrap Datepicker - Date selection

### Development Tools
- Git - Version control
- SQL - Database management

---

## 🏗️ Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT SIDE                          │
│                  (Frontend - Browser)                    │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  index.html  │  │  about.html  │  │  hotel.html  │  │
│  │   (Home)     │  │   (About)    │  │   (Hotels)   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │destination.  │  │   blog.html  │  │ contact.html │  │
│  │    html      │  │   (Blog)     │  │ (Contact)    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                           │
└──────────────────┬──────────────────────────────────────┘
                   │
                   │ AJAX Requests
                   │
┌──────────────────▼──────────────────────────────────────┐
│              JavaScript Layer                            │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  dynamic-content.js & pages-dynamic-content.js  │   │
│  │  (Handles data loading and DOM manipulation)    │   │
│  └─────────────────────────────────────────────────┘   │
│                                                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  supabase-client.js                             │   │
│  │  (Database queries and API calls)               │   │
│  └─────────────────────────────────────────────────┘   │
│                                                           │
└──────────────────┬──────────────────────────────────────┘
                   │
                   │ HTTP/HTTPS
                   │
┌──────────────────▼──────────────────────────────────────┐
│              BACKEND - SUPABASE                          │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │  PostgreSQL Database                             │  │
│  │  ├── destinations (table)                        │  │
│  │  ├── tours (table)                               │  │
│  │  ├── hotels (table)                              │  │
│  │  └── bookings (table)                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Supabase REST API                               │  │
│  │  (Handles all CRUD operations)                   │  │
│  └──────────────────────────────────────────────────┘  │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Action (Click, Load) 
    ↓
JavaScript Event Handler (main.js)
    ↓
Supabase Client Method (supabase-client.js)
    ↓
Supabase API Request
    ↓
PostgreSQL Database Query
    ↓
Response with Data
    ↓
Dynamic Content Injection (dynamic-content.js)
    ↓
DOM Updated
    ↓
UI Rendered to User
```

---

## 📦 Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git (for cloning the repository)
- Code editor (VS Code, Sublime, etc.)
- Supabase account (for database backend)

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/solaris-echo.git
cd solaris-echo
```

### Step 2: Set Up Supabase Project
1. Go to [Supabase](https://supabase.com) and create a new project
2. Note your Supabase URL and Anon Key
3. Run the SQL queries from `DATABASE_SETUP.sql` in your Supabase SQL Editor

### Step 3: Update Configuration
Open `js/supabase-client.js` and update with your Supabase credentials:
```javascript
const SUPABASE_URL = 'your-project-url';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

### Step 4: Deploy
- **Local Testing**: Use a local server (e.g., Live Server extension in VS Code)
- **Production**: Deploy to Netlify, Vercel, GitHub Pages, or your hosting provider

---

## 🗄️ Database Schema

### Tables

#### Destinations Table
```sql
destinations (
  id: BIGINT (Primary Key),
  name: TEXT,
  region: TEXT,
  image_url: TEXT,
  description: TEXT,
  tours_count: INT,
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP
)
```

**Sample Data**: 10 curated destinations (Badung Beach, Ubud Arts, Rice Terraces, etc.)

#### Tours Table
```sql
tours (
  id: BIGINT (Primary Key),
  title: TEXT,
  destination_id: BIGINT (Foreign Key),
  image_url: TEXT,
  price: DECIMAL,
  duration: TEXT,
  description: TEXT,
  amenities: TEXT[],
  difficulty_level: TEXT,
  group_size: TEXT,
  includes: TEXT,
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP
)
```

#### Hotels Table
```sql
hotels (
  id: BIGINT (Primary Key),
  name: TEXT,
  destination_id: BIGINT (Foreign Key),
  rating: DECIMAL,
  price_per_night: DECIMAL,
  image_url: TEXT,
  amenities: TEXT[],
  description: TEXT,
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP
)
```

#### Bookings Table (Optional)
```sql
bookings (
  id: BIGINT (Primary Key),
  user_email: TEXT,
  destination_id: BIGINT,
  booking_date: DATE,
  notes: TEXT,
  created_at: TIMESTAMP
)
```

---

## 📁 Project Structure

```
solaris-echo/
├── index.html                    # Home page
├── DATABASE_SETUP.sql            # Supabase database initialization
├── README.md                      # This file
│
├── pages/                        # Multi-page content
│   ├── about.html               # About the platform
│   ├── destination.html         # Destinations listing
│   ├── hotel.html               # Hotel directory
│   ├── blog.html                # Travel blog
│   ├── blog-single.html         # Single blog post
│   └── contact.html             # Contact form
│
├── js/                          # JavaScript files
│   ├── supabase-client.js       # Supabase initialization & API calls
│   ├── dynamic-content.js       # Home page dynamic content loader
│   ├── pages-dynamic-content.js # Multi-page dynamic content loader
│   ├── main.js                  # Main jQuery functionality
│   ├── range.js                 # Price range slider
│   └── [other jQuery plugins]
│
├── css/                         # Stylesheets
│   ├── style.css                # Custom styles
│   ├── bootstrap.min.css        # Bootstrap framework
│   ├── animate.css              # Animation library
│   ├── owl.carousel.min.css     # Carousel styles
│   └── [other CSS files]
│
├── fonts/                       # Custom fonts
│   └── flaticon/               # Flaticon font files
│
└── images/                      # Static images
    ├── bg_*.jpg                 # Background images
    ├── img_*.jpg                # Content images
    └── [other images]
```

---

## 💻 Key Code Snippets

### 1. Supabase Initialization
```javascript
// js/supabase-client.js - Initialize Supabase Client
const SUPABASE_URL = 'https://euerghtlozfceicihhzw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_9RbjwqYqTEe8i0M_8VYZIA_Khuf4pQc';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

### 2. Fetch Destinations from Database
```javascript
// js/supabase-client.js - Get all destinations
async function getDestinations() {
  try {
    const { data, error } = await supabaseClient
      .from('destinations')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) {
      console.error('Error fetching destinations:', error);
      return [];
    }
    console.log('✅ Destinations loaded:', data.length);
    return data;
  } catch (err) {
    console.error('Unexpected error:', err);
    return [];
  }
}
```

### 3. Dynamic Content Loading
```javascript
// js/dynamic-content.js - Load destination carousel with database data
async function loadDestinationCarousel() {
  try {
    const destinations = await getDestinations();
    const $carouselContainer = $('.carousel-destination');

    destinations.forEach((destination, index) => {
      const $item = $(items[index]);
      $item.find('.img').css('background-image', `url('${destination.image_url}')`);
      $item.find('h3').text(destination.name);
      $item.find('span').text(`${destination.tours_count} Tours`);
    });

    console.log(`✅ Destinations loaded: ${destinations.length} items`);
  } catch (error) {
    console.error('❌ Error loading carousel:', error);
  }
}
```

### 4. Carousel Initialization (jQuery)
```javascript
// js/main.js - Initialize Owl Carousel
$('.carousel-destination').owlCarousel({
  center: false,
  loop: true,
  items: 1,
  margin: 30,
  nav: false,
  responsive: {
    0: { items: 1 },
    600: { items: 2 },
    1000: { items: 4 }
  }
});
```

### 5. Parallax Effect
```javascript
// js/main.js - Initialize Stellar parallax
$(window).stellar({
  responsive: true,
  parallaxBackgrounds: true,
  parallaxElements: true,
  horizontalScrolling: false
});
```

---

## 🚀 Usage

### For Users
1. **Browse Destinations**: Visit the destination page to explore different regions
2. **View Tours**: Check available tours with pricing and details
3. **Search Hotels**: Find accommodation options for your trip
4. **Read Blog**: Discover travel tips and stories
5. **Contact**: Reach out for custom travel packages

### For Developers

#### Adding a New Destination
```sql
INSERT INTO destinations (name, region, image_url, description, tours_count) 
VALUES ('New Place', 'Region', 'image-url', 'Description', 0);
```

#### Adding a New Tour
```javascript
// Use Supabase dashboard or API call
const { data, error } = await supabaseClient
  .from('tours')
  .insert([
    {
      title: 'Mountain Adventure',
      destination_id: 1,
      price: 99.99,
      duration: '3',
      description: 'Thrilling mountain experience'
    }
  ]);
```

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Use meaningful variable names
- Comment complex logic
- Follow existing code style
- Test thoroughly before submitting

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Authors

- **Your Name** - *Initial work* - [GitHub Profile](https://github.com/yourusername)

---

## 📞 Support & Contact

For questions, bugs, or suggestions:
- **Email**: your.email@example.com
- **GitHub Issues**: [Create an issue](https://github.com/yourusername/solaris-echo/issues)
- **Contact Form**: Visit the website contact page

---

## 🗺️ Roadmap

- [ ] User authentication and profiles
- [ ] Advanced booking system
- [ ] Payment integration
- [ ] User reviews and ratings
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Email notifications

---

## 📊 Project Statistics

- **Total Pages**: 7
- **Database Tables**: 4
- **API Endpoints**: 20+
- **JavaScript Files**: 10+
- **CSS Rules**: 1000+
- **Destinations**: 10+
- **Tours**: 50+

---

**Made with ❤️ by [Your Name]**

*Last Updated: January 2026*
