# 🎸 GuitarBackingTrack.org

A comprehensive guitar resource platform providing free, high-quality backing tracks and chord charts to help guitarists practice, improve, and enjoy playing music.

[![Built with Astro](https://astro.badg.es/v2/built-with-astro/tiny.svg)](https://astro.build)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## 🌟 Features

### 🎵 Backing Tracks
- **11,950+ free backing tracks** across multiple genres
- High-quality MP3 format with instant download
- Professional accompaniment for practice and jamming
- Client-side filtering and search functionality
- Alphabet-based browsing system
- Responsive pagination

### 🎼 Guitar Chords
- Comprehensive chord charts for popular songs
- Artist-based filtering system
- Detailed chord progressions and fingering diagrams
- Practice tips and playing techniques
- Difficulty levels for all skill ranges

### 📚 Educational Articles
- **Guitar practice guides** and techniques
- **Effect pedal recommendations** for practice
- **Music theory fundamentals** (keys, scales, progressions)
- Expert tips for improving guitar skills

### 🖥️ User Experience
- **Responsive design** optimized for all devices
- **Fast loading** with static site generation
- **SEO optimized** for better discoverability
- **Accessible navigation** and clean interface
- **Professional styling** with custom Tailwind CSS theme

## 🚀 Tech Stack

- **Framework**: [Astro](https://astro.build/) - Modern static site generator
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Typography plugin
- **Icons**: Custom SVG icons with consistent styling
- **Content**: Markdown-based articles and chord charts
- **Data**: JSON-based track database
- **Build**: Static site generation for optimal performance
- **SEO**: Built-in sitemap generation and meta optimization

## 📁 Project Structure

```
guitarbackingtrack.org/
├── public/                          # Static assets
│   ├── favicon.svg                  # Site favicon
│   ├── logo.svg                     # Brand logo
│   ├── robots.txt                   # SEO crawler instructions
│   └── *.png                        # PWA manifest icons
├── src/
│   ├── assets/                      # Build-time assets
│   ├── components/                  # Reusable Astro components
│   │   ├── AlphabetFilter.astro     # A-Z track filtering
│   │   ├── ChordCard.astro          # Chord display cards
│   │   ├── ChordFilter.astro        # Artist-based filtering
│   │   ├── Footer.astro             # Site footer
│   │   ├── Header.astro             # Navigation header
│   │   ├── Pagination.astro         # Page navigation
│   │   ├── SEO.astro               # Meta tags and SEO
│   │   ├── TrackCard.astro         # Track display cards
│   │   └── Welcome.astro           # Homepage hero section
│   ├── content/                     # Content collections
│   │   ├── articles/               # Educational blog posts
│   │   └── chords/                 # Chord chart markdown files
│   ├── data/
│   │   └── tracks.json             # 11,950+ backing track database
│   ├── layouts/
│   │   └── Layout.astro            # Base page layout
│   └── pages/                      # Site routes
│       ├── index.astro             # Homepage
│       ├── tracks.astro            # Backing tracks catalog
│       ├── chords.astro            # Chord charts section
│       ├── articles.astro          # Blog listing
│       ├── about.astro             # About page
│       ├── contact.astro           # Contact information
│       └── [...slug].astro         # Dynamic route handling
├── astro.config.mjs                # Astro configuration
├── tailwind.config.mjs             # Tailwind CSS customization
└── package.json                    # Dependencies and scripts
```

## 🛠️ Installation & Development

### Prerequisites
- **Node.js** 18+ (LTS recommended)
- **npm** 9+ or equivalent package manager

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/guitarbackingtrack.org.git
cd guitarbackingtrack.org

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:4321` to see the site in action.

### Available Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Run Astro CLI commands |

## 🎨 Design System

### Color Palette
```css
/* Primary Colors (Blue) */
primary-50:  #eff6ff
primary-100: #dbeafe  
primary-500: #3b82f6
primary-600: #2563eb  /* Main brand color */
primary-700: #1d4ed8

/* Accent Colors (Orange) */
accent-50:  #fff7ed
accent-100: #ffedd5
accent-500: #f97316
accent-600: #ea580c   /* Secondary accent */
```

### Typography
- **Font Family**: System font stack for optimal performance
- **Headings**: Bold weights with gradient text effects
- **Body**: Clean, readable text with proper line height
- **Code**: Monospace font for technical content

### Components
- **Cards**: Rounded corners with subtle shadows and hover effects
- **Buttons**: Consistent styling with smooth transitions
- **Filters**: Interactive elements with active states
- **Navigation**: Clean, accessible menu system

## 📊 Content Management

### Adding Backing Tracks
Tracks are stored in `/src/data/tracks.json`:
```json
{
  "title": "Track Name",
  "url": "/track-url-slug",
  "src_pic_big": "https://image-url.jpg",
  "src_pic_mini": "https://thumbnail-url.jpg", 
  "src_mp3": "https://audio-file.mp3"
}
```

### Adding Chord Charts
Create markdown files in `/src/content/chords/`:
```markdown
---
title: "Song Title"
artist: "Artist Name"
date: "2025-01-15"
---

# Song Title - Artist Name

**Key:** C Major
**Capo:** No capo
**Difficulty:** Beginner

## Chords Used
- **C** - x32010
- **G** - 320003
...
```

### Adding Articles
Create markdown files in `/src/content/articles/`:
```markdown
---
title: "Article Title"
excerpt: "Brief description"
image: "https://cover-image.jpg"
date: "2025-01-15"
readTime: "5 min read"
---

# Article content here...
```

## 🚀 Performance Features

### Static Site Generation
- **Pre-rendered pages** for instant loading
- **Optimized images** with lazy loading
- **Minimal JavaScript** for fast interactions
- **CDN-ready** static files

### Client-Side Features  
- **Dynamic filtering** without page reloads
- **URL state management** for bookmarkable results
- **Responsive pagination** with smooth transitions
- **Search functionality** with real-time results

### SEO Optimizations
- **Meta tags** and Open Graph data
- **Structured data** for rich snippets
- **Sitemap generation** for search engines
- **Clean URLs** and semantic HTML

## 🔧 Configuration

### Astro Configuration
```javascript
// astro.config.mjs
export default defineConfig({
  site: 'https://guitarbackingtrack.org',
  output: 'static',           // Static site generation
  integrations: [
    tailwind(),              // Styling system
    sitemap()               // SEO sitemap
  ]
});
```

### Tailwind Configuration
Custom theme extensions for brand colors and typography are configured in `tailwind.config.mjs`.

## 📈 Analytics & SEO

The site includes:
- **Google Analytics ready** structure
- **Open Graph** meta tags for social sharing
- **Twitter Card** support
- **JSON-LD** structured data
- **Robots.txt** for crawler guidance
- **Sitemap.xml** auto-generation

## 🤝 Contributing

We welcome contributions! Please:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow existing code style and patterns
- Test on multiple devices and browsers
- Ensure accessibility compliance
- Write descriptive commit messages
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🎸 About GuitarBackingTrack.org

Our mission is to provide guitarists worldwide with high-quality, accessible resources for practice and improvement. We believe great music should be available to everyone, regardless of budget or location.

### Key Stats
- **11,950+** backing tracks available
- **3** educational articles
- **3** chord charts (growing collection)
- **100%** free to use
- **Mobile-optimized** experience

---

**Built with ❤️ for the guitar community**

For questions, suggestions, or feedback, visit our [Contact Page](https://guitarbackingtrack.org/contact).