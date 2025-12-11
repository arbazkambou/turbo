"use client";
import { Button } from "@workspace/ui/components/button";
import { usePathname } from "next/navigation";

interface PropsType {
  item: {
    href: string;
    label: string;
  };
}
function NavigationButton({ item }: PropsType) {
  const pathName = usePathname();
  return (
    <Button
      variant={"secondary"}
      className={`rounded-lg border border-muted ${pathName === item.href && "bg-primary text-background"} text-xs md:text-sm font-400 rounded-4xl md:rounded-2xl md:font-medium hover:bg-primary hover:text-background cursor-pointer`}
    >
      {item.label}
    </Button>
  );
}

export default NavigationButton;
