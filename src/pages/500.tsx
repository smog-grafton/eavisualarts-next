import Head from 'next/head';

/** Shown when a page is opened for the very first time while the CMS is down. Next only looks for this page here, not in src/app. */
export default function ServerError(){
 return <><Head><title>EAVA Artists</title><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex"/></Head>
  <main style={{minHeight:'100vh',boxSizing:'border-box',display:'grid',alignContent:'center',justifyItems:'start',gap:18,padding:'40px clamp(24px, 8vw, 120px)',background:'#fff',color:'#182c39',font:'18px/1.55 Arial, sans-serif'}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/images/logo-on-white.png" alt="EAVA Artists" width={130} height={96}/>
   <h1 style={{margin:0,font:'700 clamp(34px, 5vw, 60px)/1.15 Georgia, serif'}}>We couldn’t load this page.</h1>
   <p style={{margin:0}}>This is usually brief. Please try again in a moment.</p>
   <p style={{margin:0,display:'flex',flexWrap:'wrap',gap:'14px 28px',alignItems:'center'}}><a href="" style={{padding:'14px 24px',background:'#f39c12',color:'#182c39',fontWeight:700,textDecoration:'none'}}>Try again</a>
    {/* A full load, because the app may be the part that failed. */}
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
    <a href="/" style={{color:'#182c39',fontWeight:700}}>Go to the homepage</a></p>
  </main></>;
}
