# Deployment Guide 🚀

## Quick Deploy to Vercel (Recommended)

### Prerequisites
- Vercel account (free): https://vercel.com/signup
- Git repository pushed to GitHub/GitLab

### Steps

1. **Build Storybook** (already done ✅)
   ```bash
   npm run build-storybook
   # Output: storybook-static/
   ```

2. **Deploy to Vercel**

   **Option A: Via Vercel CLI (fastest)**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Deploy
   cd storybook-static
   vercel --prod
   ```

   **Option B: Via Vercel Dashboard**
   - Go to https://vercel.com/new
   - Import your Git repository
   - Configure:
     - Framework Preset: Other
     - Build Command: `npm run build-storybook`
     - Output Directory: `storybook-static`
   - Click "Deploy"

3. **Update README.md**
   ```markdown
   ## 🚀 Live Demo
   
   **[View Storybook →](https://your-project.vercel.app)**
   ```

---

## Alternative: Deploy to Netlify

### Via Netlify CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
cd storybook-static
netlify deploy --prod
```

### Via Netlify Dashboard

1. Go to https://app.netlify.com/drop
2. Drag and drop the `storybook-static/` folder
3. Get your live URL

---

## Alternative: Deploy to GitHub Pages

### Steps

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy-storybook": "npm run build-storybook && gh-pages -d storybook-static"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy-storybook
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings > Pages
   - Source: Deploy from branch
   - Branch: `gh-pages` / root
   - Save

5. **Access at**: `https://your-username.github.io/your-repo-name/`

---

## Alternative: Deploy to Chromatic (Storybook's Platform)

### Steps

1. **Sign up**: https://www.chromatic.com/
2. **Install**
   ```bash
   npm install --save-dev chromatic
   ```
3. **Deploy**
   ```bash
   npx chromatic --project-token=<your-token>
   ```

**Benefits**: 
- Visual regression testing
- UI review
- Collaboration features
- Official Storybook integration

---

## Verification Checklist

After deployment, verify:

- ✅ All 11 stories load correctly
- ✅ Drag-and-drop works (test in Default story)
- ✅ Search functionality works
- ✅ Controls panel adjusts props
- ✅ Actions panel logs callbacks
- ✅ Mobile/Tablet stories show correct viewports
- ✅ Accessibility tab works (if enabled)
- ✅ No console errors

---

## Next Steps After Deployment

1. Copy the deployed URL
2. Update README.md with live link
3. Add URL to repository description
4. Add URL to assignment submission
5. Test the live link before submitting

---

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules/.cache
npm run build-storybook
```

### Missing Assets
- Check that `storybook-static/` contains all files
- Verify `index.html` exists
- Check that `assets/` folder is present

### 404 Errors
- For Vercel/Netlify: Ensure output directory is `storybook-static`
- For GitHub Pages: Ensure branch is `gh-pages`
- Check base URL configuration in `.storybook/main.ts`

---

## Estimated Time

- Vercel/Netlify: **5 minutes**
- GitHub Pages: **10 minutes**
- Chromatic: **5 minutes**

Choose the fastest option for your submission deadline! ⚡
