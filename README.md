# Delightful Gala Events - Premium Event Planning Website

A modern, dynamic React-based website for Delightful Gala Events, built with Vite and styled with custom CSS featuring smooth animations, interactive components, and professional UI/UX.

## 🚀 Features

### **Dynamic Components**
- **Hero Section** - Animated gradient backgrounds with floating cards and scroll indicators
- **About** - Company story with values grid and statistics highlight
- **Services** - Interactive service cards with hover animations and feature tags
- **Process Timeline** - 6-step event planning process visualization
- **Packages** - Premium pricing tiers with customizable options
- **Testimonials** - Client testimonials carousel with ratings
- **FAQ** - Accordion-style frequently asked questions with smooth animations
- **Gallery** - Image gallery with lightbox modal for event showcase
- **Contact Form** - Comprehensive inquiry form with validation

### **Design Features**
- 🎨 Modern gradient color schemes (purple, pink, blue, gold, rose, teal)
- ✨ Smooth animations and transitions using CSS keyframes
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🖱️ Interactive hover effects and state management
- 🎯 Accessible UI with proper semantic HTML
- ⚡ Fast performance with Vite bundler

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Sticky navigation with mobile menu
│   ├── HeroDynamic.jsx      # Animated hero section with stats
│   ├── About.jsx            # Company information & values
│   ├── Services.jsx         # Service offerings with interactive cards
│   ├── Process.jsx          # Event planning process timeline
│   ├── Packages.jsx         # Pricing packages
│   ├── Testimonials.jsx     # Client testimonials carousel
│   ├── FAQ.jsx              # Expandable FAQ section
│   ├── Gallery.jsx          # Event image gallery with modal
│   ├── Contact.jsx          # Contact form with validation
│   └── Footer.jsx           # Footer with links & social media
├── styles/
│   ├── Header.css
│   ├── HeroDynamic.css
│   ├── About.css
│   ├── Services.css
│   ├── Process.css
│   ├── Packages.css
│   ├── Testimonials.css
│   ├── FAQ.css
│   ├── Gallery.css
│   ├── Contact.css
│   ├── Footer.css
│   ├── App.css
│   └── index.css
├── App.jsx                  # Main app component
└── main.jsx                 # React DOM entry point
```

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Navigate to project directory:**
```bash
cd F:\claude-code-projects\dge-event-site
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

## 📝 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm preview
```

## 🎨 Color Scheme

- **Primary Gradient**: #667eea → #764ba2 (Purple to Violet)
- **Accent**: #ffd700 (Gold)
- **Text**: #333 (Dark Gray)
- **Secondary Text**: #666 (Medium Gray)
- **Background**: White and light gradients

## 📧 Contact Information

**Email**: adityajain0749@gmail.com

## 🔧 Customization

### Update Package Pricing
Edit `src/components/Packages.jsx` to modify pricing tiers and features.

### Add New Testimonials
Update the testimonials array in `src/components/Testimonials.jsx`.

### Modify Services
Edit the services array in `src/components/Services.jsx` with your offerings.

### Add FAQ Items
Update the faqs array in `src/components/FAQ.jsx`.

## 📸 Gallery Images

Images are displayed from the `/media` folder. Currently displays:
- 10 event gallery images
- 3 event videos (available for video section enhancement)

To add more images, place them in the `media` folder and update the `Gallery.jsx` component.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Deploy to Hosting
You can deploy to:
- **Vercel** (recommended for Vite)
- **Netlify**
- **GitHub Pages**
- **Firebase Hosting**
- **AWS Amplify**

### Example Vercel Deployment
```bash
npm install -g vercel
vercel
```

## 🔗 Integration

### Email Notifications
The contact form is ready to integrate with backend email services:
- **Backend Required**: Node.js/Express server for email sending
- **Service**: Nodemailer or SendGrid
- **Recipient**: adityajain0749@gmail.com

### Social Links
Update social media links in `src/components/Footer.jsx`:
- Instagram: `https://instagram.com/delightfulgalaeventspage`
- Facebook: Add your page URL
- LinkedIn: Add your profile URL

## 🎯 Key Sections

### Hero Section
- Eye-catching gradient background
- Animated floating cards with icons
- Dual CTA buttons (Plan Your Event, Learn More)
- Statistics showcase

### Services
- 6 service categories with icons
- Interactive hover effects
- Feature tags for each service
- Smooth color transitions

### Testimonials
- Automatic carousel with manual controls
- 5-star rating display
- Client names and event types
- Smooth transitions between slides

### FAQ
- Expandable accordion items
- Smooth animations
- Quick contact info on sidebar
- Transparent, honest answers

### Contact Form
- Comprehensive inquiry fields
- Real-time validation
- Success/error messages
- Professional form styling

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px

## 🎬 Animations

- Gradient parallax scrolling (Hero)
- Floating card animations
- Smooth section transitions
- Carousel slide animations
- Hover state transforms
- Expandable FAQ transitions
- Pulse and bounce effects

## 📄 License

Built with ❤️ for Delightful Gala Events

---

**Last Updated**: November 2024
**Version**: 1.0.0
**Built with**: React 18 + Vite 5
