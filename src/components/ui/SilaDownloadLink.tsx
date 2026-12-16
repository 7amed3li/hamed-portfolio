"use client";

import type { ReactNode } from "react";

type SilaDownloadLinkProps = {
  href: string;
  id: string;
  lang: string;
  placement: "hero" | "bottom";
  version: string;
  className?: string;
  children: ReactNode;
};

export default function SilaDownloadLink({
  href,
  id,
  lang,
  placement,
  version,
  className,
  children,
}: SilaDownloadLinkProps) {
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        void import("@vercel/analytics")
          .then(({ track }) =>
            track("sila_download_click", {
              lang,
              placement,
              version,
              source: "github_release",
            }),
          )
          .catch(() => {});
      }}
    >
      {children}
    </a>
  );
}
