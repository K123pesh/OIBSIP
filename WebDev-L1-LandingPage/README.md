# TechNova | AI & Software Development Landing Page

A premium, highly interactive, and responsive landing page built with semantic HTML5, modern CSS3 variables, and vanilla JavaScript. This project represents **Project 1: Modern Landing Page (Level 1)** for the Oasis Infobyte Web Development Internship (OIBSIP).

## 🌟 TechNova Features

- **Theme & Branding**: Themed around **TechNova**, an AI & Software Development company, featuring modern layouts, custom iconography, and gradients.
- **Sticky & Glassmorphic Navigation Bar**: Stays fixed at the top with a project navigation bar (to swap between Level 1 projects) and transitions to a semi-transparent blurred style upon scroll.
- **Hero Section**: Designed with an innovation badge, a deep gradient headline, custom CTA buttons, and a smooth bottom curve wave SVG.
- **About Us Section**: Showcases the core values (*Professional Team*, *Fast Delivery*, *24/7 Support*) alongside a floating 3D-styled AI robot card.
- **Animated Counter Statistics**: Numbers count up dynamically from 0 to their targets when the stats section scrolls into view.
- **Services Section**: Focuses on the core business offerings:
  - 💻 **Web Development** - Responsive interfaces and single-page apps.
  - 📱 **App Development** - High-performance native & cross-platform apps.
  - ☁ **Cloud Solutions** - Auto-scaling, secure DevOps pipelines and database migrations.
- **Why Choose Us Section**: Highlights core differentiators (*Experienced Developers*, *Latest Technologies*, *Secure Solutions*, *Responsive Design*) in an interactive checkmark grid.
- **Testimonials Section**: Displays client success stories with rating stars and colorful CSS-designed letter avatar initials.
- **Dark & Light Mode Toggle**: Seamless mode-switching with an icon rotation transition, saving the preferred choice into the user's `localStorage`.
- **Scroll-to-Top Button**: Smoothly fades into view once the user scrolls down, enabling instant, smooth navigation back to the top of the page.
- **Scroll reveal transition**: Elements slide up smoothly when they enter the viewport using the modern `IntersectionObserver` API.
- **Responsive Layout**: Designed mobile-first and optimized for desktops, tablets, and phones.

## 📁 Project Structure

```
WebDev-L1-LandingPage/
├── index.html          # Main HTML5 structure with Poppins & Font Awesome CDN
├── style.css           # Custom styles with variables, glassmorphism, & dark/light definitions
├── script.js           # Dynamic functions (theme switcher, counters, reveal animations, scroll to top)
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge).

### Running Locally
1. Download or clone this workspace repository.
2. Open `index.html` directly in your browser, or run a local HTTP server:
   ```bash
   # Using Node.js http-server
   npx http-server -p 8080
   
   # Or using Python 3
   python -m http.server 8080
   ```
3. Navigate to `http://localhost:8080/WebDev-L1-LandingPage/` in your browser.

## 🎨 Customizing Styles

### Theme Variables (`style.css`)
To change the colors or animations, edit the root variables:
```css
:root {
    --primary: #6366f1;         /* Main brand color */
    --secondary: #8b5cf6;       /* Secondary brand gradient color */
    --accent: #f43f5e;          /* Accent button or active state */
    --radius: 16px;             /* Card borders radius */
}
```

## 🔧 Technologies Used

- **HTML5** - Semantic markup structure.
- **CSS3** - Responsive flexbox/grid layout, CSS gradients, backdrop filters (blur), and variable themes.
- **JavaScript (ES6+)** - Interactivity, browser preferences storage, and intersection observers.
- **Font Awesome v6.4.0** - Visual web icons.
- **Google Fonts (Poppins)** - Clean, modern web typography.

---

**Built with ❤️ for Oasis Infobyte Web Development Internship**
