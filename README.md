# Game of Thrones Landing Page Clone

A modern, responsive Game of Thrones themed landing page built with React.js and Vite.

## Features

- **Hero Section**: Epic "WINTER IS COMING" title with fire animations
- **Feature Sections**: Game of Thrones themed content about houses, battles, and the Iron Throne
- **Responsive Navigation**: Medieval-themed navbar with houses and characters links
- **Call-to-Action**: Join the Realm and Begin Your Journey buttons
- **Footer**: Links to houses, locations, and resources
- **Medieval Design**: Dark theme with crimson accents and ancient styling
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`)

4. Build for production:
```bash
npm run build
```

## Usage

1. Navigate through the landing page sections
2. Click on interactive buttons (UI elements only)
3. Scroll through features to learn about the Game of Thrones realm
4. Explore the footer links to houses and resources

## Features Included

### Hero Section
- Epic "WINTER IS COMING" headline with Gothic font
- Fire animation effects and medieval atmosphere
- Two main call-to-action buttons with hover effects
- Dark gradient background with crimson accents

### Feature Sections
- Three alternating feature sections about houses, battles, and the Iron Throne
- Side-by-side image and text layouts
- Descriptive content about Game of Thrones houses and strategies
- Dramatic dark theme with fire effects
- Responsive layout for mobile devices

### Navigation
- Sticky navbar with medieval styling
- Game of Thrones sword logo
- Links to Houses, Characters, Map, History, and Watch
- Mobile-responsive menu with hamburger icon

### Medieval Design Elements
- Dark backgrounds (#0d0d0d, #1a0000)
- Crimson accents (#cc5500, #993300)
- Gold/copper text (#d4a574)
- Gothic Cinzel font for titles
- Fire and sword animation effects
- Border accents with crimson glow

### Deployment Ready
- Optimized for Vercel deployment
- Fast loading with Vite
- Production-ready build
- SEO-friendly structure

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with medieval logo
│   ├── Hero.jsx            # "WINTER IS COMING" hero section
│   ├── Features.jsx        # Houses and battles features
│   ├── Invite.jsx          # "FORGE YOUR LEGEND" section
│   └── Footer.jsx          # Footer with houses and locations
├── App.jsx                 # Main app component
├── App.css                 # Main styles (Game of Thrones theme)
└── main.jsx               # Entry point
```

## Customization

You can customize the Game of Thrones landing page by:

1. **Changing Colors**: Modify the color scheme in `App.css` (currently uses medieval colors: crimson #cc5500, gold #d4a574, dark blacks)
2. **Adding Sections**: Create new React components in the `components` folder
3. **Updating Content**: Edit the text content in each component with Game of Thrones lore
4. **Adding Images**: Replace placeholder images with actual Game of Thrones screenshots or house sigils
5. **Animations**: Enhance fire and sword animations in `App.css`
6. **Fonts**: Change fonts in `index.html` - currently using Cinzel for the medieval look

## Deployment to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect the Vite framework
4. Deploy! Your site will be live on `your-project.vercel.app`

The `vercel.json` file is already configured for optimal deployment.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## License

This is a clone project for educational purposes.

