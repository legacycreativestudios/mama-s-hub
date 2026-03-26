import { useEffect, useState } from "react";
import { Flame, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface WelcomeCardProps {
  firstName: string;
}

const WelcomeCard = ({
  firstName = "Mama",
}: WelcomeCardProps) => {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-left-4 duration-700">
      <h1 className="text-2xl md:text-3xl lg:text-3xl font-black tracking-tight text-slate-900 leading-tight">
        {greeting}, <span className="text-brand-pink">{firstName}!</span>
      </h1>
    </div>
  );
};

export default WelcomeCard;
