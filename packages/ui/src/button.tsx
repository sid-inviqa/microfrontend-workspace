"use client";

import { ReactNode } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export const Button = ({ children, className, ...rest }: ButtonProps) => {
  return (
    <button
      className={`bg-violet-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-violet-50 hover:text-violet-600 transition-colors ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
