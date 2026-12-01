import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "inverse" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap border px-[11px] py-2 text-[13px] font-medium leading-none select-none disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  inverse: "bg-inverse text-bg border-inverse hover:opacity-85",
  outline: "bg-transparent text-fg border-line hover:border-line-hover hover:bg-muted",
  ghost: "bg-transparent text-fg-muted border-transparent hover:text-fg hover:bg-muted",
};

type Common = {
  variant?: Variant;
  arrow?: boolean;
  trailing?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

type AsLink = Common & { href: string; external?: boolean } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;
type AsButton = Common & { href?: undefined } & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

export function buttonClass(variant: Variant = "outline", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({ variant = "outline", arrow, trailing, className, children, ...props }: AsLink | AsButton) {
  const inner = (
    <>
      {children}
      {arrow && <ArrowUpRight aria-hidden className="size-3.5 -ml-0.5" strokeWidth={1.75} />}
      {trailing}
    </>
  );
  const cls = buttonClass(variant, className);

  if (props.href !== undefined) {
    const { href, external, ...rest } = props as Omit<AsLink, keyof Common>;
    const isExternal = external || /^(https?:|mailto:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={cls}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  const { type = "button", ...rest } = props as Omit<AsButton, keyof Common>;
  return (
    <button type={type} className={cls} {...rest}>
      {inner}
    </button>
  );
}
