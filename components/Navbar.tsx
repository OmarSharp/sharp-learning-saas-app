import React from 'react';
import Link from "next/link";
import Image from "next/image";
import NavbarItems from "@/components/NavbarItems";

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link href="/" >
            <div className="flex items-center gap-2.5 cursor-pointer">
                <Image src="/images/logo.png"
                       alt="logo" width={32} height={32} />
            </div>

        </Link>
            <div className="flex items-center gap-8">
                <NavbarItems />
                <p>Sign In</p>

            </div>
        </nav>
    );
};

export default Navbar;