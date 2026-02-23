# Quick Start Guide

Get your portfolio website up and running in minutes.

## 1. Test Locally

Open Terminal and navigate to the project directory:

```bash
cd "/Users/tobiasrechsteiner/Dropbox (Personal)/X-Localhost/tr-v4"
```

Start a local web server:

```bash
# Using Python 3 (recommended, comes pre-installed on macOS)
python3 -m http.server 8000
```

Open your browser and visit:
```
http://localhost:8000
```

## 2. Make Changes

### Update Content
Edit `index.html` directly in any text editor:
- Bio text (lines 31-67)
- Timeline entries (lines 71-209)
- Contact information

### Change Styles
Edit `style.css`:
- Colors: Modify `:root` variables at the top
- Fonts: Update font-family declarations
- Layout: Adjust grid columns, spacing, etc.

### Update Functionality
Edit `script.js`:
- Image hover mappings
- Link colors
- Add new features

## 3. Optimize Images

**Critical for performance!**

Follow the guide in `IMAGE-OPTIMIZATION.md`, or use this quick method:

1. Visit https://squoosh.app
2. Drag and drop each image
3. Select WebP format, 85% quality
4. Also export as JPG at 85% quality
5. Download and replace files

**Priority images to optimize:**
- `image/prolog.gif` (43MB → convert to MP4)
- `image/eclat.jpg` (1.6MB → ~250KB)
- `image/grotesk.jpg` (1.1MB → ~200KB)

## 4. Customize SEO

Open `index.html` and update:

**Line 10-14:** Update domain URLs
```html
<meta property="og:url" content="https://YOUR-DOMAIN.com/" />
```

**Line 17:** Update preview image path
```html
<meta property="og:image" content="https://YOUR-DOMAIN.com/image/preview.jpg" />
```

## 5. Deploy

### Via FTP/SFTP

1. **Get FTP credentials** from your hosting provider

2. **Use an FTP client:**
   - Download: [Cyberduck](https://cyberduck.io/) (free, macOS)
   - Or [FileZilla](https://filezilla-project.org/)

3. **Connect to your server:**
   - Host: ftp.yourdomain.com
   - Username: [from hosting]
   - Password: [from hosting]

4. **Upload these files/folders:**
   ```
   index.html
   style.css
   script.js
   fonts/
   image/
   .htaccess (if using Apache)
   ```

5. **Set permissions:**
   - Files: 644
   - Folders: 755

6. **Visit your website** and test!

## 6. Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All links work
- [ ] Images display properly
- [ ] Hover effects work
- [ ] Test on mobile device
- [ ] Check in multiple browsers

## Common Issues

**Images not loading?**
- Check file paths are correct
- Ensure images were uploaded
- Verify file permissions (644)

**Fonts not displaying?**
- Check fonts folder was uploaded
- Verify MIME types in .htaccess
- Clear browser cache

**Styles not applied?**
- Clear browser cache (Cmd+Shift+R on macOS)
- Check style.css was uploaded
- Verify file path in index.html

**JavaScript not working?**
- Open browser console (F12) to check for errors
- Verify script.js was uploaded
- Check file path in index.html

## Need Help?

1. Check `README.md` for detailed documentation
2. Check `TECHNICAL-IMPROVEMENTS.md` for what was changed
3. Check `IMAGE-OPTIMIZATION.md` for image help

## Quick Commands Reference

```bash
# Start local server
python3 -m http.server 8000

# Check file sizes
du -sh image/*

# List all files
ls -lh

# Find specific files
find . -name "*.jpg"
```

---

That's it! Your portfolio website is ready to go. 🚀
