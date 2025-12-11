"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs";
import { cn } from "@workspace/ui/lib/utils";
import RegisterForm from "@/components/auth/RegisterForm";

function AuthTabs() {
  const pathName = usePathname();
  const authTabs = [
    {
      label: "Login",
      href: "/login/",
      content: <LoginForm />,
    },
    {
      label: "Register",
      href: "/register/",
      content: <RegisterForm />,
    },
  ];

  return (
    <Tabs defaultValue={pathName} className="flex flex-col gap-6">
      <div className="flex items-center justify-center">
        <TabsList className="flex w-full justify-between h-15 rounded-[1.1875rem] bg-primary-light p-1">
          {authTabs.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              scroll={false}
              className="w-full"
            >
              <TabsTrigger
                value={item.href}
                className={cn(
                  "w-full rounded-[1.1875rem] h-15 border-0 text-sm sm:text-base transition-all",
                  "data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow",
                  "data-[state=inactive]:bg-transparent data-[state=inactive]:text-foreground-light",
                  "hover:bg-primary/10"
                )}
              >
                {item.label}
              </TabsTrigger>
            </Link>
          ))}
        </TabsList>
      </div>

      {authTabs.map((item) => (
        <TabsContent value={item.href} key={item.href}>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default AuthTabs;
