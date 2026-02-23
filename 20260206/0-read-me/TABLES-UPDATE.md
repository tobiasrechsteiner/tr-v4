# Tables Update Summary

## Changes Made: January 23, 2026

### Structure Change
**Before:** Single combined timeline list
**After:** Four separate categorized sections

### New Sections

#### 1. Talks & Workshops (11 entries)
- Format: Year | Format | Context/Role | Location
- Entries from 2015-2022
- Includes workshops, talks, masterclasses, and lectures

#### 2. Writing & Media (6 entries)
- Format: Year | Format | Title/Topic | Publication
- Entries from 2016-2022
- Includes articles, interviews, and podcasts

#### 3. Exhibitions (5 entries)
- Format: Year | Exhibition | Context | Location
- Entries from 2014-2018
- Group shows and curated exhibitions

#### 4. Academic Work (1 entry)
- Format: Year | Format | Title | Location
- Master's Thesis (2020)

### Data Source
All data imported from: `Tobias_Rechsteiner_Selected_Work.xlsx`
- Sheet 1: Talks & Workshops
- Sheet 2: Writing & Media
- Sheet 3: Exhibitions
- Sheet 4: Academic Work

### HTML Structure

Each section follows this pattern:
```html
<div class="list-section">
  <h3>Section Title</h3>
  <div class="list">
    <div class="columns">
      <div class="one">Year</div>
      <div class="two">Format</div>
      <div class="three">Description</div>
      <div class="four">Location</div>
    </div>
    <!-- More rows... -->
  </div>
</div>
```

### CSS Updates

Added new styles:

```css
h3 {
  font-weight: normal;
  font-size: 1em;
  margin: 2em 0 1em 0;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.list-section {
  margin-bottom: 3em;
}

.list-section:last-of-type {
  margin-bottom: 1.5em;
}
```

### Visual Changes

1. **Section Headers:** Uppercase h3 headers separate each category
2. **Spacing:** More breathing room between sections (3em)
3. **Organization:** Clearer categorization of work types
4. **Consistency:** Same grid structure across all sections

### Content Updates

**Removed from old list:**
- Mixed chronological entries
- Inconsistent categorization

**New organization benefits:**
- Easier to scan by category
- Better professional presentation
- Clear separation of work types
- Maintains chronological order within each category

### Files Modified

1. **index.html**
   - Replaced single `<div class="list">` with four `<div class="list-section">` blocks
   - Added h3 headers for each section
   - Updated content from Excel data

2. **style.css**
   - Added h3 styling
   - Added .list-section styling
   - Maintained existing .list and .columns styling

### Testing

To test locally:
```bash
cd "/Users/tobiasrechsteiner/Dropbox (Personal)/X-Localhost/tr-v4"
python3 -m http.server 8000
```
Visit: http://localhost:8000

### Responsive Behavior

- Desktop: 4-column grid maintained for all sections
- Mobile: Adapts same as before (3 columns, location hidden)
- Section headers stack properly in column layout

---

**Status:** Complete
**Data Source:** Excel spreadsheet parsed successfully
**Structure:** Four distinct sections
**Ready for:** Review and deployment
