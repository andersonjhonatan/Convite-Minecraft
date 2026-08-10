import type { Metadata,Viewport } from "next";
import { invitationConfig as config } from "./invitation-config";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL(config.site.url),title:config.site.title,description:config.site.description,applicationName:"Convite Minecraft",authors:[{name:"Anderson Jhonatan — K2 Tech"}],creator:"K2 Tech",keywords:["convite digital","convite interativo","aniversário infantil","Minecraft","K2 Tech"],alternates:{canonical:"/"},openGraph:{type:"website",locale:config.site.locale,url:"/",siteName:"Convite Minecraft",title:config.site.title,description:config.site.description,images:[{url:config.site.ogImage,width:768,height:432,alt:"Convite 3D em universo de blocos"}]},twitter:{card:"summary_large_image",title:config.site.title,description:config.site.description,images:[config.site.ogImage]},icons:{icon:[{url:"/favicon.svg?v=2",type:"image/svg+xml"}],shortcut:"/favicon.svg?v=2"}};
export const viewport:Viewport={themeColor:config.site.themeColor,colorScheme:"dark"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
