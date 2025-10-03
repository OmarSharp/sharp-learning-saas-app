"use client"
import Link from "next/link";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

const NavItems = [
    {label: 'Home', href: '/'},
    {label: 'Courses', href: '/companins'},
    {label: 'My profile', href: '/my-journey'},
    {label: 'Subscriptions', href: '/subscription'},
]
const NavbarItems = () => {
    const path = usePathname();
    return (
        <nav className="flex items-center gap-4">
            {NavItems.map(({label, href})=>
            <Link href={href} key={label}
            className={cn(path === href && 'text-primary font-semibold')}>
                {label}
            </Link>
            )}
        </nav>
    );
};

export default NavbarItems;