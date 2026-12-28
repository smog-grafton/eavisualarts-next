import type {NextConfig} from 'next';
const config:NextConfig={distDir:process.env.NEXT_DIST_DIR||'.next',async redirects(){return [{source:'/donations',destination:'https://portal.eavisualarts.org/donations',permanent:false},{source:'/blog',destination:'/news',permanent:true},{source:'/blog/category/:slug',destination:'/news?category=:slug',permanent:true},{source:'/blog/tag/:slug',destination:'/news?tag=:slug',permanent:true},{source:'/blog/search',destination:'/news',permanent:true},{source:'/blog/:slug',destination:'/news/:slug',permanent:true}]}};
export default config;
