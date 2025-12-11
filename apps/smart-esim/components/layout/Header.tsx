"use client";

import Logo from "@/components/layout/Logo";
import Navbar from "@/components/layout/Navbar";
import { usePathname } from "next/navigation";

function Header() {
  const pathname = usePathname();

  const isBlogDetailPage = /^\/blog\/[^/]+\/[^/]+\/?$/.test(pathname);

  const yellowBgRoutes = [
    "/blogs/",
    "/esim/",
    "/regional/",
    "/global/",
    "/about-us/",
    "/contact-us/",
    "/help-center/",
    "/esim-compatible/",
    "/faqs/",
    "/refund-policy/",
    "/privacy-policy/",
    "/terms/"
  ];

  const bgClass =
    pathname === "/"
      ? "bg-secondary-green/10"
      : isBlogDetailPage || yellowBgRoutes.includes(pathname)
        ? "bg-primary-lightest"
        : "bg-white";

  return (
    <header className={`w-full ${bgClass}`}>
      <div className="container flex items-center justify-between pt-9">
        <Logo />
        <Navbar />
      </div>
    </header>
  );
}

export default Header;
