
import { Button } from "@/components/ui/button";
import { MainNav } from "./MainNav";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center space-x-4">
          <span className="text-2xl font-bold text-medical-blue">CareVault</span>
        </div>
        <MainNav />
        <div className="ml-auto flex items-center space-x-4">
          <Button variant="outline">Log in</Button>
          <Button className="bg-medical-blue hover:bg-medical-green">Sign up</Button>
        </div>
      </div>
    </header>
  );
};
