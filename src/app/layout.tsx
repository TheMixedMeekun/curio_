import "./globals.css";
import "./original-production.css";
import "./galaxy-overrides.css";
import SiteNavigation from "@/components/site-navigation";
export const metadata={title:"Curio — Stay curious. Keep discovering.",description:"A universe of stories, expeditions, games and curious minds."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteNavigation/>{children}</body></html>}
