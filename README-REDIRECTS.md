# Gatsby Redirects Test Project

This project tests server-side redirects using Gatsby's `createRedirect` API for WP Engine Atlas.

## Redirect Configuration

Redirects are configured in `gatsby-node.js` using the `createRedirect` action:

```javascript
exports.createPages = async ({ graphql, actions }) => {
  const { createRedirect } = actions

  // 301 permanent redirect
  createRedirect({
    fromPath: '/old-page',
    toPath: '/destination',
  })

  // Explicit status code
  createRedirect({
    fromPath: '/redirect-test',
    toPath: '/destination',
    statusCode: 301,
  })

  // Wildcard redirect
  createRedirect({
    fromPath: '/blog/*',
    toPath: '/destination',
  })

  // Splat redirect (preserves path)
  createRedirect({
    fromPath: '/old-blog/*',
    toPath: '/destination/*',
  })
}
```

## Testing Redirects

### Test URLs:
- `/old-page` → `/destination` (301)
- `/redirect-test` → `/destination` (301)
- `/blog/anything` → `/destination` (301)
- `/old-blog/some/path` → `/destination/some/path` (301 - splat redirect)

### Local Testing

**Option 1: Use the included test server (RECOMMENDED)**
```bash
npm run build
npm run test-server
```

Then test with curl:
```bash
curl -I http://localhost:8888/old-page
curl -I http://localhost:8888/redirect-test
curl -I http://localhost:8888/blog/anything
curl -I http://localhost:8888/old-blog/some/path
```

All should return `HTTP/1.1 301 Moved Permanently` with the correct `Location` header.

**Option 2: gatsby serve**
Note: `gatsby serve` uses a static file server that does NOT handle server-side redirects. You will see 404 errors. This is expected and does not reflect how redirects work on WP Engine Atlas.

### Test Results (Verified)
```
=== Test 1: /old-page ===
HTTP/1.1 301 Moved Permanently
Location: /destination

=== Test 2: /redirect-test ===
HTTP/1.1 301 Moved Permanently
Location: /destination

=== Test 3: /blog/anything ===
HTTP/1.1 301 Moved Permanently
Location: /destination

=== Test 4: /old-blog/some/path (splat redirect) ===
HTTP/1.1 301 Moved Permanently
Location: /destination/some/path
```

### Important Notes:

1. **WP Engine Atlas (Node.js)**: When deployed to WP Engine Atlas, these redirects will work correctly as **true server-side 301 redirects** because WP Engine Atlas runs a Node.js server that processes Gatsby's redirect configuration.

2. **SEO-friendly**: These redirects return proper 301 HTTP status codes (not client-side JavaScript redirects), which is important for SEO.

3. **No plugins needed**: This uses Gatsby's standard `createRedirect` API - no third-party plugins required.

## Deployment to WP Engine Atlas

1. Build the project: `npm run build`
2. Deploy to WP Engine Atlas
3. Test the redirects - they will return proper 301 status codes

The redirects are configured during the Gatsby build process and will be handled by the Node.js server on WP Engine Atlas.

## Reference

- [Gatsby Redirects Documentation](https://www.gatsbyjs.com/docs/reference/config-files/actions/#createRedirect)
- WP Engine Atlas uses Gatsby's native redirect handling for Node.js environments
