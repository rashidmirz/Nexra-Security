import seo from "../content/seo.json";
import type { Metadata } from "next";

import "./tokens.css";

import "./globals.css";
import "../public/site/assets/motion.css";
import "../public/site/assets/products.css";
import "../public/site/assets/offerings.css";
import "../public/site/assets/site-theme.css";
import "../public/site/assets/stories.css";
import "../public/site/assets/reference.css";
import "../public/site/assets/audit.css";
const origin = "https://www.nexrasecurity.com";
export const metadata: Metadata = {
 metadataBase: new URL(origin),
 title: seo.pages.index.title,
 description: seo.pages.index.description,
 alternates: {canonical: "/"},
 robots: {index:true, follow:true, googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
 icons: {icon:"/site/assets/nexra-mark.svg"},
 openGraph: {type:"website",url:origin+"/",siteName:"Nexra Security",locale:"en_US",title:seo.pages.index.title,description:seo.pages.index.description,images:[{url:"/site/assets/nexra-social.webp",width:1200,height:630,alt:"Nexra Security: Expose cyber risk. Verify every fix."}]},
 twitter: {card:"summary_large_image",title:seo.pages.index.title,description:seo.pages.index.description,images:["/site/assets/nexra-social.webp"]}
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" ><body>{children}</body></html>}

