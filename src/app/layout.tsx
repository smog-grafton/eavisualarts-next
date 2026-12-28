import type {Metadata,Viewport} from 'next';
import {Barlow,Barlow_Condensed,Libre_Baskerville} from 'next/font/google';
import Header from '@/components/header';
import Footer from '@/components/footer';
import {liveContent} from '@/lib/api';
import {siteUrl} from '@/lib/site';
import {JsonLd} from '@/components/json-ld';
import './globals.css';
/** Finished pages are reused for a minute, then rebuilt in the background. See src/lib/api.ts. */
export const revalidate=60;
/** Only the headline font is fetched ahead of the page, so the others don't hold up the main photo. */
const text=Barlow({preload:false,subsets:['latin'],weight:['400','500','600','700'],variable:'--font-text',display:'swap'});
const label=Barlow_Condensed({preload:false,subsets:['latin'],weight:['500','600','700'],variable:'--font-label',display:'swap'});
const title=Libre_Baskerville({subsets:['latin'],weight:['400','700'],variable:'--font-title',display:'swap'});
export const viewport:Viewport={themeColor:'#182c39'};
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'EAVA Artists | Art makes human rights visible',template:'%s | EAVA Artists'},description:'EAVA Artists uses art, film and journalism to make human rights visible across East Africa.',openGraph:{siteName:'EAVA Artists',locale:'en_GB',type:'website',images:['/images/hero-mural.jpg']},twitter:{card:'summary_large_image'}};
export default async function Layout({children}:{children:React.ReactNode}){const organisation={'@context':'https://schema.org','@type':'NGO','@id':`${siteUrl}/#organisation`,name:'East African Visual Artists',alternateName:'EAVA Artists',url:siteUrl,logo:`${siteUrl}/images/logo.png`,email:'info@eavisualarts.org',address:{'@type':'PostalAddress',streetAddress:'Plot 252, Block 4, Kabaka Anjagala Road',addressLocality:'Kampala',addressCountry:'UG'},sameAs:['https://www.instagram.com/eavaartists/','https://www.facebook.com/Eastafricavisual.artists','https://www.youtube.com/@eavaartists']};let searchItems:Awaited<ReturnType<typeof liveContent.search>>=[];try{searchItems=await liveContent.search('art')}catch{}return <html lang="en" className={`${text.variable} ${label.variable} ${title.variable}`}><body><JsonLd data={organisation}/><a className="skip" href="#main">Skip to content</a><Header searchItems={searchItems}/><main id="main">{children}</main><Footer/></body></html>}
