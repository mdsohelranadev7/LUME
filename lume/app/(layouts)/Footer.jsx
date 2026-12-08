import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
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
        <>
            <div className="bg-primary rounded-2xl px-16 pt-20 ">
                <Container>
                    <Flex className={"justify-between pb-14 border-b border-white"}>
                        <div className="">
                            <Image src={lumeclabtext} width={428} height={152} alt='text' className='pb-4' />
                            <span className='font-sans text-[18px] text-white'>Early access to drops, members-only sales and styling notes. No spam, ever.</span>

                        </div>
                        <form className=" flex flex-col pt-20 relative ">
                            <input type="email" className='w-130 h-16 pl-7 text-white bg-[#222]  rounded-4xl outline-0  ' placeholder='Enter your email address' />

                            <button className=' absolute top-21 right-2 rounded-4xl text-black py-4 pl-6 pr-14.5 bg-grn'>Subscribe</button>
                            <span className='absolute top-23 right-4 text-[16px] bg-primary p-2.5 rounded-full text-grn '>   <FiArrowUpRight className='' /></span>

                            <span className='pt-3 text-white'>By subscribing you agree to our Privacy Policy.</span>
                        </form>
                    </Flex>

                    <div className="py-14  text-white border-b ">
                        <Flex className={"justify-between"}>
                            <div className="">
                                <Image src={lume} width={77} height={44} alt='image' />
                                <p className='py-5'>Considered essentials for modern living.
                                    Designed in Copenhagen, made responsibly.</p>
                                <div className="flex items-center gap-x-2.5 pb-16.5">

                                    <Link href={"/"} className='border p-3 rounded-full'>
                                        <FaInstagram />
                                    </Link>
                                    <Link href={"/"} className='border p-3 rounded-full'>
                                        <FaTiktok />
                                    </Link>
                                    <Link href={"/"} className='border p-3 rounded-full'>
                                        <FaPinterest />
                                    </Link>
                                    <Link href={"/"} className='border p-3 rounded-full'>
                                        <CgYoutube />
                                    </Link>


                                </div>
                            </div>

                            <div className="flex gap-x-13.5">


                                <div className="">
                                    <span className='text-[12px] opacity-60'>SHOP</span>
                                    <ul>
                                        <li className='py-3.5'><Link href={"/"} >New arrivals</Link></li>
                                        <li><Link href={"/"}>Apparel</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Accessories</Link></li>
                                        <li><Link href={"/"}>Home & Living</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Gift cards</Link></li>
                                        <li><Link href={"/"}>Sale</Link></li>

                                    </ul>
                                </div>
                                <div className="">
                                    <span className='text-[12px] opacity-60'>Help</span>
                                    <ul>
                                        <li className='py-3.5'><Link href={"/"} >Order tracking</Link></li>
                                        <li><Link href={"/"}>Shipping & delivery</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Returns & exchanges</Link></li>
                                        <li><Link href={"/"}>Size guide</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>FAQ</Link></li>

                                    </ul>
                                </div>
                                <div className="">
                                    <span className='text-[12px] opacity-60'>Company</span>
                                    <ul>
                                        <li className='py-3.5'><Link href={"/"} >About lumé</Link></li>
                                        <li><Link href={"/"}>Sustainability</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Journal</Link></li>
                                        <li><Link href={"/"}>Careers</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Contact</Link></li>


                                    </ul>
                                </div>
                                <div className="">
                                    <span className='text-[12px] opacity-60'>Get in touch</span>
                                    <ul>


                                        <li className='py-3.5'>hello@lume.store</li>
                                        <li>01309497761</li>
                                        <li className='py-3.5'>Mon–Sun · 8am–10pm</li>

                                    </ul>
                                </div>


                            </div>


                        </Flex>

                    </div>


                    <div className="flex justify-between items-center text-white my-14 ">
                        <h3>© 2026 lumé Studio. All rights reserved.   Privacy   ·   Terms   ·   Cookies</h3>

                        <Flex className={"gap-x-2"}>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>VISA</button>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>Mastercard</button>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>Amex</button>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>Apple Pay</button>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>G Pay</button>
                            <button className='px-3 py-2 text-[13px] bg-[#333] rounded-[7px]'>PayPal</button>

                        </Flex>


                    </div>


                    <div className="flex justify-center">


                        <Image src={footerlume} width={786} height={440} alt='image' />
                    </div>



























                </Container>


            </div>

        </>
    )
}

export default Footer