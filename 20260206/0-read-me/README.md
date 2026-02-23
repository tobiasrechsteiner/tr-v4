# Tobias Rechsteiner – Portfolio Website

A minimal, barebones portfolio website built with pure HTML, CSS, and vanilla JavaScript.

## Overview

This is a personal portfolio website showcasing work experience, talks, exhibitions, and publications. The site features a clean, text-focused design with interactive hover effects for project previews.

## Technical Stack

- **HTML5** - Semantic markup with comprehensive SEO/meta tags
- **CSS3** - Modern CSS with custom properties, grid layout, and responsive design
- **Vanilla JavaScript** - ES6+ with modern best practices
- **No build tools** - Direct deployment, no dependencies

## Features

- Responsive design (mobile, tablet, desktop)
- Interactive image previews on link hover
- Randomized link colors
- Timeline/list of activities and achievements
- SEO optimized with Open Graph and Twitter Cards
- Structured data (JSON-LD) for search engines
- Web font loading optimization with font-display: swap
- Print-friendly styles

## File Structure

```
tr-v4/
├── index.html              # Main HTML file
├── style.css               # Stylesheet with CSS custom properties
├── script.js               # JavaScript functionality
├── fonts/                  # Custom web fonts
│   ├── GT-Mechanik-Beta-V1-Display-Medium.woff2
│   └── GT-Mechanik-Beta-V1-Display-Medium.otf
├── image/                  # Project images and screenshots
├── IMAGE-OPTIMIZATION.md   # Image optimization guide
├── README.md              # This file
├── LICENSE                # License file
└── .gitignore            # Git ignore rules
```

## Development

### Local Development

1. Clone the repository
2. Open `index.html` in a web browser
3. Or use a local server:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have it installed)
npx http-server

# PHP
php -S localhost:8000
```

4. Visit `http://localhost:8000` in your browser

### Making Changes

**HTML:**
- Edit `index.html` directly
- Keep semantic markup
- Maintain SEO meta tags

**CSS:**
- Edit `style.css`
- Use CSS custom properties (variables) defined in `:root`
- Test responsive breakpoints at 800px

**JavaScript:**
- Edit `script.js`
- Follow existing code style
- Test functionality across browsers

## SEO Strategy

The site implements comprehensive SEO:

1. **Primary Meta Tags**
   - Descriptive title and meta description
   - Keywords for relevant search terms
   - Author attribution

2. **Open Graph Tags**
   - Optimized for Facebook and LinkedIn sharing
   - Custom preview image
   - Proper URL structure

3. **Twitter Cards**
   - Large image card format
   - Custom preview metadata

4. **Structured Data (JSON-LD)**
   - Schema.org Person markup
   - Work affiliations
   - Rich snippets in search results

5. **Technical SEO**
   - Semantic HTML5 elements
   - Proper heading hierarchy
   - Canonical URL
   - Clean URL structure

## Image Optimization

See `IMAGE-OPTIMIZATION.md` for detailed image optimization instructions.

**Quick Summary:**
- Current total: ~68MB
- Target after optimization: ~5-8MB
- Use Squoosh.app or ImageMagick for compression
- Convert large GIFs to MP4 videos
- Implement WebP with JPG fallbacks

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari iOS 14+
- Chrome Android 90+

**Progressive Enhancement:**
- Core content works in all browsers
- Enhanced features for modern browsers
- Graceful degradation for older browsers

## Performance

**Current Performance Metrics:**
- HTML: ~13KB
- CSS: ~4KB
- JavaScript: ~2.6KB
- Fonts: ~500KB (cached after first load)
- Images: Needs optimization (see IMAGE-OPTIMIZATION.md)

**Performance Best Practices:**
- Minimized HTTP requests
- Font loading optimization with font-display: swap
- CSS custom properties for theme management
- Efficient JavaScript with event delegation
- Responsive images (implement after optimization)

## Deployment

### Manual Deployment

1. **Prepare files:**
   ```bash
   # Ensure all files are ready
   ls index.html style.css script.js fonts/ image/
   ```

2. **Optimize images** (see IMAGE-OPTIMIZATION.md)

3. **Test locally** before deployment

4. **Upload to server via FTP/SFTP:**
   - Use FileZilla, Cyberduck, or command line
   - Upload all files maintaining directory structure
   - Set proper file permissions (644 for files, 755 for directories)

5. **Verify deployment:**
   - Check all pages load correctly
   - Test image loading
   - Verify font rendering
   - Test responsive breakpoints
   - Check JavaScript functionality

### Server Requirements

- Static file hosting (Apache, Nginx, or any web server)
- HTTPS recommended (use Let's Encrypt)
- Proper MIME types for fonts:
  - `.woff2` → `font/woff2`
  - `.woff` → `font/woff`
  - `.otf` → `font/otf`

### Recommended Headers

Add these to `.htaccess` (Apache) or server config (Nginx):

```apache
# Apache .htaccess
<IfModule mod_headers.c>
  # Cache fonts for 1 year
  <FilesMatch "\.(woff2|woff|otf)$">
    Header set Cache-Control "max-age=31536000, public"
  </FilesMatch>

  # Cache images for 1 month
  <FilesMatch "\.(jpg|jpeg|png|gif|webp)$">
    Header set Cache-Control "max-age=2592000, public"
  </FilesMatch>

  # Cache CSS/JS for 1 week
  <FilesMatch "\.(css|js)$">
    Header set Cache-Control "max-age=604800, public"
  </FilesMatch>
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript
</IfModule>
```

## Testing Checklist

Before deploying to production:

- [ ] Test in Chrome, Firefox, Safari
- [ ] Test on mobile devices (iOS, Android)
- [ ] Verify all links work
- [ ] Check image loading and hover effects
- [ ] Test form submissions (if any)
- [ ] Verify SEO meta tags with tools:
  - Google Rich Results Test
  - Facebook Sharing Debugger
  - Twitter Card Validator
- [ ] Run Lighthouse audit (aim for 90+ in all categories)
- [ ] Test print styles
- [ ] Verify structured data with Schema.org validator

## Maintenance

**Regular Updates:**
- Update timeline/list section with new activities
- Optimize new images before adding
- Update last modified date (handled automatically by script.js)
- Review and update meta descriptions as needed

**Periodic Reviews:**
- Check for broken external links
- Update dependencies (fonts, if changed)
- Review SEO performance
- Monitor Core Web Vitals

## License

See LICENSE file for details.

## Contact

Tobias Rechsteiner
- Website: https://tobiasrechsteiner.com
- Email: [Add your email]
- LinkedIn: [Add your LinkedIn]
- Instagram: [Add your Instagram]

---

**Last Updated:** January 2026
