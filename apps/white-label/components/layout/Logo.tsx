import logoDark from "@/assets/logos/yaalo-logo-dark.png";
import logo from "@/assets/logos/yaalo-logo.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Logo({ logoStyle }: { logoStyle?: "dark" | "light" }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  let logoImg;

  if (logoStyle === "dark") {
    logoImg = logoDark;
  } else if (logoStyle === "light") {
    logoImg = logo;
  } else if (isHome) {
    logoImg = logo;
  } else {
    logoImg = logoDark;
  }

  return (
    <Link
      href={"/"}
      className="relative h-10 w-[100px] md:h-[57px] md:w-[137px]"
    >
      <Image src={logoImg} fill alt="Yaalo logo" sizes="auto" priority />
    </Link>
  );
}

export default Logo;
