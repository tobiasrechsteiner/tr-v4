# Image Optimization Strategy

## Current Issues
- Total image size: ~68MB (43MB prolog.gif + others)
- Large unoptimized JPGs (1.4MB, 1.6MB, 1.1MB)
- Huge GIF file (43MB prolog.gif)
- 17MB MOV file not suitable for web
- No responsive image strategy
- No lazy loading implementation

## Recommended Optimization Strategy

### 1. Image Format Conversion
**For photographs/complex images:**
- Convert JPG to WebP (70-90% smaller)
- Provide JPG fallback for older browsers
- Target: 100-300KB per image

**For graphics/illustrations:**
- Use optimized PNG or WebP
- Target: 50-150KB per image

**For animations:**
- Convert large GIFs to MP4 (up to 90% smaller)
- Use `<video>` tag with autoplay, loop, muted
- Target: 500KB-2MB for short animations

### 2. Manual Optimization Tools

**macOS Native (Free):**
```bash
# Preview.app - Open image, Export, adjust quality slider
```

**Command Line Tools (Install via Homebrew):**
```bash
# Install tools
brew install imagemagick
brew install jpegoptim
brew install optipng
brew install gifsicle
brew install ffmpeg

# Optimize JPGs
jpegoptim --max=85 --strip-all image/*.jpg

# Optimize PNGs
optipng -o5 image/*.png

# Convert GIF to MP4
ffmpeg -i image/prolog.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" image/prolog.mp4

# Convert JPG to WebP
for file in image/*.jpg; do
  cwebp -q 85 "$file" -o "${file%.jpg}.webp"
done
```

**Online Tools (No installation required):**
- **Squoosh.app** - Google's image optimizer (recommended)
- **TinyPNG/TinyJPG** - PNG/JPG compression
- **CloudConvert** - Format conversion (GIF to MP4)
- **EZGIF** - GIF optimization

### 3. Immediate Actions

**Priority 1 - Critical (Must Do):**
1. Convert `prolog.gif` (43MB) to MP4 → target 2-3MB
2. Optimize `eclat.jpg` (1.6MB) → target 200-300KB
3. Optimize `grotesk.jpg` (1.1MB) → target 200KB
4. Delete unused images (duplicates, old versions)

**Priority 2 - Important:**
5. Optimize all remaining JPGs to 85% quality
6. Convert all optimized JPGs to WebP format
7. Add WebP with JPG fallback in HTML

**Priority 3 - Enhancement:**
8. Implement lazy loading for below-fold images
9. Add responsive srcset for different screen sizes
10. Compress PNG files with optipng

### 4. HTML Implementation

**For static images with WebP fallback:**
```html
<picture>
  <source srcset="image/grotesk.webp" type="image/webp">
  <img src="image/grotesk.jpg" alt="Description" loading="lazy">
</picture>
```

**For the large GIF animation:**
```html
<video autoplay loop muted playsinline>
  <source src="image/prolog.mp4" type="video/mp4">
  <img src="image/prologo.png" alt="Prolog"> <!-- fallback -->
</video>
```

### 5. Manual Workflow (No Build Tools)

**Step-by-step process:**

1. **Backup originals** - Keep unoptimized versions in a separate folder
```bash
mkdir image/originals
cp image/*.{jpg,png,gif} image/originals/
```

2. **Optimize with Squoosh.app:**
   - Visit https://squoosh.app
   - Drag and drop each image
   - Choose WebP format, quality 85%
   - Download optimized version
   - Also export JPG at quality 85% as fallback

3. **Convert GIF to MP4 with CloudConvert:**
   - Visit https://cloudconvert.com
   - Upload prolog.gif
   - Convert to MP4 with H.264 codec
   - Download and replace in image folder

4. **Update HTML to use optimized images**

### 6. Expected Results

| File | Before | After | Savings |
|------|--------|-------|---------|
| prolog.gif | 43MB | 2-3MB (MP4) | 93% |
| eclat.jpg | 1.6MB | 250KB | 84% |
| grotesk.jpg | 1.1MB | 200KB | 82% |
| All JPGs | ~5MB | ~1MB | 80% |
| **Total** | **~68MB** | **~5-8MB** | **88-90%** |

### 7. Testing

After optimization:
- Test on real devices (mobile, tablet, desktop)
- Check loading times with browser DevTools Network tab
- Verify image quality is acceptable
- Confirm fallbacks work in older browsers

### 8. Future Considerations

**For next version:**
- Consider using a CDN (Cloudflare, Bunny CDN)
- Add blur-up placeholder technique
- Generate multiple sizes for srcset
- Use AVIF format (newer, better compression than WebP)
