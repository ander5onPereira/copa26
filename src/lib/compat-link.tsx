import { NavLink } from "react-router-dom";
import type { NavLinkProps } from "react-router-dom";
import React from "react";

function resolveTo(to: string, params?: Record<string, any>) {
  if (!params) return to;
  return to.replace(/\$([a-zA-Z0-9_]+)/g, (_, k) => String(params[k] ?? ""));
}

type ExtraProps = {
  params?: Record<string, any>;
  activeProps?: Partial<NavLinkProps> & { className?: string };
};

export default function Link({ to, params, activeProps, className, ...rest }: any & ExtraProps) {
  const resolved = resolveTo(to, params);
  if (activeProps) {
    return (
      <NavLink
        to={resolved}
        {...(rest as any)}
        className={({ isActive }) =>
          isActive ? [className, activeProps.className].filter(Boolean).join(" ") : className
        }
      />
    );
  }
  return <NavLink to={resolved} {...(rest as any)} className={className} />;
}
