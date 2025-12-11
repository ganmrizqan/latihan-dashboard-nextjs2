"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const navItems = [
    { label: "Home", href: "/"},
    { label: "Content", href: "/content"},
    { label: "About", href: "/about"},
];

function NavLink({
    href,
    children,
}: {
    href: string;
    children: ReactNode;
}) {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={`block rounded-lg px-4 py-2 text-sm font-medium transition 
            ${
                isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-200"
            }`}
        >
            {children}
        </Link>
    );
}

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
            {/* Logo */}
            <div className="p-4 border-b">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                        L
                    </div>
                    <div>
                        <div className="font-semibold text-grey-900">Logo App</div>
                        <div className="text-xs text-grey-500">Next.js + Tailwind</div>
                    </div>
                 </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink key={item.href} href={item.href}>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t text-xs text-gray-400">
                © {new Date().getFullYear()} Gan Muhammad Rizqan
            </div>
        </aside>
    );
}