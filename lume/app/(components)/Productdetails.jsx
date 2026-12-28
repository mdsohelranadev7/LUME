'use client'
import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Image from 'next/image'
import { MdOutlineStar } from 'react-icons/md'
import { CiExport } from 'react-icons/ci'
import { FaCheck, FaMinus, FaRegHeart } from 'react-icons/fa'
import { SlHandbag } from 'react-icons/sl'
import { TbTruckDelivery } from 'react-icons/tb'
import { FiPlus } from 'react-icons/fi'
import lifestyle from '@/public/Lifestyle.png'
import details from '@/public/Detail.png'
import frame1 from '@/public/Frame (1).png'
import frame2 from '@/public/Frame (2).png'
import frame3 from '@/public/Frame (3).png'
import Productcart from './Productcart'
import shoe from '@/public/shoe.png'
import bag from '@/public/bag.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'
import { IoStar } from 'react-icons/io5'

const Productdetails = () => {
    const bagprize = 189.0
    const [count, setcount] = useState(1)
    const total = Math.floor(count * bagprize * 100) / 100

    const color = ['#A0612F', '#1F1F1F', '#D8C3A5', '#6B4A35']
    const [rings, setrings] = useState(null)
    const [selectedSize, setSelectedSize] = useState('Standard')
    const box = useRef()

    useEffect(() => {
        function out(s) {
            if (box.current && !box.current.contains(s.target)) {
                setrings(null)
            }
        }
        document.addEventListener('mousedown', out)
        return () => document.removeEventListener('mousedown', out)
    }, [])

    const products = [
        { id: 1, img: shoe, name: 'Cloud Runner Sneaker', price: '$150', colorname: 'Footwear · 3 colors', rating: '4.9 (212)' },
        { id: 2, img: bag, name: 'Mara Leather Tote', price: '$180', colorname: 'Bags · 2 colors', rating: '4.8 (164)' },
        { id: 3, img: headphone, name: 'Halo ANC Headphones', price: '$220', colorname: 'Audio · 2 colors', rating: '4.7 (389)' },
        { id: 4, img: watch, name: 'Sólo Classic 36mm', price: '$650', colorname: 'Watches · 3 colors', rating: '4.9 (96)' },
    ]

    const ratingBars = [
        { star: '5 ★', pct: '82%' },
        { star: '4 ★', pct: '12%' },
        { star: '3 ★', pct: '4%' },
        { star: '2 ★', pct: '1%' },
        { star: '1 ★', pct: '1%' },
    ]

    const sizes = [
        { name: 'Mini', dim: '24 × 18 cm' },
        { name: 'Standard', dim: '36 × 30 cm' },
        { name: 'Large', dim: '44 × 36 cm' },
    ]

    return (
        <main className="bg-bgprimary text-primary pb-14">
            <Container>
                <h4 className="py-5 sm:py-6 text-[13px] sm:text-[14px] text-left text-[#6B675F]">
                    Home / Shop / Women
                </h4>

                {/* Product Overview */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                    <div className="flex flex-col-reverse sm:flex-row items-start gap-3 sm:gap-4 w-full">
                        <figure className="grid grid-cols-4 sm:grid-cols-1 gap-2.5 sm:gap-3 w-full sm:w-20 lg:w-22 shrink-0">
                            {[0, 1, 2, 3].map((idx) => (
                                <Image
                                    key={idx}
                                    className="border border-black/40 rounded-2xl w-full h-auto object-cover"
                                    src={bag}
                                    width={88}
                                    height={110}
                                    alt="Mara Leather Tote thumbnail"
                                />
                            ))}
                        </figure>

                        <figure className="w-full flex-1">
                            <Image
                                src={bag}
                                width={616}
                                height={760}
                                alt="Mara Leather Tote"
                                className="w-full h-auto rounded-2xl object-cover"
                            />
                        </figure>
                    </div>

                    <div className="w-full">
                        <div className="flex gap-x-2.5 items-center text-[14px] sm:text-[16px]">
                            <span className="flex gap-x-0.5">
                                <MdOutlineStar />
                                <MdOutlineStar />
                                <MdOutlineStar />
                                <MdOutlineStar />
                                <MdOutlineStar />
                            </span>
                            <span>4.8 · 164 reviews</span>
                        </div>

                        <div className="pt-5 sm:pt-7 flex items-start justify-between gap-4">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight">
                                Mara Leather <i>Tote</i>
                            </h1>
                            <div className="flex gap-x-2 items-center shrink-0">
                                <button
                                    type="button"
                                    aria-label="Share product"
                                    className="text-[18px] sm:text-[20px] p-2.5 sm:p-3 border rounded-full bg-white cursor-pointer text-gray-700 hover:text-white hover:bg-blue-600 transition-all duration-300"
                                >
                                    <CiExport />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Add to wishlist"
                                    className="text-[18px] sm:text-[20px] p-2.5 sm:p-3 border rounded-full bg-white cursor-pointer text-gray-700 hover:text-red-500 transition-all duration-300"
                                >
                                    <FaRegHeart />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-y-2 py-3.5">
                            <span className="text-[24px] sm:text-[28px] font-semibold">
                                ${bagprize.toFixed(2)}
                            </span>
                            <del className="px-3 text-[16px] sm:text-[18px] text-[#6B675F]">$236.00</del>
                            <span className="text-[12px] sm:text-[13px] font-medium px-2.5 py-1 bg-grn rounded-3xl text-primary">
                                You save $47
                            </span>
                        </div>

                        <p className="text-[15px] sm:text-[18px] text-[#6B675F] pb-6 border-b border-textprimary leading-relaxed">
                            A roomy everyday tote in full-grain pebbled leather that softens beautifully
                            with time. Unlined interior, magnetic closure and an inner zip pocket for the
                            essentials.
                        </p>

                        <div>
                            <p className="pt-6 pb-3 text-sm sm:text-base">
                                Color: <b>Caramel</b>
                            </p>
                            <div className="flex flex-wrap gap-3" ref={box}>
                                {color.map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        aria-label={`Select color ${s}`}
                                        onClick={() => setrings(s)}
                                        style={{ backgroundColor: s }}
                                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full cursor-pointer ${
                                            rings === s ? 'ring-2 ring-black ring-offset-2' : ''
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-[15px] sm:text-[18px] pt-6 pb-3">
                                Size: <b>{selectedSize}</b>
                            </p>

                            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                                {sizes.map((item) => (
                                    <button
                                        key={item.name}
                                        type="button"
                                        onClick={() => setSelectedSize(item.name)}
                                        className={`px-2 sm:px-4 py-3 border rounded-2xl font-medium bg-white text-xs sm:text-sm cursor-pointer transition ${
                                            selectedSize === item.name
                                                ? 'border-primary ring-1 ring-primary'
                                                : 'border-[#DED8CA]'
                                        }`}
                                    >
                                        <span className="block">{item.name}</span>
                                        <small className="font-normal text-[#6B675F]">{item.dim}</small>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 py-6">
                            <div className="rounded-full px-2 py-1 border border-primary/25 bg-white inline-flex items-center justify-between sm:justify-start">
                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    className="rounded-full bg-grn w-10 h-10 text-[16px] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                    onClick={() => setcount(count - 1)}
                                    disabled={count === 1}
                                >
                                    −
                                </button>
                                <span className="text-[18px] px-5 tabular-nums">{count}</span>
                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    className="rounded-full bg-grn w-10 h-10 text-[16px] cursor-pointer"
                                    onClick={() => setcount(count + 1)}
                                >
                                    +
                                </button>
                            </div>

                            <button
                                type="button"
                                className="flex-1 py-3.5 px-6 bg-primary rounded-full text-white text-[15px] font-medium flex items-center justify-center gap-x-2.5 cursor-pointer hover:bg-neutral-800 transition"
                            >
                                <SlHandbag /> Add to bag — <span>${total.toFixed(2)}</span>
                            </button>
                        </div>

                        <button
                            type="button"
                            className="text-[15px] py-4 px-6 bg-grn rounded-full w-full font-medium cursor-pointer hover:brightness-95 transition"
                        >
                            Buy now with Apple Pay
                        </button>

                        <p className="text-[13px] sm:text-[14px] text-[#6B675F] text-center py-6">
                            In stock — only 6 left in Caramel. Order in the next 4h 12m for delivery Friday.
                        </p>

                        <div className="mb-7 space-y-0.5">
                            <div className="flex items-center gap-x-4 bg-white p-4 sm:p-5 rounded-t-2xl">
                                <span className="text-[20px] p-3 rounded-2xl bg-bgprimary shrink-0">
                                    <TbTruckDelivery />
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[14px] sm:text-[15px] font-medium">
                                        Free delivery by Fri, Dec 11
                                    </span>
                                    <span className="text-[13px] sm:text-[14px] text-[#6B675F]">
                                        On orders over $75 · Express available
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-x-4 bg-white p-4 sm:p-5 rounded-b-2xl">
                                <span className="text-[20px] p-3 rounded-2xl bg-bgprimary shrink-0">
                                    <TbTruckDelivery />
                                </span>
                                <div className="flex flex-col">
                                    <span className="text-[14px] sm:text-[15px] font-medium">
                                        Free 30-day returns
                                    </span>
                                    <span className="text-[13px] sm:text-[14px] text-[#6B675F]">
                                        Easy drop-off or home pickup
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="pb-10 lg:pb-16">
                            <div className="flex justify-between items-center font-medium">
                                <h5>Details & materials</h5>
                                <FaMinus />
                            </div>
                            <div className="border-b border-textprimary text-sm sm:text-base">
                                <span className="flex items-center gap-x-2.5 py-3">
                                    <FaCheck className="shrink-0" /> Full-grain Italian pebbled leather, vegetable tanned
                                </span>
                                <span className="flex items-center gap-x-2.5 py-3">
                                    <FaCheck className="shrink-0" /> Fits a 16&quot; laptop · Magnetic snap closure
                                </span>
                                <span className="flex items-center gap-x-2.5 py-3">
                                    <FaCheck className="shrink-0" /> Inner zip pocket + 2 slip pockets
                                </span>
                                <span className="flex items-center gap-x-2.5 py-3">
                                    <FaCheck className="shrink-0" /> Ethically made in Portugal
                                </span>
                            </div>
                            <div className="py-5 border-b border-textprimary flex justify-between items-center">
                                <span>Shipping & returns</span>
                                <FiPlus />
                            </div>
                            <div className="py-5 border-b border-textprimary flex justify-between items-center">
                                <span>Care guide</span>
                                <FiPlus />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Editorial Gallery */}
                <section className="pt-8 sm:pt-12">
                    <h5 className="text-sm sm:text-base text-[#6B675F]">Designed for real life</h5>
                    <h4 className="text-3xl sm:text-4xl lg:text-5xl pt-2 pb-7 sm:pb-10">
                        Made to be carried everywhere
                    </h4>

                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] gap-4 pb-14 lg:pb-24 items-stretch">
                        <div className="w-full">
                            <Image
                                src={lifestyle}
                                width={520}
                                height={560}
                                alt="Lifestyle"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </div>

                        <div className="flex flex-col gap-4">
                            <Image
                                src={details}
                                alt="Leather craftsmanship detail"
                                className="w-full h-auto object-cover rounded-2xl"
                            />
                            <div className="grid grid-cols-3 gap-3 sm:gap-4">
                                <Image
                                    src={frame1}
                                    width={248}
                                    height={272}
                                    alt="Featherlight leather"
                                    className="w-full h-auto rounded-2xl"
                                />
                                <Image
                                    src={frame2}
                                    width={248}
                                    height={272}
                                    alt="Fits 16 inch laptop"
                                    className="w-full h-auto rounded-2xl"
                                />
                                <Image
                                    src={frame3}
                                    width={248}
                                    height={272}
                                    alt="Lifetime repair warranty"
                                    className="w-full h-auto rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Reviews */}
                <section className="pb-16 lg:pb-24">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                            What customers <em>say</em>
                        </h2>
                        <button
                            type="button"
                            className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium transition hover:border-primary cursor-pointer"
                        >
                            Write a review
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                        <section className="rounded-[20px] bg-white p-6 sm:p-8 w-full">
                            <p className="mb-3 font-serif text-6xl sm:text-7xl lg:text-[96px] leading-none">
                                4.8
                            </p>
                            <div className="text-[18px] sm:text-[20px] flex gap-x-2 pb-4">
                                <IoStar />
                                <IoStar />
                                <IoStar />
                                <IoStar />
                                <IoStar />
                            </div>
                            <p className="text-[#6B675F] text-[14px]">Based on 164 verified reviews</p>

                            <div className="mt-5 grid gap-2.5">
                                {ratingBars.map((bar) => (
                                    <div
                                        key={bar.star}
                                        className="grid grid-cols-[26px_1fr_36px] items-center gap-2.5 text-xs text-neutral-500"
                                    >
                                        <span>{bar.star}</span>
                                        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
                                            <div
                                                className="h-full rounded-full bg-neutral-900"
                                                style={{ width: bar.pct }}
                                            />
                                        </div>
                                        <span className="text-right">{bar.pct}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <article className="rounded-[20px] bg-white p-6 w-full">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-sm tracking-[3px]">★★★★★</span>
                                <span className="text-xs text-neutral-500">2 weeks ago</span>
                            </div>
                            <h3 className="mb-2.5 font-serif text-2xl">“Worth every penny”</h3>
                            <p className="text-sm leading-relaxed text-neutral-500">
                                The leather is gorgeous and it only gets better. Fits my laptop, a water bottle
                                and all my everyday clutter. I get compliments constantly.
                            </p>

                            <div className="mt-4 flex gap-2">
                                <div className="size-13 rounded-[10px] bg-linear-to-br from-[#b97a4a] to-[#7a4a28]" />
                                <div className="size-13 rounded-[10px] bg-linear-to-br from-[#8a5a34] to-[#4e2f18]" />
                            </div>

                            <div className="mt-5 flex items-center gap-2.5">
                                <div className="grid size-7.5 place-items-center rounded-full bg-[#e9d9c9] text-xs font-semibold text-neutral-900">
                                    S
                                </div>
                                <div>
                                    <b className="block text-[13px] font-semibold">Sofia M.</b>
                                    <small className="text-xs text-neutral-500">
                                        Verified buyer · Caramel, Standard
                                    </small>
                                </div>
                            </div>
                        </article>

                        <article className="rounded-[20px] bg-white p-6 w-full md:col-span-2 lg:col-span-1">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-sm tracking-[3px]">★★★★★</span>
                                <span className="text-xs text-neutral-500">2 weeks ago</span>
                            </div>
                            <h3 className="mb-2.5 font-serif text-2xl">“My new everyday bag”</h3>
                            <p className="text-sm leading-relaxed text-neutral-500">
                                Beautifully made and surprisingly light. Delivery was fast and the packaging felt
                                really premium. Already eyeing a second colour!
                            </p>

                            <div className="mt-5 flex items-center gap-2.5">
                                <div className="grid size-7.5 place-items-center rounded-full bg-[#e9d9c9] text-xs font-semibold text-neutral-900">
                                    H
                                </div>
                                <div>
                                    <b className="block text-[13px] font-semibold">Hannah K.</b>
                                    <small className="text-xs text-neutral-500">
                                        Verified buyer · Black, Mini
                                    </small>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* Recommendations */}
                <section>
                    <h3 className="pb-8 sm:pb-10 text-3xl sm:text-5xl lg:text-6xl">
                        You may also like
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 sm:pb-14">
                        {products.map((s) => (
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
                </section>
            </Container>
        </main>
    )
}

export default Productdetails
