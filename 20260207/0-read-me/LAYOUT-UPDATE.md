# Layout Update: Single Column with Expandable Sections

## Changes Made: January 23, 2026

### Backups Created

✅ `variants/index.html` - Current version backup
✅ `variants/20260123/index.html` - Date-stamped backup

### Layout Changes

**Before:** 3-column layout (column-count: 3)
**After:** Single column at 50% width (width: 50%, max-width: 800px)

### Expandable Content

Implemented progressive disclosure with "Read more" functionality:

1. **First view:** Opening paragraph visible
2. **Click "Read more":** Next section expands
3. **Click again:** Next section expands
4. **Pattern repeats:** Through all 5 sections

### Content Sections

The bio is now divided into 5 expandable sections:

1. **Introduction** (always visible)
   - Core positioning statement
   
2. **Section 1** - Grilli Type (2018-present)
   - Role and responsibilities
   - Custom typeface work

3. **Section 2** - Teaching & Prolog
   - Typography instruction
   - Prolog co-founding and board role

4. **Section 3** - MBA Berlin
   - Business education
   - Change management thesis

5. **Section 4** - Eclat Zürich
   - Branding agency work
   - Corporate experience

6. **Section 5** - Early Career
   - Grotesk.cc, Raum No
   - University of the Arts

### HTML Structure

Each section is wrapped in a div with class="hidden" and unique ID:

```html
<div id="section-1" class="hidden">
  <p>Content...</p>
  <p><button class="read-more" data-target="section-2">Read more</button></p>
</div>
```

### CSS Updates

```css
/* Layout */
.bio {
  width: 50%;
  max-width: 800px;
}

/* Hidden sections */
.bio .hidden {
  display: none;
}

/* Read more button */
.bio .read-more {
  cursor: pointer;
  text-decoration: underline;
  border: none;
  background: none;
  font-family: inherit;
  font-size: inherit;
}
```

### JavaScript Functionality

Added `initReadMore()` function:
- Listens for button clicks
- Shows target section
- Hides clicked button
- Maintains reading flow

### Mobile Responsive

**Breakpoint:** 800px (unchanged)

**Mobile behavior:**
- Width: 100% (full width on mobile)
- Same expandable functionality
- Progressive disclosure maintained

### Benefits

1. **Progressive Disclosure:** Users read as much or little as they want
2. **Reduced Cognitive Load:** One section at a time
3. **Better Mobile Experience:** Shorter initial scroll
4. **Cleaner Layout:** Single focused column
5. **Maintained Reading Flow:** Natural progression through content

### Files Modified

- ✅ `index.html` - Restructured bio with expandable sections
- ✅ `style.css` - Single column layout + expandable styles
- ✅ `script.js` - Read more functionality

### Testing

View at: **http://localhost:8002**

Test the expandable sections by clicking "Read more" buttons to reveal each subsequent section.

---

**Status:** Complete
**Backups:** Created in variants/ folder
**Layout:** Single column at 50% width
**Functionality:** Progressive disclosure working
