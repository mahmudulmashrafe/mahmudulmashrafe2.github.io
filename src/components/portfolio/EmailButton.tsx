"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, Check, Copy, ExternalLink, Inbox } from "lucide-react";
import { FaEnvelope } from "react-icons/fa6";
import { site } from "@/content/site";

interface EmailButtonProps {
  variant: "header" | "footer";
}

export function EmailButton({ variant }: EmailButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email.address);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1500);
    } catch {
      /* ignore */
    }
  };

  const handleOpenMailbox = () => {
    window.location.href = site.email.mailto;
    setOpen(false);
  };

  const handleOpenGmail = () => {
    window.open(site.email.gmail, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div ref={menuRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Send email options (Mailbox or Gmail)"
        title="Email Mahmudul Mashrafe (Mailbox or Gmail)"
        className={
          variant === "header"
            ? "grid place-items-center h-8 w-8 rounded-full text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus:outline-none"
            : "grid place-items-center h-8 w-8 rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-accent hover:bg-surface-sunken transition-all shadow-2xs cursor-pointer focus:outline-none"
        }
      >
        {variant === "header" ? (
          <Mail className="h-4 w-4" />
        ) : (
          <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {/* Interactive Options Dropdown */}
      {open && (
        <div
          role="menu"
          aria-label="Email options"
          className={`absolute z-[70] w-64 rounded-2xl glass p-2 border border-border shadow-soft animate-in fade-in zoom-in-95 duration-150 ${
            variant === "header"
              ? "top-full right-0 mt-2"
              : "bottom-full right-0 mb-2 sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
          }`}
        >
          <div className="px-3 py-1.5 border-b border-border/60">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Contact via Email
            </p>
            <p className="text-xs font-semibold text-foreground truncate mt-0.5">
              {site.email.address}
            </p>
          </div>

          <div className="pt-1 space-y-0.5">
            {/* Option 1: Gmail Web Compose */}
            <button
              type="button"
              role="menuitem"
              onClick={handleOpenGmail}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-xs font-medium text-foreground hover:bg-surface-sunken hover:text-accent transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <div className="min-w-0">
                  <span className="block font-semibold">Open in Gmail</span>
                  <span className="block text-[10px] text-muted-foreground font-mono">
                    mail.google.com
                  </span>
                </div>
              </div>
              <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-accent shrink-0" />
            </button>

            {/* Option 2: Default Device Mailbox */}
            <button
              type="button"
              role="menuitem"
              onClick={handleOpenMailbox}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-xs font-medium text-foreground hover:bg-surface-sunken hover:text-accent transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Inbox className="h-4 w-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <span className="block font-semibold">Open in Mailbox App</span>
                  <span className="block text-[10px] text-muted-foreground font-mono">
                    Apple Mail, Outlook, etc.
                  </span>
                </div>
              </div>
              <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-accent shrink-0" />
            </button>

            {/* Option 3: Copy Address */}
            <button
              type="button"
              role="menuitem"
              onClick={handleCopy}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-xs font-medium text-foreground hover:bg-surface-sunken hover:text-accent transition-colors cursor-pointer group border-t border-border/40 mt-1"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
                <span className="truncate">
                  {copied ? "Copied to clipboard!" : "Copy email address"}
                </span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
