# Dotted Border Update

## Change Made: January 23, 2026

### Updated List Divider Lines

**Before:** Solid lines between list items
```css
border-bottom: 1px solid var(--color-text);
```

**After:** Dotted lines between list items
```css
border-bottom: 1px dotted var(--color-text);
```

### Visual Impact

The divider lines between each row in all four list sections now display as dotted lines instead of solid lines, creating a lighter, more refined visual appearance.

### Affected Sections

- Talks & Workshops
- Writing & Media
- Exhibitions
- Academic Work

### CSS Location

**File:** `style.css`
**Line:** 156
**Selector:** `.list .columns`

### Other Borders (Unchanged)

The following borders remain solid as intended:
- Link underlines (`a` elements)
- Link hover states (`a:hover`)

### Browser Compatibility

The `border-style: dotted` property is supported in all browsers:
- ✅ All modern browsers
- ✅ Internet Explorer 4+
- ✅ Mobile browsers

### Visual Consistency

The dotted style provides:
- Lighter visual weight
- Better spacing perception
- Professional, refined appearance
- Consistency with common design patterns

---

**Status:** Complete
**Testing:** View at http://localhost:8002
