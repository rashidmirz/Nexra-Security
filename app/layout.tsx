import Script from "next/script";
import seo from "../content/seo.json";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./tokens.css";
import "./globals.css";
import "../public/site/assets/motion.css";
import "../public/site/assets/products.css";
import "../public/site/assets/site-theme.css";
import "../public/site/assets/stories.css";
import "../public/site/assets/reference.css";
const display = localFont({src:"../node_modules/@fontsource/chakra-petch/files/chakra-petch-latin-600-normal.woff2",weight:"600",variable:"--display"});
const body = localFont({src:[{path:"../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2",weight:"400"},{path:"../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2",weight:"600"}],variable:"--body"});
const origin = "https://www.nexrasecurity.com";
export const metadata: Metadata = {
 metadataBase: new URL(origin),
 title: seo.pages.index.title,
 description: seo.pages.index.description,
 alternates: {canonical: "/"},
 robots: {index:true, follow:true, googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
 icons: {icon:"/site/assets/nexra-mark.svg"},
 openGraph: {type:"website",url:origin+"/",siteName:"Nexra Security",locale:"en_US",title:seo.pages.index.title,description:seo.pages.index.description,images:[{url:"/site/assets/nexra-logo.png",alt:"Nexra Security"}]},
 twitter: {card:"summary",title:seo.pages.index.title,description:seo.pages.index.description,images:["/site/assets/nexra-logo.png"]}
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={display.variable+" "+body.variable}><body>{children}<Script src="/site/assets/newsletter.js" strategy="afterInteractive"/></body></html>}

