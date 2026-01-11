import React from 'react'
import Link from "next/link";
import Image from "next/image";

const NavBar = () => {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
               <Link href="/" className="logo">
                   <Image src="/icon/logo.png" alt="logo" width={24} height={24} />
               </Link>
                <ul>
                    <Link href="/">Home</Link>
                    <Link href="/">Events</Link>
                    <Link href="/">Create Event</Link>
                </ul>
            </nav>

        </header>
    )
}
export default NavBar
