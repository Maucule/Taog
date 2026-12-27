"use client";

import Link from "next/link";
import { Check, Copy, Menu, X } from "lucide-react";
import {
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export function PatternBackground({
  children,
  className = "",
  dense = false,
}: {
  children?: ReactNode;
  className?: string;
  dense?: boolean;
}) {
  return (
    <div className={cn("pattern relative overflow-hidden", dense && "pattern-dense", className)}>
      {children}
    </div>
  );
}

export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}) {
  return <Tag className={cn("surface", className)}>{children}</Tag>;
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "light" | "dark";
}) {
  return (
    <span className={cn("badge", tone === "light" && "badge-light", tone === "dark" && "badge-dark")}>
      {children}
    </span>
  );
}

const buttonStyles = {
  primary: "button button-primary",
  secondary: "button button-secondary",
  ghost: "button button-ghost",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof buttonStyles }) {
  return (
    <button className={cn(buttonStyles[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cn(buttonStyles[variant], className)}>
      {children}
    </Link>
  );
}

export function Input({
  label,
  id,
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="field-label" htmlFor={id}>
      {label}
      <input id={id} className={cn("field", className)} {...props} />
    </label>
  );
}

export function Textarea({
  label,
  id,
  className = "",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="field-label" htmlFor={id}>
      {label}
      <textarea id={id} className={cn("field field-area", className)} {...props} />
    </label>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="icon-button modal-close" aria-label="Close modal" onClick={onClose}>
          <X size={18} />
        </button>
        <p className="eyebrow">Generated access</p>
        <h2 id="modal-title" className="display text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

export function LinkModal({ open, onClose, token }: { open: boolean; onClose: () => void; token: string }) {
  const [copied, setCopied] = useState(false);
  const link = `/m/${token}`;
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* clipboard unavailable in preview */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <Modal open={open} onClose={onClose} title="Your showcase link">
      <p className="muted mt-3">Share this path with your team or drop it in your next message.</p>
      <div className="link-row mt-6">
        <code>{link}</code>
        <Button variant="secondary" onClick={copyLink}>
          {copied ? (
            <>
              <Check size={15} /> Copied
            </>
          ) : (
            <>
              <Copy size={15} /> Copy
            </>
          )}
        </Button>
      </div>
    </Modal>
  );
}

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="wordmark" aria-label="Showcase home">
      <span></span>
      <span>TAOG</span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="shell nav-inner">
        <Wordmark />
        <nav className={cn("nav-links", open && "nav-links-open")} aria-label="Primary navigation">
          <Link href="#process" onClick={() => setOpen(false)}>
            Processo
          </Link>
        </nav>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Wordmark />
          <p className="muted footer-note">Para o próximo lançamento.</p>
        </div>
        <div className="footer-meta">
          <span>Estudo de interface / 2025</span>
          <span></span>
        </div>
      </div>
    </footer>
  );
}
