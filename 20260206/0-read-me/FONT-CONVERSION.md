# Font Conversion Guide: OTF to WOFF2

Converting GT-Mechanik-Beta-V1-Display-Medium.otf to WOFF2 format for better web performance.

## Why WOFF2?

- **Better compression:** 30% smaller than WOFF, 50% smaller than OTF
- **Wide browser support:** All modern browsers (Chrome 36+, Firefox 39+, Safari 12+)
- **Faster loading:** Smaller file size = faster page load

## Option 1: Online Converter (Easiest)

### CloudConvert (Recommended)
1. Visit: https://cloudconvert.com/otf-to-woff2
2. Upload: `fonts/GT-Mechanik-Beta-V1-Display-Medium.otf`
3. Convert to WOFF2
4. Download the converted file
5. Save as: `fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2`

### Font Squirrel Webfont Generator
1. Visit: https://www.fontsquirrel.com/tools/webfont-generator
2. Upload your OTF file
3. Select "Expert" mode
4. Choose WOFF2 format only
5. Download and extract the WOFF2 file

### Transfonter (Alternative)
1. Visit: https://transfonter.org/
2. Upload: `GT-Mechanik-Beta-V1-Display-Medium.otf`
3. Select WOFF2 format
4. Click "Convert"
5. Download the converted file

## Option 2: Command Line (If you want to install tools)

### Install woff2 tools via Homebrew
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install woff2 tools
brew install woff2

# Convert the font
woff2_compress fonts/GT-Mechanik-Beta-V1-Display-Medium.otf
```

This will create `GT-Mechanik-Beta-V1-Display-Medium.woff2` in the same directory.

### Alternative: Using Python fontTools
```bash
# Install fontTools
pip3 install fonttools[woff]

# Convert the font
pyftsubset fonts/GT-Mechanik-Beta-V1-Display-Medium.otf \
  --output-file=fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2 \
  --flavor=woff2 \
  --layout-features='*' \
  --unicodes='*'
```

## Option 3: Using FontForge (Advanced)

```bash
# Install FontForge
brew install fontforge

# Convert using FontForge script
fontforge -lang=ff -c 'Open($1); Generate($2)' \
  fonts/GT-Mechanik-Beta-V1-Display-Medium.otf \
  fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2
```

## After Conversion

Once you have the WOFF2 file:

1. **Place it in the fonts directory:**
   ```
   fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2
   ```

2. **The CSS is already updated** to use WOFF2 with OTF fallback

3. **Verify the file size:**
   ```bash
   ls -lh fonts/GT-Mechanik-Beta-V1-Display-Medium.*
   ```
   - OTF: ~32KB
   - WOFF2: Expected ~20-25KB (20-30% smaller)

4. **Test locally** to ensure the font loads correctly

## File Size Comparison

| Format | Size | Browser Support | Recommendation |
|--------|------|-----------------|----------------|
| OTF    | 32KB | All browsers    | Fallback only  |
| WOFF   | 24KB | IE9+, All modern | Good           |
| WOFF2  | 21KB | Modern only     | Best (primary) |

## Browser Support for WOFF2

✅ Chrome 36+ (2014)
✅ Firefox 39+ (2015)
✅ Safari 12+ (2018)
✅ Edge 14+ (2016)
✅ iOS Safari 10+ (2016)
✅ Android Chrome 36+ (2014)

**Recommendation:** Use WOFF2 as primary, keep OTF as fallback for older browsers.

## Current CSS Implementation

The CSS has been updated to use WOFF2 with OTF fallback:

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

This provides:
- Best performance (WOFF2) for modern browsers
- Fallback support (OTF) for older browsers
- Optimized loading with font-display: swap

## Troubleshooting

**Font not loading after conversion?**
- Clear browser cache (Cmd+Shift+R)
- Check file path is correct
- Verify WOFF2 file isn't corrupted (try opening in font viewer)
- Check browser console for errors

**File too large after conversion?**
- Some converters don't compress well
- Try a different converter (CloudConvert is usually best)
- Ensure you selected WOFF2, not WOFF

**Permission issues?**
```bash
chmod 644 fonts/GT-Mechanik-Beta-V1-Display-Medium.woff2
```

---

**Recommended:** Use CloudConvert for quickest, most reliable conversion.
