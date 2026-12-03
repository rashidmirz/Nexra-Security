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
export const metadata: Metadata = {title:"Nexra Security | Exposure management for security teams", description:"Find your highest-risk exposures, assign fixes and keep retest evidence in one security workspace. Built in India.",icons:{icon:"/site/assets/nexra-mark.svg"},openGraph:{type:"website",title:"Nexra Security | From exposure to evidence",description:"See which exposures need attention and follow each fix through retesting."}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={display.variable+" "+body.variable}><body>{children}</body></html>}

