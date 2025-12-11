import CartDetailSheet from "@/components/cart/CartDetailSheet";
import FloatingBottomNav from "@/components/layout/FloatingBottomNav";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AuthProvider from "@workspace/core/providers/AuthProvider";
import ReactQueryProvider from "@workspace/core/providers/ReactQueryProvider";
import ReduxProvider from "@workspace/core/providers/ReduxProvider";
import SessionProvider from "@workspace/core/providers/SessionProvider";
import { ThemeProvider } from "@workspace/core/providers/ThemeProvider";
import { Toaster } from "@workspace/ui/components/sonner";
import "@workspace/ui/white-label.css";
import { Montserrat, Poppins, Work_Sans } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";

const sans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          strategy="lazyOnload"
          src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
        />
      </head>
      {/* <Suspense> */}
      <body
        className={`${sans.variable} ${montserrat.variable} ${poppins.variable}  relative bg-background font-sans text-lg font-400`}
      >
        <SessionProvider>
          <AuthProvider>
            <ReduxProvider>
              <ThemeProvider>
                <ReactQueryProvider>
                  <Toaster richColors closeButton position="top-center" />
                  <Suspense>
                    <Header />
                  </Suspense>
                  {children}
                  <CartDetailSheet />
                  <Footer />
                </ReactQueryProvider>
                <Suspense>
                  <FloatingBottomNav />
                </Suspense>
              </ThemeProvider>
            </ReduxProvider>
          </AuthProvider>
        </SessionProvider>
      </body>
      {/* </Suspense> */}
    </html>
  );
}
