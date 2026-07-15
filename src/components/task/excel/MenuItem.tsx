"use client";

import { ReactNode } from "react";

interface MenuItemProps {
  icon?: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}

export default function MenuItem({
  icon,
  label,
  onClick,
  className = "",
}: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 w-full px-4 py-3 text-left text-sm transition-colors hover:bg-gray-100 ${className}`}
    >
      {icon}

      <span>{label}</span>
    </button>
  );
}
