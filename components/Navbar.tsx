import React from 'react';
import Link from "next/link";
import Image from "next/image";
import NavbarItems from "@/components/NavbarItems";

import {
    ClerkProvider,
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from '@clerk/nextjs'

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link href="/" >
            <div className="flex items-center gap-2.5 cursor-pointer">
                <Image src="/images/logo.png"
                       alt="logo" width={40} height={40} />
            </div>

        </Link>
            <div className="flex items-center gap-8">
                <NavbarItems />
                <SignedOut>
                    <SignInButton>
                        <button className="btn-signin">Sign In</button>
                    </SignInButton>
                </SignedOut>

                <SignedIn>
                    <UserButton />
                </SignedIn>


            </div>
        </nav>
    );
};

export default Navbar;