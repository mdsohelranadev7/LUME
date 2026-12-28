'use client'
import Container from '../(components)/Container'
import Image from 'next/image'
import herocopy from '@/public/Hero copy.png'
import heroimage from '@/public/Hero image.png'
import { IoStarSharp } from 'react-icons/io5'
import Link from 'next/link'
import { TfiArrowTopRight } from 'react-icons/tfi'
import apparel from '@/public/Apparel.png'
import Accessories from '@/public/Accessories.png'
import Newarrivals from '@/public/New arrivals.png'
import Giftcards from '@/public/Gift cards.png'
import living from '@/public/Home & Living.png'
import { FaArrowLeft, FaArrowRight, FaCarSide } from 'react-icons/fa'
import Productcart from '../(components)/Productcart'
import shoe from '@/public/shoe.png'
import bag from '@/public/bag.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'
import bannerimage from '@/public/Banner image.png'
import { useEffect, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'

const TARGET_DATE = new Date('2026-12-31T23:59:59').getTime()

const PRODUCTS = [
    { id: 1, img: shoe, name: 'Cloud Runner Sneaker', price: '$150', colorname: 'Footwear · 3 colors', rating: '4.9 (212)' },
    { id: 2, img: bag, name: 'Mara Leather Tote', price: '$180', colorname: 'Bags · 2 colors', rating: '4.8 (164)' },
    { id: 3, img: headphone, name: 'Halo ANC Headphones', price: '$220', colorname: 'Audio · 2 colors', rating: '4.7 (389)' },
    { id: 4, img: watch, name: 'Sólo Classic 36mm', price: '$650', colorname: 'Watches · 3 colors', rating: '4.9 (96)' },
]

const BENEFITS = [
    {
        title: 'Free & fast shipping',
        description: 'Complimentary delivery on orders over $75, 2–4 business days.',
    },
    {
        title: '30-day easy returns',
        description: 'Changed your mind? Send it back free — no questions asked.',
    },
    {
        title: 'Secure checkout',
        description: 'Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted.',
    },
    {
        title: 'Real human support',
        description: 'Chat with our stylists 7 days a week, 8am–10pm.',     
    },
]

const HomePage = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        mins: 0,
        secs: 0,
    })

    useEffect(() => {
        const updateTimer = () => {
            const now = Date.now()
            const distance = TARGET_DATE - now

            if (distance <= 0) {
                setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 })
                return
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24))
            const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
            const mins = Math.floor((distance / (1000 * 60)) % 60)
            const secs = Math.floor((distance / 1000) % 60)

            setTimeLeft({ days, hours, mins, secs })
        }

        updateTimer()
        const timer = setInterval(updateTimer, 1000)
        return () => clearInterval(timer)
    }, [])

    const running = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.mins },
        { label: 'Secs', value: timeLeft.secs },
    ]

    return (
        <div className="bg-bgprimary text-primary pt-2 pb-10 sm:pb-14">
            {/* Hero Section */}
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
                    <div className="w-full">
                        <Image
                            src={herocopy}
                            width={680}
                            height={500}
                            alt="hero copy"
                            className="w-full h-auto rounded-2xl"
                            priority
                        />
                    </div>
                    <div className="w-full">
                        <Image
                            src={heroimage}
                            width={680}
                            height={500}
                            alt="hero visual"
                            className="w-full h-auto rounded-2xl"
                            priority
                        />
                    </div>
                </div>
            </Container>

            {/* Value Props Strip */}
            <div className="bg-grn mt-4">
                <Container>
                    <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 py-3.5 sm:py-4.5 font-semibold text-xs sm:text-base lg:text-[20px]">
                        <span>Free shipping over $75</span>
                        <IoStarSharp className="hidden sm:inline shrink-0" />
                        <span>30-day easy returns</span>
                        <IoStarSharp className="hidden sm:inline shrink-0" />
                        <span>Carbon-neutral delivery</span>
                        <IoStarSharp className="hidden md:inline shrink-0" />
                        <span>Ethically made</span>
                        <IoStarSharp className="hidden lg:inline shrink-0" />
                        <span>Pay in 4 interest-free</span>
                    </div>
                </Container>
            </div>

            {/* Shop by Category */}
            <section className="pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-12">
                <Container>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 sm:pb-10">
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl">Shop by category</h3>
                        <Link
                            href="/Shop"
                            className="inline-flex items-center gap-3 py-2.5 pl-5 pr-2 border border-primary rounded-full text-sm sm:text-base font-medium self-start sm:self-auto hover:bg-primary hover:text-white transition-colors"
                        >
                            <span>View all categories</span>
                            <span className="text-[14px] border border-current rounded-full p-2">
                                <TfiArrowTopRight />
                            </span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                        <Link href="/Shop" className="block overflow-hidden rounded-2xl">
                            <Image
                                src={apparel}
                                width={420}
                                height={600}
                                alt="Apparel"
                                className="w-full h-full object-cover"
                            />
                        </Link>

                        <div className="flex flex-col gap-4">
                            <Link href="/Shop" className="block overflow-hidden rounded-2xl">
                                <Image
                                    src={Accessories}
                                    width={440}
                                    height={320}
                                    alt="Accessories"
                                    className="w-full h-auto object-cover"
                                />
                            </Link>
                            <div className="grid grid-cols-2 gap-4 flex-1">
                                <Link href="/Shop" className="block overflow-hidden rounded-2xl">
                                    <Image
                                        src={Newarrivals}
                                        width={212}
                                        height={264}
                                        alt="New arrivals"
                                        className="w-full h-full object-cover"
                                    />
                                </Link>
                                <Link href="/Shop" className="block overflow-hidden rounded-2xl">
                                    <Image
                                        src={Giftcards}
                                        width={212}
                                        height={264}
                                        alt="Gift cards"
                                        className="w-full h-full object-cover"
                                    />
                                </Link>
                            </div>
                        </div>

                        <Link href="/Shop" className="block overflow-hidden rounded-2xl">
                            <Image
                                src={living}
                                width={420}
                                height={600}
                                alt="Home & Living"
                                className="w-full h-full object-cover"
                            />
                        </Link>
                    </div>
                </Container>
            </section>

            {/* Best Sellers */}
            <section id="newin" className="pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12">
                <Container>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 sm:pb-10">
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl">Best sellers this week</h3>

                        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
                            <ul className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                                {['All', 'Footwear', 'Bags', 'Audio', 'Watches'].map((cat) => (
                                    <li key={cat}>
                                        <Link
                                            href="/Shop"
                                            className="inline-block px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-full bg-white border border-gray-300 hover:bg-primary hover:text-white transition-colors"
                                        >
                                            {cat}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex items-center gap-x-2 shrink-0">
                                <button
                                    type="button"
                                    aria-label="Previous"
                                    className="p-2.5 sm:p-3 rounded-full bg-white border text-base sm:text-[20px] border-gray-300 hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                >
                                    <FaArrowLeft />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next"
                                    className="p-2.5 sm:p-3 rounded-full bg-white border text-base sm:text-[20px] border-gray-300 hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                >
                                    <FaArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 sm:pb-14">
                        {PRODUCTS.map((s) => (
                            <Productcart
                                key={s.id}
                                imgsrc={s.img}
                                name={s.name}
                                price={s.price}
                                colorname={s.colorname}
                                rating={s.rating}
                            />
                        ))}
                    </div>
                </Container>
            </section>

            {/* Summer Sale Banner */}
            <section className="pb-14 sm:pb-20 lg:pb-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden bg-black">
                        <div className="text-white p-6 sm:p-10 lg:p-13.5 flex flex-col justify-center">
                            <h4 className="text-grn text-sm sm:text-base font-medium">Limited time offer</h4>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl py-4 sm:py-6 leading-tight">
                                Summer Sale — <br className="hidden sm:inline" /> up to 40% off
                            </h2>
                            <p className="pb-6 text-sm sm:text-base text-white/80 max-w-md">
                                Our biggest markdowns of the season on accessories, bags and linen essentials. While stocks last.
                            </p>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-serif">
                                {running.map((item) => (
                                    <div
                                        key={item.label}
                                        className="px-3 sm:px-4 py-3 border border-white/25 rounded-2xl text-center"
                                    >
                                        <p className="text-2xl sm:text-3xl lg:text-4xl pb-1">
                                            {String(item.value).padStart(2, '0')}
                                        </p>
                                        <p className="text-gray-400 text-xs sm:text-[13px] font-sans">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/Sale"
                                className="w-fit py-2.5 pl-5 pr-2.5 mt-7 bg-grn rounded-full inline-flex items-center gap-3 text-black text-sm sm:text-base font-medium hover:brightness-95 transition"
                            >
                                <span>Shop the sale</span>
                                <span className="p-2.5 rounded-full bg-black text-grn">
                                    <FiArrowUpRight />
                                </span>
                            </Link>
                        </div>

                        <div className="w-full h-72 sm:h-96 lg:h-auto">
                            <Image
                                src={bannerimage}
                                width={600}
                                height={800}
                                alt="Summer sale"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Benefits Grid */}
            <section>
                <Container>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {BENEFITS.map((benefit) => (
                            <div key={benefit.title} className="bg-white p-6 sm:p-7 rounded-2xl">
                                <div className="bg-grn rounded-2xl w-12 h-12 sm:w-13 sm:h-13 flex items-center justify-center text-primary">
                                    <FaCarSide className="text-lg" />
                                </div>
                                <h3 className="font-semibold text-[17px] sm:text-[18px] text-primary pt-5 pb-1.5">
                                    {benefit.title}
                                </h3>
                                <p className="text-[#6B675F] text-[14px] leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    )
}

export default HomePage
