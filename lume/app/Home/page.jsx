import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import herocopy from '@/public/Hero copy.png'
import heroimage from '@/public/Hero image.png'
import { IoStarSharp } from 'react-icons/io5'
import Link from 'next/link'
import { TfiArrowTopRight } from 'react-icons/tfi'
import apparel from "@/public/Apparel.png"
import Accessories from "@/public/Accessories.png"
import Newarrivals from "@/public/New arrivals.png"
import Giftcards from "@/public/Gift cards.png"
import living from "@/public/Home & Living.png"
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import Productcart from '../(components)/Productcart'
import shoe from '@/public/shoe.png'
import bag from '@/public/bag.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'


const page = () => {


    const products = [
        { id: 1, img: shoe, name: "Cloud Runner Sneaker", price: "$150", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Footwear · 3 colors", rating: "4.9 (212)" },
        { id: 2, img: bag, name: "Mara Leather Tote", price: "$180", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Bags · 2 colors", rating: "4.8 (164)" },
        { id: 3, img: headphone, name: "Halo ANC Headphones", price: "$220", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Halo ANC Headphones", rating: "4.7 (389)" },
        { id: 4, img: watch, name: "Sólo Classic 36mm", price: "$650", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Sólo Classic 36mm", rating: "4.9 (96)" },
    ]



    return (
        <>
            <div className="bg-bgprimary pt-2 pb-6">
                <Container>
                    <div className="flex items-center justify-between">
                        <div className="w-150 h-170 border ">
                            <Image src={herocopy} width={600} height={500} alt='hero' />
                        </div>
                        <div className="w-150 h-150">
                            <Image src={heroimage} width={600} height={500} alt='hero' />
                        </div>
                    </div>

                </Container>

                <div className="bg-[#D2F25C]">

                    <Container>

                        <div className="flex items-center justify-between py-4.5 font-semibold text-[20px] mt-2">
                            <span>Free shipping over $75</span>
                            <IoStarSharp />
                            <span>30-day easy returns</span>
                            <IoStarSharp />
                            <span>Carbon-neutral delivery </span>
                            <IoStarSharp />
                            <span>Ethically made</span>
                            <span>Pay in 4 interest-free</span>
                        </div>
                    </Container>
                </div>


                <div className="pt-24 pb-12">
                    <Container>
                        <div className="flex justify-between items-center relative pb-10 ">
                            <h3 className='text-5xl'>Shop by category</h3>
                            <div className="">
                                <button><Link href={"#"} className='py-4 pl-6 pr-16 border rounded-4xl'>View all categories</Link></button>
                                <span className='absolute top-1 right-2  text-[16px] border rounded-full p-2.5'>
                                    <TfiArrowTopRight className='' />
                                </span>
                            </div>
                        </div>
                        <div className="">
                            <Flex className={"justify-between"}>
                                <Image src={apparel} width={420} height={600} alt='image' />
                                <div className=" flex flex-col gap-y-4">
                                    <Image src={Accessories} width={440} height={320} alt='image' />
                                    <div className="flex justify-between">
                                        <Image src={Newarrivals} width={212} height={264} alt='image' />
                                        <Image src={Giftcards} width={212} height={264} alt='image' />
                                    </div>
                                </div>
                                <Image src={living} width={420} height={600} alt='image' />
                            </Flex>
                        </div>
                    </Container>
                </div>


                <div className="pt-24 pb-12">
                    <Container>
                        <div className="flex justify-between items-center relative pb-10 ">
                            <h3 className='text-5xl'>Best sellers this week</h3>
                            <div className="flex items-center gap-x-8">
                                <ul className='flex items-center gap-x-2'>
                                    <li><Link href={"/"} className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>All</Link></li>
                                    <li><Link href={"/"} className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>Footwear</Link></li>
                                    <li><Link href={"/"} className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>Bags</Link></li>
                                    <li><Link href={"/"} className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>Audio</Link></li>
                                    <li><Link href={"/"} className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>Watches</Link></li>
                                </ul>
                                <div className=" flex items-center gap-x-2">
                                    <button className='p-3 rounded-full bg-white border text-[20px] border-gray-400'><FaArrowLeft /></button>
                                    <button className='p-3 rounded-full  bg-white border text-[20px] border-gray-400'><FaArrowRight /></button>

                                </div>

                            </div>
                        </div>


                        <div className="flex items-center justify-between">
                            {products.map((s) => {
                                return (
                                    <div className="" key={s.id}>
                                        <Productcart
                                            imgsrc={s.img}
                                            name={s.name}
                                            price={s.price}
                                            colorname={s.colorname}
                                            rating={s.rating}

                                        />

                                    </div>
                                )
                            })}
                        </div>
                    </Container>
                </div>



            </div>
        </>
    )
}

export default page