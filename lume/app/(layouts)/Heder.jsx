'use client'

import React, { useState } from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import Link from 'next/link'
import logo from '@/public/Logo.png'
import { AiOutlineUser } from 'react-icons/ai'
import { FaRegHeart } from 'react-icons/fa'
import { SlHandbag } from 'react-icons/sl'
import { IoMdSearch } from 'react-icons/io'
import { FiMenu, FiX } from 'react-icons/fi'

const NAV_LINKS = [
    { href: '/Shop', label: 'Shop' },
    { href: '/#newin', label: 'New in' },
    { href: '/Collections', label: 'Collections' },
    { href: '/Journal', label: 'Journal' },
    { href: '/Sale', label: 'Sale' },
]

const Heder = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const newLocal = "flex-1 py-2.5 rounded-full bg-bgprimary text-xs font-medium text-primary flex items-center justify-center gap-1.5"
    return (
        <header className="w-full">
            {/* Top announcement bar */}
            <div className="py-2.5 bg-primary text-white font-sans">
                <Container>
                    <Flex className="justify-center sm:justify-between gap-3 font-medium text-[11px] sm:text-[13px] text-center">
                        <div className="hidden sm:block shrink-0">
                            <h3>EN · USD $</h3>
                        </div>
                        <div className="truncate">
                            <h3>Free shipping on orders over $75 — The Linen Edit is here</h3>
                        </div>
                        <div className="hidden md:block shrink-0">
                            <h3>Track order · Help</h3>
                        </div>
                    </Flex>
                </Container>
            </div>

            {/* Main navigation bar */}
            <div className="py-4 sm:py-5 bg-bgprimary border-b border-[#E5E0D5]/60">
                <Container>
                    <Flex className="justify-between gap-3">
                        <Link href="/" className="shrink-0">
                            <Image src={logo} width={77} height={44} alt="lumé logo" className="w-16 sm:w-19.25 h-auto" />
                        </Link>

                        {/* Desktop & Tablet (md+) nav */}
                        <nav className="hidden md:block bg-white py-2 lg:py-2.5 px-1.5 rounded-full border border-[#E5E0D5]/70">
                            <ul className="flex items-center gap-x-1">
                                {NAV_LINKS.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="inline-block px-3 lg:px-4.5 py-2 text-sm lg:text-base hover:bg-primary hover:text-white rounded-full transition-colors whitespace-nowrap"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Actions + Mobile Menu Button */}
                        <div className="flex items-center gap-x-2">
                            <div className="hidden xl:block relative">
                                <input
                                    className="w-48 2xl:w-56 h-11 pl-10 pr-4 bg-white border border-[#E5E0D5] rounded-full text-sm text-primary focus:outline-none focus:border-primary"
                                    type="text"
                                    placeholder="Search products…"
                                />
                                <IoMdSearch className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[18px] text-primary" />
                            </div>

                            <button
                                type="button"
                                aria-label="Account"
                                className="hidden sm:flex p-2.5 sm:p-3 text-[18px] sm:text-[20px] bg-white rounded-full border border-[#E5E0D5]/70 text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                            >
                                <AiOutlineUser />
                            </button>

                            <button
                                type="button"
                                aria-label="Wishlist"
                                className="hidden sm:flex p-2.5 sm:p-3 text-[18px] sm:text-[20px] bg-white rounded-full border border-[#E5E0D5]/70 text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                            >
                                <FaRegHeart />
                            </button>

                            <Link
                                href="/Cart"
                                aria-label="Shopping bag"
                                className="p-2.5 sm:p-3 text-[18px] sm:text-[20px] bg-white rounded-full border border-[#E5E0D5]/70 text-primary hover:bg-primary hover:text-white transition-colors inline-flex items-center justify-center"
                            >
                                <SlHandbag />
                            </Link>

                            <button
                                type="button"
                                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                aria-expanded={mobileMenuOpen}
                                onClick={() => setMobileMenuOpen((prev) => !prev)}
                                className="md:hidden p-2.5 text-[22px] bg-white rounded-full border border-[#E5E0D5]/70 text-primary cursor-pointer"
                            >
                                {mobileMenuOpen ? <FiX /> : <FiMenu />}
                            </button>
                        </div>
                    </Flex>

                    {/* Mobile / Tablet Drawer */}
                    {mobileMenuOpen && (
                        <div className="md:hidden mt-4 rounded-3xl bg-white border border-[#E5E0D5] p-4 space-y-4 shadow-sm">
                            <div className="relative">
                                <input
                                    className="w-full h-11 pl-10 pr-4 bg-bgprimary border border-[#E5E0D5] rounded-full text-sm text-primary focus:outline-none focus:border-primary"
                                    type="text"
                                    placeholder="Search products…"
                                />
                                <IoMdSearch className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[18px] text-primary" />
                            </div>

                            <nav>
                                <ul className="flex flex-col gap-1">
                                    {NAV_LINKS.map((item) => (
                                        <li key={item.label}>
                                            <Link
                                                href={item.href}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="block px-4 py-2.5 rounded-2xl text-[15px] font-medium text-primary hover:bg-primary hover:text-white transition-colors"
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div className="flex sm:hidden items-center gap-2 pt-2 border-t border-[#E5E0D5]">
                                <button
                                    type="button"
                                    className={newLocal}
                                >
                                    <AiOutlineUser /> Account
                                </button>
                                <button
                                    type="button"
                                    className="flex-1 py-2.5 rounded-full bg-[#F4F1EA] text-xs font-medium text-primary flex items-center justify-center gap-1.5"
                                >
                                    <FaRegHeart /> Wishlist
                                </button>
                            </div>
                        </div>
                    )}
                </Container>
            </div>
        </header>
    )
}

export default Heder
