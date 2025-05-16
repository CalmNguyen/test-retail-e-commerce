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
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href={link.url}
                            className="text-sm no-underline text-neutral-400">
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
                        { name: "Company", url: "https://docs.google.com/document/d/12tfwzpmFUM-pRazPDoBGcErzg4RVbLSLdi43RKIy5S0/edit?usp=sharing" },
                        { name: "Blog", url: "/blog" },
                        { name: "Careers", url: "https://docs.google.com/document/d/12tfwzpmFUM-pRazPDoBGcErzg4RVbLSLdi43RKIy5S0/edit?usp=sharing" }
                    ]}
                />
                <FooterLinkSection
                    title="Legal"
                    links={[
                        { name: "Privacy", url: "https://docs.google.com/document/d/1FFg_6b5YhKhTRs2rJOO1MooE3UHm-J3VJYecIJGp28Y/edit?usp=sharing" },
                        { name: "Terms", url: "/terms" },
                        { name: "Security", url: "https://docs.google.com/document/d/1sGOleVhL2gIMzgRmBZcbK-kf7iIJhS8JH8b0PTnZ6lg/edit?usp=sharing" }
                    ]}
                />
                <FooterLinkSection
                    title="Help"
                    links={[
                        { name: "Documentation", url: "/docs" },
                        { name: "Support", url: "https://docs.google.com/document/d/1XKNNZef9Tl5ZNZXqmWpNXQvAvlhDGjC-M8AkWlF5E3k/edit?usp=sharing" },
                        { name: "Contact", url: "https://docs.google.com/document/d/1XKNNZef9Tl5ZNZXqmWpNXQvAvlhDGjC-M8AkWlF5E3k/edit?usp=sharing" }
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

