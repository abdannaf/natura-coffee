import React, { useState } from 'react';
import { Coffee, Menu, MessageCircle, X } from 'lucide-react';

function Nav() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: "#home", text: "Home" },
        { href: "#about", text: "Tentang" },
        { href: "#menu", text: "Menu" },
        { href: "#paket", text: "Paket" },
        { href: "#gallery", text: "Gallery" },
        { href: "#contact", text: "Kontak" }
    ];

    return (
        <nav className='fixed top-0 left-0 right-0 w-full z-[1000] border-b border-white/10 bg-[#2e211b]/92 text-white shadow-lg backdrop-blur-[14px] transition-all duration-300'>
            <div className='max-w-6xl mx-auto w-full flex justify-between items-center px-6 py-4'>
                <a href="#home" className='flex items-center gap-2 font-semibold text-xl'>
                    <span className='grid h-9 w-9 place-items-center rounded-lg bg-[#f6d47b] text-[#2e211b]'>
                        <Coffee size={20} />
                    </span>
                    NaturaCoffee
                </a>

                <ul className='hidden lg:flex items-center gap-7'>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a 
                                href={link.href} 
                                className='text-sm font-medium text-white/82 transition-all duration-300 hover:text-[#f6d47b]'
                            >
                                {link.text}
                            </a>
                        </li>
                    ))}
                </ul>

                <a href="https://wa.me/6281234567890?text=Halo%20NaturaCoffee,%20saya%20ingin%20order" className='hidden lg:inline-flex items-center gap-2 rounded-lg bg-[#f6d47b] px-4 py-2.5 text-sm font-semibold text-[#261b11] transition-all duration-300 hover:bg-[#efc75f]'>
                    <MessageCircle size={17} />
                    Order
                </a>

                <button 
                    className='lg:hidden rounded-lg border border-white/20 p-2' 
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24}/> : <Menu size={24}/>}
                </button>

                {isOpen && (
                    <div className='lg:hidden fixed top-[72px] left-0 w-full bg-[#2e211b] border-t border-[rgba(255,255,255,0.1)] shadow-xl'>
                        <ul className='flex flex-col gap-4 w-full py-4'>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a 
                                        href={link.href}
                                        className='block w-full px-6 py-2 transition-all duration-300 hover:bg-[rgba(255,255,255,0.1)] hover:text-[#f6d47b]'
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className='px-6 pb-5'>
                            <a href="https://wa.me/6281234567890?text=Halo%20NaturaCoffee,%20saya%20ingin%20order" className='inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#f6d47b] px-4 py-3 text-sm font-semibold text-[#261b11]'>
                                <MessageCircle size={17} />
                                Order WhatsApp
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Nav;
