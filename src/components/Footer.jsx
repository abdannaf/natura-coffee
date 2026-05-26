import React from 'react'
import { FaFacebookSquare, FaInstagram, FaTwitter } from "react-icons/fa";
import { Coffee } from 'lucide-react';

function Footer() {
  return (
    <footer className='bg-[#2e211b] text-white py-8'>
        <div className='max-w-6xl mx-auto px-6 flex flex-col gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left'>
            <div className='flex items-center justify-center gap-2 sm:justify-start'>
                <span className='grid h-9 w-9 place-items-center rounded-lg bg-[#f6d47b] text-[#2e211b]'>
                    <Coffee size={20} />
                </span>
                <div>
                    <p className='font-semibold'>NaturaCoffee</p>
                    <p className='text-sm text-white/62'>Digital menu for small cafe & resto.</p>
                </div>
            </div>
            <div className='flex justify-center gap-5 text-[20px]'>
                <a href="https://www.instagram.com/" aria-label="Instagram" className='text-white/76 hover:text-[#f6d47b] transition-all duration-300'><FaInstagram /></a>
                <a href="https://www.facebook.com/" aria-label="Facebook" className='text-white/76 hover:text-[#f6d47b] transition-all duration-300'><FaFacebookSquare /></a>
                <a href="https://x.com/" aria-label="Twitter" className='text-white/76 hover:text-[#f6d47b] transition-all duration-300'><FaTwitter /></a>
            </div>
            <p className='text-sm text-white/62'>&copy; 2026 NaturaCoffee. All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer;
