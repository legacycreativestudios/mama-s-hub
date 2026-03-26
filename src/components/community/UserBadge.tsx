import React from "react";
import { 
  User, 
  GraduationCap, 
  Store, 
  Building2 
} from "lucide-react";
import { cn } from "@/lib/utils";

export type UserRole = "member" | "mentor" | "merchant" | "sponsor";

interface UserBadgeProps {
  role: UserRole;
  className?: string;
  showIcon?: boolean;
}

const roleConfigs = {
  member: {
    icon: User,
    label: "Member",
    color: "bg-brand-pink/10 text-brand-pink border-brand-pink/20",
  },
  mentor: {
    icon: GraduationCap,
    label: "Mentor",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  merchant: {
    icon: Store,
    label: "Merchant",
    color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  },
  sponsor: {
    icon: Building2,
    label: "Sponsor",
    color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  },
};

const UserBadge = ({ role, className, showIcon = true }: UserBadgeProps) => {
  const config = roleConfigs[role] || roleConfigs.member;
  const Icon = config.icon;

  return (
    <div className={cn(
      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider",
      config.color,
      className
    )}>
      {showIcon && <Icon className="w-3 h-3" />}
      <span>{config.label}</span>
    </div>
  );
};

export default UserBadge;
