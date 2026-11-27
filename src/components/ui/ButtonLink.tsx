import type { ReactNode } from "react";

type ButtonSize = "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export const ButtonLink = ({ href, children, size = "md", external = false, className = "", onClick }: ButtonLinkProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-navy-950 shadow-[0_6px_16px_-8px_rgb(14_27_51/0.55)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:bg-accent-hover hover:shadow-[0_10px_22px_-10px_rgb(14_27_51/0.6)] active:translate-y-px ${sizeClasses[size]} ${className}`}
    >
      {children}
    </a>
  );
};
