import React from 'react'
import Container from '../(components)/Container'
import Image from 'next/image'
import lumeclabtext from '@/public/lumeclabtext.png'
import lume from '@/public/lume.png'
import { FaInstagram, FaPinterest, FaTiktok } from 'react-icons/fa'
import { CgYoutube } from 'react-icons/cg'
import Link from 'next/link'
import footerlume from '@/public/footerlume.png'
import { FiArrowUpRight } from 'react-icons/fi'

const Footer = () => {
    return (
        <footer className="bg-primary rounded-t-2xl sm:rounded-2xl pt-12 sm:pt-16 lg:pt-20 overflow-hidden">
            <Container>
                {/* Newsletter Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-14 border-b border-white/20">
                    <div className="max-w-xl">
                        <Image
                            src={lumeclabtext}
                            width={428}
                            height={152}
                            alt="Join the lumé club, get 15% off."
                            className="pb-4 w-full max-w-[340px] sm:max-w-[428px] h-auto"
                        />
                        <p className="font-sans text-sm sm:text-base lg:text-[18px] text-white/85">
                            Early access to drops, members-only sales and styling notes. No spam, ever.
                        </p>
                    </div>

                    <form className="flex flex-col w-full lg:w-[460px] xl:w-[520px] shrink-0">
                        <div className="relative flex items-center">
                            <input
                                type="email"
                                className="w-full h-14 sm:h-16 pl-5 sm:pl-7 pr-36 sm:pr-44 text-sm sm:text-base text-white bg-[#222] rounded-full outline-none placeholder:text-white/50"
                                placeholder="Enter your email address"
                            />
                            <button
                                type="submit"
                                className="absolute right-1.5 sm:right-2 rounded-full text-black font-medium text-xs sm:text-sm py-2.5 sm:py-3 pl-4 sm:pl-6 pr-11 sm:pr-13 bg-grn cursor-pointer hover:brightness-95 transition"
                            >
                                Subscribe
                            </button>
                            <span className="pointer-events-none absolute right-3 sm:right-4 text-sm sm:text-[16px] bg-primary p-2 rounded-full text-grn">
                                <FiArrowUpRight />
                            </span>
                        </div>
                        <span className="pt-3 text-xs sm:text-sm text-white/70">
                            By subscribing you agree to our Privacy Policy.
                        </span>
                    </form>
                </div>

                {/* Links Grid */}
                <div className="py-10 sm:py-14 text-white border-b border-white/20">
                    <div className="flex flex-col lg:flex-row justify-between gap-10">
                        <div className="max-w-xs">
                            <Image src={lume} width={77} height={44} alt="lumé" />
                            <p className="py-5 text-sm sm:text-base text-white/80 leading-relaxed">
                                Considered essentials for modern living. Designed in Copenhagen, made responsibly.
                            </p>
                            <div className="flex items-center gap-x-2.5">
                                <Link href="/" aria-label="Instagram" className="border border-white/30 p-3 rounded-full hover:bg-white hover:text-primary transition">
                                    <FaInstagram />
                                </Link>
                                <Link href="/" aria-label="TikTok" className="border border-white/30 p-3 rounded-full hover:bg-white hover:text-primary transition">
                                    <FaTiktok />
                                </Link>
                                <Link href="/" aria-label="Pinterest" className="border border-white/30 p-3 rounded-full hover:bg-white hover:text-primary transition">
                                    <FaPinterest />
                                </Link>
                                <Link href="/" aria-label="YouTube" className="border border-white/30 p-3 rounded-full hover:bg-white hover:text-primary transition">
                                    <CgYoutube />
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-10 xl:gap-13.5 text-sm">
                            <div>
                                <span className="text-[12px] opacity-60 tracking-wider">SHOP</span>
                                <ul className="mt-3 space-y-3">
                                    <li><Link href="/Shop" className="hover:text-grn transition">New arrivals</Link></li>
                                    <li><Link href="/Shop" className="hover:text-grn transition">Apparel</Link></li>
                                    <li><Link href="/Shop" className="hover:text-grn transition">Accessories</Link></li>
                                    <li><Link href="/Shop" className="hover:text-grn transition">Home & Living</Link></li>
                                    <li><Link href="/Shop" className="hover:text-grn transition">Gift cards</Link></li>
                                    <li><Link href="/Sale" className="hover:text-grn transition">Sale</Link></li>
                                </ul>
                            </div>

                            <div>
                                <span className="text-[12px] opacity-60 tracking-wider uppercase">Help</span>
                                <ul className="mt-3 space-y-3">
                                    <li><Link href="/" className="hover:text-grn transition">Order tracking</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Shipping & delivery</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Returns & exchanges</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Size guide</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">FAQ</Link></li>
                                </ul>
                            </div>

                            <div>
                                <span className="text-[12px] opacity-60 tracking-wider uppercase">Company</span>
                                <ul className="mt-3 space-y-3">
                                    <li><Link href="/" className="hover:text-grn transition">About lumé</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Sustainability</Link></li>
                                    <li><Link href="/Journal" className="hover:text-grn transition">Journal</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Careers</Link></li>
                                    <li><Link href="/" className="hover:text-grn transition">Contact</Link></li>
                                </ul>
                            </div>

                            <div>
                                <span className="text-[12px] opacity-60 tracking-wider uppercase">Get in touch</span>
                                <ul className="mt-3 space-y-3 text-white/90">
                                    <li className="break-all">hello@lume.store</li>
                                    <li>01309497761</li>
                                    <li>Mon–Sun · 8am–10pm</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright & Payment Methods */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 text-white my-8 sm:my-12">
                    <h3 className="text-xs sm:text-sm text-white/80">
                        © 2026 lumé Studio. All rights reserved. · Privacy · Terms · Cookies
                    </h3>

                    <div className="flex flex-wrap items-center gap-2">
                        {['VISA', 'Mastercard', 'Amex', 'Apple Pay', 'G Pay', 'PayPal'].map((method) => (
                            <span
                                key={method}
                                className="px-3 py-1.5 text-[12px] sm:text-[13px] bg-[#333] rounded-[7px]"
                            >
                                {method}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Giant Footer Brand Mark */}
                <div className="flex justify-center pt-2">
                    <Image
                        src={footerlume}
                        width={786}
                        height={440}
                        alt="lumé"
                        className="w-full max-w-[786px] h-auto"
                    />
                </div>
            </Container>
        </footer>
    )
}

export default Footer
