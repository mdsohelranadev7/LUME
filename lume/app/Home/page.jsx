'use client'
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
import { FaArrowLeft, FaArrowRight, FaCarSide } from 'react-icons/fa'
import Productcart from '../(components)/Productcart'
import shoe from '@/public/shoe.png'
import bag from '@/public/bag.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'

import bannerimage from "@/public/Banner image.png"
import { useEffect, useState } from 'react'


const page = () => {




    const products = [
        { id: 1, img: shoe, name: "Cloud Runner Sneaker", price: "$150", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Footwear · 3 colors", rating: "4.9 (212)" },
        { id: 2, img: bag, name: "Mara Leather Tote", price: "$180", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Bags · 2 colors", rating: "4.8 (164)" },
        { id: 3, img: headphone, name: "Halo ANC Headphones", price: "$220", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Halo ANC Headphones", rating: "4.7 (389)" },
        { id: 4, img: watch, name: "Sólo Classic 36mm", price: "$650", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Sólo Classic 36mm", rating: "4.9 (96)" },
    ]
    // Target Date
    const targetDate = new Date('2026-12-31T23:59:59').getTime()

    // Timer State
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        mins: 0,
        secs: 0
    })

    useEffect(() => {

        const updateTimer = () => {

            const now = new Date().getTime()

            const distance = targetDate - now

            if (distance <= 0) {
                setTimeLeft({
                    days: 0,
                    hours: 0,
                    mins: 0,
                    secs: 0
                })
                return
            }

            const days = Math.floor(
                distance / (1000 * 60 * 60 * 24)
            )

            const hours = Math.floor(
                (distance / (1000 * 60 * 60)) % 24
            )

            const mins = Math.floor(
                (distance / (1000 * 60)) % 60
            )

            const secs = Math.floor(
                (distance / 1000) % 60
            )

            setTimeLeft({
                days,
                hours,
                mins,
                secs
            })

        }

        updateTimer()

        const timer = setInterval(updateTimer, 1000)

        return () => clearInterval(timer)

    }, [targetDate])



    const running = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.mins },
        { label: 'Secs', value: timeLeft.secs }
    ]









    return (
        <>
            <div className="bg-bgprimary pt-2 pb-6">
                <Container>
                    <div className="flex items-center justify-between">
                        <div className="w-150 h-170 ">
                            <Image src={herocopy} width={680} height={500} alt='hero' />
                        </div>
                        <div className="w-150 h-170">
                            <Image src={heroimage} width={680} height={500} alt='hero' />
                        </div>
                    </div>

                </Container>

                <div className="bg-grn">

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

                <section id='newin'>


                    {/* best seller part start  */}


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


                            <div className="flex items-center justify-between pb-23.75  ">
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

                </section>

                {/* best seller part end */}

                <div className=" pb-24">
                    <Container>
                        <Flex>
                            <div className=" bg-black rounded-l-2xl text-white p-16 w-[50%]">
                                <h4 className='text-grn'> Limited time offer</h4>
                                <h2 className='text-5xl py-7'>Summer Sale — <br /> up to 40% off</h2>
                                <p className='pb-7'>Our biggest markdowns of the season on accessories, bags  <br />and linen essentials. While stocks last.</p>


                                <div className="grid grid-cols-4 gap-3">
                                    {running.map((item) => (
                                        <div
                                            key={item.label}
                                            className="bg-[#292929] border border-[#444] rounded-2xl text-center"
                                        >

                                            <h1 className="">
                                                {String(item.value).padStart(2, '0')}
                                            </h1>

                                            <p className="text-gray-400">
                                                {item.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {timeLeft.days === 0 &&
                                    timeLeft.hours === 0 &&
                                    timeLeft.mins === 0 &&
                                    timeLeft.secs === 0 && (

                                        <h3 className="text-center text-[#D7F65B] mt-8 text-xl">
                                            Time Up!
                                        </h3>

                                    )}





                                <button className=''>Shop the sale</button>
                            </div>
                            <div className="">

                                <Image src={bannerimage} width={600} height={800} alt='image' />

                            </div>
                        </Flex>
                    </Container>
                </div>



                <div className="">
                    <Container>
                        <Flex className={"gap-x-4 justify-between"} >
                            <div className="bg-white p-7 rounded-2xl">
                                <div className="bg-grn p-3.5 rounded-2xl w-13 h-13 relative">
                                    <FaCarSide className='absolute top-5 left-5' />
                                </div>
                                <h3 className='font-semibold text-[18px] text-primary pt-5 pb-1.5'>Free & fast shipping</h3>
                                <p className='text-[#6B675F] text-[14px]'>Complimentary delivery on orders over <br /> $75, 2–4 business days.</p>

                            </div>
                            <div className="bg-white p-7 rounded-2xl">
                                <div className="bg-grn p-3.5 rounded-2xl w-13 h-13 relative">
                                    <FaCarSide className='absolute top-5 left-5' />
                                </div>
                                <h3 className='font-semibold text-[18px] text-primary pt-5 pb-1.5'>30-day easy returns</h3>
                                <p className='text-[#6B675F] text-[14px]'>Changed your mind? Send it back free <br /> — no questions asked.</p>

                            </div>
                            <div className="bg-white p-7 rounded-2xl">
                                <div className="bg-grn p-3.5 rounded-2xl w-13 h-13 relative">
                                    <FaCarSide className='absolute top-5 left-5' />
                                </div>
                                <h3 className='font-semibold text-[18px] text-primary pt-5 pb-1.5'>Secure checkout</h3>
                                <p className='text-[#6B675F] text-[14px]'>Apple Pay, Google Pay, <br /> cards & pay-in-4 — fully encrypted.</p>

                            </div>
                            <div className="bg-white p-7 rounded-2xl">
                                <div className="bg-grn p-3.5 rounded-2xl w-13 h-13 relative">
                                    <FaCarSide className='absolute top-5 left-5' />
                                </div>
                                <h3 className='font-semibold text-[18px] text-primary pt-5 pb-1.5'>Real human support</h3>
                                <p className='text-[#6B675F] text-[14px]'>Chat with our stylists 7 days a week, <br /> 8am–10pm.</p>

                            </div>
                        </Flex>
                    </Container>

                </div>

            </div>
        </>
    )
}

export default page