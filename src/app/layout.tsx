import type { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import {mockSearchProvider} from '@/lib/search';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://eavisualarts.org'),title:{default:'EAVA Artists | Art makes human rights visible',template:'%s | EAVA Artists'},description:'EAVA Artists uses art, film and journalism to make human rights visible across East Africa.',robots:{index:false,follow:false},openGraph:{siteName:'EAVA Artists',type:'website',images:['/images/hero-mural.jpg']}};
export default async function Layout({children}:{children:React.ReactNode}){const organisation={'@context':'https://schema.org','@type':'NGO',name:'East African Visual Artists',url:'https://eavisualarts.org',logo:'https://eavisualarts.org/images/logo.png'};const searchItems=await mockSearchProvider.list();return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organisation).replace(/</g,'\\u003c')}}/><a className="skip" href="#main">Skip to content</a><Header searchItems={searchItems}/><main id="main">{children}</main><Footer/></body></html>}
