'use client'
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { usePathname } from "next/navigation";
import { locales, localizePath, splitLocalePath } from "@/lib/i18n";

const LanguageSwitcher = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const labels = { en: "gb", nl: "nl" };
    const { pathname: canonicalPath } = splitLocalePath(pathname);

    return (
        <div className="relative flex">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center">
              <Icon className='w-4 h-4' icon="material-symbols:language" />
            </button>
            {isOpen && (
                <div className="absolute top-full -left-3 mt-2 bg-white shadow-lg">
                    {locales.map(lang => (
                        <a
                            key={lang}
                            href={localizePath(canonicalPath, lang)}
                            hrefLang={lang}
                            aria-label={lang === "nl" ? "Nederlands" : "English"}
                            className="flex items-center p-2 cursor-pointer hover:bg-gray-100"
                        >
                            <Icon icon={`flag:${labels[lang]}-4x3`} className="w-6 h-6"/>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};

export { LanguageSwitcher };
