import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pages = Object.keys(require('./content/seo.json').pages).filter(page => page !== 'index');
export default {
  trailingSlash: true,
  async headers(){return [{source:'/:path*',headers:[
    {key:'X-Content-Type-Options',value:'nosniff'},
    {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
    {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
    {key:'Content-Security-Policy',value:"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"}
  ]},{source:'/site/assets/:path*',headers:[{key:'Cache-Control',value:'public, max-age=3600, must-revalidate'}]}]},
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
