import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "select2/dist/css/select2.min.css";
import "./globals.css";
import BootstrapClient from "@/components/layout/BootstrapClient";
import IconSprite from "@/components/ui/IconSprite";
import Preloader from "@/components/ui/Preloader";
import ComingSoonModal from "@/components/layout/ComingSoonModal";
import BodyClass from "@/components/layout/BodyClass";
import MetaPixel from "@/components/layout/MetaPixel";

export const metadata: Metadata = {
  title: "MPT",
  description: "Moms Pops Tots",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="/assets/css/style.css" rel="stylesheet" />
        {/* Microsoft Clarity (visitor analytics) – project zk7keyroao */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zk7keyroao");`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <MetaPixel />
        <Preloader />
        <noscript><style>{`.preloader{display:none}`}</style></noscript>
        <IconSprite />
        {children}
        <BootstrapClient />
        <ComingSoonModal />
        <BodyClass />
      </body>
    </html>
  );
}
