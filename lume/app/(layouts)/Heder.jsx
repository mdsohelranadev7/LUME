
import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import Link from 'next/link'
import logo from "@/public/Logo.png"
import { AiOutlineUser } from 'react-icons/ai'
import { FaRegHeart } from 'react-icons/fa'
import { SlHandbag } from 'react-icons/sl'
import { IoMdSearch } from 'react-icons/io'

const Heder = () => {
    return (
        <>
            <header>

                <div className="py-2.5 bg-primary text-white font-sans">
                    <Container>
                        <Flex className={"justify-between font-medium text-[13px]"}>
                            <div className="">
                                <h3>EN · USD $</h3>
                            </div>
                            <div className="">
                                <h3>Free shipping on orders over $75  —  The Linen Edit is here</h3>
                            </div>
                            <div className="">
                                <h3>Track order   ·   Help</h3>
                            </div>
                        </Flex>
                    </Container>
                </div>
                <div className=" py-5 bg-bgprimary">
                    <Container>
                        <Flex className={"justify-between"}>
                            <div className="">
                                <Link href={"/"}>
                                    <Image src={logo} width={77} height={44} alt='logo' />
                                </Link>
                            </div>
                            <nav className=" bg-white py-5 px-1.5 rounded-4xl max-md:hidden">
                                <ul className='flex gap-x-1.5'>
                                    <li><Link href={"/Shop"} className='px-4.5 py-2.5 hover:bg-primary hover:text-white  rounded-3xl' >Shop</Link></li>
                                    <li><Link href={"/#newin"} className='px-4.5 py-2.5 hover:bg-primary hover:text-white  rounded-3xl' >New in</Link></li>
                                    <li><Link href={"/Collections"} className='px-4.5 py-2.5 hover:bg-primary hover:text-white  rounded-3xl' >Collections</Link></li>
                                    <li><Link href={"/Journal"} className='px-4.5 py-2.5 hover:bg-primary hover:text-white  rounded-3xl' >Journal</Link></li>
                                    <li><Link href={"/Sale"} className='px-4.5 py-2.5 hover:bg-primary hover:text-white  rounded-3xl' >Sale</Link></li>
                                </ul>
                            </nav>
                            <div className="flex items-center gap-x-2 relative">
                                <input className='w-55 h-11  pl-11 bg-white border rounded-3xl ' type="text" placeholder='Search products…' />
                                <IoMdSearch className='absolute top-3.5 left-4 text-[18px]' />
                                <button className='p-3 text-[20px] bg-white rounded-full'><AiOutlineUser /></button>
                                <button className='p-3 text-[20px] bg-white rounded-full'><FaRegHeart /></button>
                                <Link href={"/Cart"}> <button className=' cursor-pointer p-3 text-[20px]  bg-white rounded-full'><SlHandbag /></button></Link>

                            </div>

                            <div className="text-6xl max-md:block" hidden>=</div>
                        </Flex>
                    </Container>

                </div>

            </header>
        </>
    )
}

export default Heder