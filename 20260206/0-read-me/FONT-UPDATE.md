# Font Update: GT Mechanik

## Changes Made

**Previous Font:** GT Pantheon (Serif)
**New Font:** GT Mechanik Beta V1 Display Medium (Sans-serif)

## Files Updated

### 1. Font Files
- ✅ Created: `fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2` (24KB)
- ✅ Using: `fonts/GT-Mechanik-Beta-V1-Display-Medium.otf` (32KB) as fallback

### 2. CSS (`style.css`)
Updated font declaration to:
```css
@font-face {
  font-family: "GT Mechanik";
  src: url(fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2) format('woff2'),
       url(fonts/GT-Mechanik-Beta-V1-Display-Medium.otf) format('opentype');
  font-display: swap;
  font-weight: 500;
  font-style: normal;
}
```

Updated CSS custom properties:
```css
:root {
  --font-primary: "GT Mechanik", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
```

Changed body font-family to use `var(--font-primary)`

## Font Conversion Details

**Conversion Method:** Python fontTools
**Original Size:** 32KB (OTF)
**Compressed Size:** 24KB (WOFF2)
**Compression Ratio:** 25% smaller
**Glyphs:** 421 characters

## Browser Support

The font implementation supports:

**WOFF2 (Primary):**
- Chrome 36+
- Firefox 39+
- Safari 12+
- Edge 14+

**OTF (Fallback):**
- All browsers
- Older browser versions

## Font Characteristics

**GT Mechanik Display Medium:**
- Style: Sans-serif
- Weight: Medium (500)
- Optimized for: Display text
- Character Set: Full Latin with extended glyphs

## Performance Impact

**Before (GT Pantheon OTF):**
- File size: ~50KB+ (uncompressed OTF)
- Format: OTF only

**After (GT Mechanik):**
- File size: 24KB (WOFF2) + 32KB (OTF fallback)
- Format: Modern WOFF2 with fallback
- Load time: Faster due to compression
- Font-display: swap (prevents FOIT)

**Net Result:** Better performance with modern browsers

## Visual Changes

**Typography Updates:**
- Cleaner, more modern sans-serif appearance
- Better suited for web display
- Improved readability at various sizes
- More contemporary look

## Testing

To test the font locally:

1. **Start local server:**
   ```bash
   python3 -m http.server 8000
   ```

2. **Visit:** http://localhost:8000

3. **Check DevTools:**
   - Open browser DevTools (F12)
   - Go to Network tab
   - Filter by "Fonts"
   - Verify GT-Mechanik WOFF2 loads

4. **Verify font rendering:**
   - Text should appear in GT Mechanik
   - Check various screen sizes
   - Test in different browsers

## Future Font Conversions

If you need to convert other GT Mechanik variants, see `FONT-CONVERSION.md` for:
- Online conversion tools (CloudConvert, Font Squirrel)
- Command-line methods
- Python fontTools scripts

## Available GT Mechanik Variants

You have these variants available in `/fonts`:

**Display:**
- Display-Thin
- Display-Light
- Display-Regular
- Display-Medium ✅ (currently active)
- Display-Bold
- Display-Heavy
- Display-Black

**Standard:**
- Regular
- Medium
- Bold
- Heavy
- Black

**Mono:**
- Mono-Regular through Mono-Black

To use different weights, convert to WOFF2 and update CSS accordingly.

## Rollback Instructions

If you need to revert to GT Pantheon:

1. Update `style.css`:
```css
@font-face {
  font-family: "Serif";
  src: url(fonts/GTPantheonv10-Regular.otf) format('opentype');
  font-display: swap;
  font-weight: normal;
  font-style: normal;
}

:root {
  --font-primary: "Serif", Georgia, "Times New Roman", serif;
}
```

2. Clear browser cache and reload

## Documentation Updated

- ✅ README.md - Updated font references
- ✅ FONT-CONVERSION.md - Created conversion guide (NEW)
- ✅ FONT-UPDATE.md - This file (NEW)

---

**Updated:** January 23, 2026
**Font Converted:** Successfully via Python fontTools
**Status:** Ready for deployment
