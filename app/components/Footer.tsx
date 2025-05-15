import React from "react";

interface FooterLinkSectionProps {
    title: string;
    links: any[];
}

function FooterLinkSection({ title, links }: FooterLinkSectionProps) {
    return (
        <div>
            <h4 className="mb-4 text-sm font-[510]">{title}</h4>
            <ul className="p-0 m-0">
                {links.map((link, index) => (
                    <li key={index} className="mb-2">
                        <a href={link.url} className="text-sm no-underline text-neutral-400">
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function Footer() {
    return (
        <footer className="px-0 py-12 border-t border-solid border-t-white border-t-opacity-10 text-black">
            <div className="grid gap-12 px-6 py-0 mx-auto my-0 max-w-screen-lg grid-cols-2 md:grid-cols-4">
                <FooterLinkSection
                    title="About"
                    links={[
                        { name: "Company", url: "/company" },
                        { name: "Blog", url: "/blog" },
                        { name: "Careers", url: "/careers" }
                    ]}
                />
                <FooterLinkSection
                    title="Legal"
                    links={[
                        { name: "Privacy", url: "/privacy" },
                        { name: "Terms", url: "/terms" },
                        { name: "Security", url: "/security" }
                    ]}
                />
                <FooterLinkSection
                    title="Help"
                    links={[
                        { name: "Documentation", url: "/docs" },
                        { name: "Support", url: "/support" },
                        { name: "Contact", url: "/contact" }
                    ]}
                />
                <FooterLinkSection
                    title="Connect"
                    links={[
                        { name: "Twitter", url: "https://twitter.com" },
                        { name: "GitHub", url: "https://github.com" },
                        { name: "Discord", url: "https://discord.com" }
                    ]}
                />
            </div>
        </footer>
    );
}

