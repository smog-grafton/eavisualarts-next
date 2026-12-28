import type {NextConfig} from 'next';

const portal='https://portal.eavisualarts.org';
/** Addresses from the previous website that people and search engines still have. */
const moved=(source:string,destination:string)=>({source,destination,permanent:true});
/** These parts still live on the portal. Temporary, so they can move here later. */
const onPortal=(source:string,destination=source)=>({source,destination:`${portal}${destination}`,permanent:false});

const config:NextConfig={
 distDir:process.env.NEXT_DIST_DIR||'.next',
 poweredByHeader:false,
 images:{
  remotePatterns:[{protocol:'https',hostname:'portal.eavisualarts.org',pathname:'/storage/**'}],
  // Every upload gets its own file name, so a resized copy never goes out of date.
  minimumCacheTTL:60*60*24*31,deviceSizes:[640,828,1200,1920],imageSizes:[128,256,384],
 },
 /** A second way to a PDF, used by the reader when the direct connection stalls. */
 async rewrites(){const api=process.env.EAVA_API_BASE_URL?.replace(/\/$/,'');return api?[{source:'/documents/:slug',destination:`${api}/resources/:slug/document`}]:[]},
 async headers(){return [
  {source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'SAMEORIGIN'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}]},
  {source:'/:folder(images|media)/:path*',headers:[{key:'Cache-Control',value:'public, max-age=86400, stale-while-revalidate=604800'}]},
 ]},
 async redirects(){return [
  moved('/blog','/news'),moved('/blog/category/:slug','/news?category=:slug'),moved('/blog/tag/:slug','/news?tag=:slug'),moved('/blog/search','/news'),moved('/blog/:slug','/news/:slug'),
  moved('/home','/'),moved('/about','/#our-story'),moved('/projects','/our-work'),moved('/programs/search','/programs'),
  moved('/resources','/learning'),moved('/resources/:slug','/learning/:slug'),moved('/resources/:slug/:action(download|view)','/learning/:slug'),
  moved('/campaigns/search','/campaigns'),moved('/campaigns/category/:slug','/campaigns?category=:slug'),moved('/campaigns/tag/:slug','/campaigns'),moved('/petitions/:path*','/campaigns'),
  {source:'/fellowship',destination:'https://fellowship.eavisualarts.org/',permanent:false},{source:'/residency',destination:'https://apply.eavisualarts.org/',permanent:false},
  onPortal('/storage/:path*'),onPortal('/donate','/donations'),onPortal('/donations/:path*'),onPortal('/petition/verify/:token'),onPortal('/newsletter/unsubscribe'),
  onPortal('/gallery/:path*'),onPortal('/videos/:path*'),onPortal('/artworks/:path*'),onPortal('/grants/:path*'),onPortal('/volunteer','/volunteers'),onPortal('/volunteers/:path*'),onPortal('/faq'),
 ]},
};
export default config;
