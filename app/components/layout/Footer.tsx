import React from "react";
import Link from "next/link";

interface FooterLinkSectionProps {
  title: string;
  links: { name: string; url: string; external?: boolean }[];
}

function FooterLinkSection({ title, links }: FooterLinkSectionProps) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold text-gray-800">{title}</h4>
      <ul className="p-0 m-0 space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            {link.external ? (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link
                href={link.url}
                className="text-sm text-neutral-500 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="px-0 py-12 border-t border-gray-200 text-black bg-gray-50">
      <div className="grid gap-12 px-6 mx-auto max-w-screen-lg grid-cols-2 md:grid-cols-4">
        <FooterLinkSection
          title="About"
          links={[
            { name: "About us", url: "/about-us" },
            { name: "Blog", url: "/blogs" },
            { name: "Careers", url: "/careers" },
          ]}
        />
        <FooterLinkSection
          title="Legal"
          links={[
            { name: "Privacy Policy", url: "/privacy-policy" },
            { name: "Terms of Service", url: "/terms" },
            { name: "Information Security", url: "/information-security" },
          ]}
        />
        <FooterLinkSection
          title="Help"
          links={[
            { name: "Developer document", url: "/docs" },
            { name: "Support", url: "/contact" },
            { name: "Contact Us", url: "/contact" },
          ]}
        />
        <FooterLinkSection
          title="Connect"
          links={[
            { name: "YouTube", url: "https://www.youtube.com/@Justamoment436", external: true },
            { name: "TikTok", url: "https://www.tiktok.com/@justamomentdev", external: true },
            { name: "Facebook", url: "https://www.facebook.com/share/g/17VpYCCF5J", external: true },
          ]}
        />
      </div>

      <div className="text-center text-sm text-neutral-400 mt-8">
        © {new Date().getFullYear()} <strong>TTS For Free</strong>. All rights reserved.
      </div>
    </footer>
  );
}
