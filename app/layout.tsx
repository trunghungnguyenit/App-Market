import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";
import { Header } from "@/components/hearder";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bodyClass = clsx(
    "min-h-screen text-foreground bg-background font-sans antialiased",
    fontSans.variable,
  );

  return (
    <html suppressHydrationWarning lang="en">
      <body className={bodyClass}>
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          {/* Header */}
          <div className="flex min-h-screen w-full">
            <div className="w-full">
              <Header />
              <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
                {children}
              </main>
              {/* Footer */}
              <Footer />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
