import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import lumeclabtext from '@/public/lumeclabtext.png'
import lume from '@/public/lume.png'
import { FaInstagram, FaPinterest, FaTiktok } from 'react-icons/fa'
import { CgYoutube } from 'react-icons/cg'
import Link from 'next/link'

const Footer = () => {
    return (
        <>
            <div className="bg-primary rounded-2xl px-16 pt-20">
                <Container>
                    <Flex className={"justify-between pb-14 border-b border-white"}>
                        <div className="">
                            <Image src={lumeclabtext} width={428} height={152} alt='text' className='pb-4' />
                            <span className='font-sans text-[18px] text-white'>Early access to drops, members-only sales and styling notes. No spam, ever.</span>

                        </div>
                        <div className=" flex flex-col pt-20 ">
                            <input type="text" className='w-130 h-16 pl-7   text-white bg-[#222]  rounded-4xl outline-0  ' placeholder='Enter your email address' />
                            <span className='pt-3 text-white'>By subscribing you agree to our Privacy Policy.</span>
                        </div>
                    </Flex>

                    <div className="py-14  text-white">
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
                                        <li className='py-3.5'><Link href={"/"} >hello@lume.store</Link></li>
                                        <li><Link href={"/"}>01309497761</Link></li>
                                        <li className='py-3.5'><Link href={"/"}>Mon–Sun · 8am–10pm</Link></li>


                                    </ul>
                                </div>


                            </div>

                        </Flex>

                    </div>



























                </Container>


            </div>

        </>
    )
}

export default Footer