# Portrait Update & Line Height Adjustment

## Changes Made: January 23, 2026

### 1. Portrait Hidden Until Bio Complete

**Previous:** Portrait visible at end of bio section
**Updated:** Portrait inside section-5 (hidden div)

The portrait now only appears after users click through all "Read more" buttons and reach the final section (Early Career).

### 2. Portrait Image Replaced

**Old Image:** `portrait-tobias-rechsteiner.jpg` (1.4MB)
**New Image:** `250822_Portraits_Prolog0099.jpg` (220KB)

This is a more optimized image that's ~85% smaller while maintaining quality.

### 3. Bio Line Height Increased

Created separate bio-specific styles to avoid affecting other elements:

```css
.bio {
  font-size: 1.5em;
  line-height: 1.8em;
}
```

**Benefits:**
- Better readability with increased line spacing
- Doesn't affect header, contact, or list line-heights
- Professional typographic spacing

### HTML Structure

```html
<div id="section-5" class="hidden">
  <p>Early Career content...</p>
  <figure>...</figure>
  <figcaption>...</figcaption>
  
  <!-- Portrait only visible after section-5 is revealed -->
  <figure class="portrait">
    <img src="image/250822_Portraits_Prolog0099.jpg" alt="Tobias Rechsteiner" />
    <figcaption>© Laurids Jensen</figcaption>
  </figure>
</div>
```

### Progressive Disclosure Flow

1. User sees introduction
2. Clicks "→ Where did this come from"
3. Clicks "→ How this connects to teaching"
4. Clicks "→ Why I studied management"
5. Clicks "→ What agency work taught me"
6. Clicks "→ Where I started"
7. **Section-5 reveals with portrait at the end**

This creates a reward/discovery moment for users who read the complete bio.

### Visual Impact

**Line Height:**
- Before: 1.3em (inherited from body)
- After: 1.8em (bio-specific)
- Increase: ~38% more vertical spacing
- Result: More comfortable reading experience

**Portrait Visibility:**
- Hidden by default
- Only visible after complete bio journey
- Creates sense of completion
- Personal connection at the end

### Files Modified

- ✅ `index.html` - Moved portrait into section-5
- ✅ `style.css` - Added bio-specific line-height
- ✅ Image: `250822_Portraits_Prolog0099.jpg` (220KB)

### Image Optimization

| Image | Size | Savings |
|-------|------|---------|
| Old portrait | 1.4MB | - |
| New portrait | 220KB | 84% smaller |

### CSS Changes

```css
/* General bio/contact container */
.bio,
.contact {
  width: 50%;
  max-width: 800px;
}

/* Bio-specific typography */
.bio {
  font-size: 1.5em;
  line-height: 1.8em;  /* Increased from body's 1.3em */
}
```

### Benefits

1. **Progressive Disclosure:** Portrait as final reveal
2. **Better Typography:** Improved line spacing for readability
3. **Optimized Performance:** 84% smaller image file
4. **Emotional Journey:** Portrait appears after full story
5. **Isolated Styles:** Line-height doesn't affect other elements

### Testing

Visit: **http://localhost:8002**

1. Read introduction
2. Click through all "Read more" buttons
3. Portrait appears at the end of section-5

---

**Status:** Complete
**Portrait:** Hidden in section-5, optimized file
**Line Height:** 1.8em (bio-specific)
**User Experience:** Progressive disclosure with final reveal
