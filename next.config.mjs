import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pages = Object.keys(require('./content/seo.json').pages).filter(page => page !== 'index');
export default {
  trailingSlash: true,
  async redirects() {
    return [
      { source: '/site/index.html', destination: '/', permanent: true },
      ...pages.map(page => ({ source: `/site/${page}.html`, destination: `/site/${page}/`, permanent: true }))
    ];
  },
  async rewrites() {
    return pages.map(page => ({ source: `/site/${page}/`, destination: `/site/${page}.html` }));
  }
};
