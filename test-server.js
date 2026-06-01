/**
 * Test server to verify redirects work in a Node.js environment
 * This mimics how WP Engine Atlas would handle Gatsby redirects
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 8888;

// Load redirect configuration from gatsby-node.js
// In production (WP Engine Atlas), Gatsby handles this automatically
const redirects = [
  { fromPath: '/old-page', toPath: '/destination', statusCode: 301 },
  { fromPath: '/redirect-test', toPath: '/destination', statusCode: 301 },
  { fromPath: '/blog/*', toPath: '/destination', statusCode: 301 },
  { fromPath: '/old-blog/*', toPath: '/destination/*', statusCode: 301 },
];

// Handle redirects using middleware (MUST be before static files)
app.use((req, res, next) => {
  for (const redirect of redirects) {
    const fromPath = redirect.fromPath.replace(/\*/g, '(.*)');
    const fromRegex = new RegExp(`^${fromPath}$`);
    const match = req.path.match(fromRegex);

    if (match) {
      let toPath = redirect.toPath;

      // Handle splat redirects
      if (redirect.toPath.includes('*') && redirect.fromPath.includes('*')) {
        if (match[1]) {
          toPath = redirect.toPath.replace('*', match[1]);
        }
      }

      console.log(`✓ Redirecting ${req.path} -> ${toPath} (${redirect.statusCode})`);
      return res.redirect(redirect.statusCode, toPath);
    }
  }
  next();
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Handle SPA routing - serve index.html for non-file requests
app.use((req, res) => {
  const filePath = path.join(__dirname, 'public', req.path, 'index.html');
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).send('Not Found');
  }
});

app.listen(PORT, () => {
  console.log(`\nTest server running at http://localhost:${PORT}`);
  console.log('\nTest these redirects:');
  console.log(`  curl -I http://localhost:${PORT}/old-page`);
  console.log(`  curl -I http://localhost:${PORT}/redirect-test`);
  console.log(`  curl -I http://localhost:${PORT}/blog/anything`);
  console.log(`  curl -I http://localhost:${PORT}/old-blog/some/path`);
  console.log('\nExpected: All should return 301 redirects\n');
});
