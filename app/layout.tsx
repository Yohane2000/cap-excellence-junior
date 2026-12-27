import type {Metadata,Viewport} from "next";
import "./globals.css";
export const metadata:Metadata={title:"CAP EXCELLENCE JUNIOR",description:"Apprendre. Comprendre. Réussir.",applicationName:"CAP Excellence Junior",manifest:"/manifest.webmanifest"};
export const viewport:Viewport={width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#102d60"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
