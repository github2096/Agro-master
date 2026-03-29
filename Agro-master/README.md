# Krushirantna Agro Processing - Company Website

A modern, responsive company website built with React.js and Tailwind CSS for Krushirantna Agro Processing, a pulse (dal) processing company.

## Features

- 🎨 Modern, clean UI with agriculture-focused design
- 📱 Fully responsive (mobile-first design)
- ⚡ Built with React + Vite for fast development
- 🎯 React Router for seamless navigation
- 🎨 Tailwind CSS for styling
- ♻️ Reusable components (Navbar, Footer)

## Pages

1. **Home** - Hero section, company intro, highlights, and call-to-action
2. **About Us** - Company story, mission, vision, and core values
3. **Our Services** - Service cards and process flow
4. **Products** - Product grid showcasing various dals
5. **Contact Us** - Contact form and company information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation component
│   │   └── Footer.jsx      # Footer component
│   ├── pages/
│   │   ├── Home.jsx        # Home page
│   │   ├── About.jsx       # About Us page
│   │   ├── Services.jsx    # Our Services page
│   │   ├── Products.jsx    # Products page
│   │   └── Contact.jsx     # Contact Us page
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Tailwind CSS imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

### Colors

The color scheme can be customized in `tailwind.config.js`. The primary color is set to green tones suitable for an agriculture-focused brand.

### Content

- Update company information in the respective page components
- Modify contact details in `src/pages/Contact.jsx` and `src/components/Footer.jsx`
- Add Google Maps embed code in `src/pages/Contact.jsx` (replace the placeholder)

### Styling

All styling is done using Tailwind CSS utility classes. Custom styles can be added in `src/index.css` using Tailwind's `@layer` directive.

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Routing
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## License

This project is created for Krushirantna Agro Processing.

