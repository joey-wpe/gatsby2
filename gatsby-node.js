/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

exports.createPages = async ({ graphql, actions }) => {
  const { createRedirect } = actions

  // Test redirect from /old-page to /destination (301 permanent)
  createRedirect({
    fromPath: '/old-page',
    toPath: '/destination/',
    isPermanent: true,
  })

  // Test redirect with explicit status code
  createRedirect({
    fromPath: '/redirect-test',
    toPath: '/destination/',
    statusCode: 301,
  })

  // Test wildcard redirect
  createRedirect({
    fromPath: '/blog/*',
    toPath: '/destination/',
    isPermanent: true,
  })

  // Test splat redirect (preserves path)
  createRedirect({
    fromPath: '/old-blog/*',
    toPath: '/destination/*',
    isPermanent: true,
  })
}
