import CartDetailSheet from "@/components/cart/CartDetailSheet";
import FloatingBottomNav from "@/components/layout/FloatingBottomNav";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AuthProvider from "@workspace/core/providers/AuthProvider";
import ReactQueryProvider from "@workspace/core/providers/ReactQueryProvider";
import ReduxProvider from "@workspace/core/providers/ReduxProvider";
import { ThemeProvider } from "@workspace/core/providers/ThemeProvider";
import { Toaster } from "@workspace/ui/components/sonner";
import "@workspace/ui/smart-esim.css";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import SessionProvider from "@workspace/core/providers/SessionProvider";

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
        className={`$ ${poppins.variable}  relative bg-background font-poppins text-lg font-400`}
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
