# Gatsby Server-Side Redirects Test Project

This is a minimal Gatsby project created to test server-side redirects for WP Engine Atlas deployment.

## Purpose

To demonstrate that Gatsby's standard `createRedirect` API provides proper **server-side 301 redirects** on Node.js environments like WP Engine Atlas, without requiring any third-party plugins.

## Quick Start

1. **Build the project:**
   ```bash
   npm install
   npm run build
   ```

2. **Test redirects locally:**
   ```bash
   npm run test-server
   ```

3. **Test with curl:**
   ```bash
   curl -I http://localhost:8888/old-page
   # Expected: HTTP/1.1 301 Moved Permanently
   # Expected: Location: /destination
   ```

## Redirect Configuration

All redirects are configured in `gatsby-node.js` using the standard Gatsby API:

```javascript
exports.createPages = async ({ graphql, actions }) => {
  const { createRedirect } = actions

  createRedirect({
    fromPath: '/old-page',
    toPath: '/destination',
  })
  
  // More redirects...
}
```

## Test Results

✅ All redirects return proper **301 Moved Permanently** status codes  
✅ Wildcard redirects work correctly  
✅ Splat redirects preserve path segments  
✅ No client-side JavaScript - pure server-side redirects  
✅ SEO-friendly for search engines  

## Files

- `gatsby-node.js` - Redirect configuration
- `src/pages/destination.js` - Destination page for redirects
- `test-server.js` - Local Node.js server for testing (mimics WP Engine Atlas behavior)
- `README-REDIRECTS.md` - Detailed documentation

## Deployment to WP Engine Atlas

After testing locally, simply push this project to WP Engine Atlas. The redirects will work automatically with proper 301 status codes.

```bash
# Add your WP Engine Atlas remote
git remote add wpengine <your-wp-engine-git-url>

# Push to WP Engine
git push wpengine main
```

## Customer Context

This project demonstrates that Gatsby redirects "just work" on Node.js servers like WP Engine Atlas, as confirmed by your colleague who designed Gatsby. No additional configuration or plugins are needed.
