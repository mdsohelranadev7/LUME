'use client'
import React, { useState } from 'react'
import Container from '../(components)/Container'
import { RxCross2, RxDashboard } from 'react-icons/rx'
import { LiaBarsSolid } from 'react-icons/lia'
import { IoFilter } from 'react-icons/io5'
import { FaAngleUp } from 'react-icons/fa'
import Link from 'next/link'
import Productcart from '../(components)/Productcart'
import shoe from '@/public/shoe.png'
import bag from '@/public/bag.png'
import headphone from '@/public/headphone.png'
import watch from '@/public/watch.png'

const PRODUCTS = [
    { id: 1, img: shoe, name: 'Cloud Runner Sneaker', price: '$150', colorname: 'Footwear · 3 colors', rating: '4.9 (212)' },
    { id: 2, img: bag, name: 'Mara Leather Tote', price: '$180', colorname: 'Bags · 2 colors', rating: '4.8 (164)' },
    { id: 3, img: headphone, name: 'Halo ANC Headphones', price: '$220', colorname: 'Audio · 2 colors', rating: '4.7 (389)' },
    { id: 4, img: watch, name: 'Sólo Classic 36mm', price: '$650', colorname: 'Watches · 3 colors', rating: '4.9 (96)' },
    { id: 5, img: watch, name: 'Sólo Classic 36mm', price: '$650', colorname: 'Watches · 3 colors', rating: '4.9 (96)' },
    { id: 6, img: shoe, name: 'Cloud Runner Sneaker', price: '$150', colorname: 'Footwear · 3 colors', rating: '4.9 (212)' },
    { id: 7, img: bag, name: 'Mara Leather Tote', price: '$180', colorname: 'Bags · 2 colors', rating: '4.8 (164)' },
    { id: 8, img: headphone, name: 'Halo ANC Headphones', price: '$220', colorname: 'Audio · 2 colors', rating: '4.7 (389)' },
]

const CATEGORY_LIST = [
    { name: 'Apparel', count: '(112)' },
    { name: 'Bags', count: '(34)' },
    { name: 'Footwear', count: '(28)' },
    { name: 'Accessories', count: '(46)' },
    { name: 'Home & Living', count: '(28)' },
]

const TOP_CATEGORIES = ['All', 'Apparel', 'Bags', 'Footwear', 'Accessories', 'Audio', 'Watches', 'Home & Living']
const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const COLORS = [
    { name: 'Cream', code: '#EFE9DD' },
    { name: 'Black', code: '#222222' },
    { name: 'Clay', code: '#C9B391' },
    { name: 'Brown', code: '#8B5A3C' },
    { name: 'Sage', code: '#A3B18A' },
    { name: 'Sky', code: '#A9BFD9' },
]

const ShopPage = () => {
    const [select, setselect] = useState([])
    const [sizebox, setsizebox] = useState(null)
    const [clr, setclr] = useState(null)
    const [togle, settogle] = useState(false)
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

    return (
        <div className="bg-bgprimary text-primary pb-16">
            <Container>
                <h4 className="pt-6 text-[13px] sm:text-[14px] pb-5 sm:pb-7 text-[#6B675F]">
                    Home / Shop / Women
                </h4>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7">
                    <div>
                        <h3 className="pb-2 sm:pb-3 text-3xl sm:text-5xl lg:text-6xl">
                            Women’s collection
                        </h3>
                        <span className="text-[#6B675F] text-sm sm:text-base">
                            248 products · Natural fabrics, made to last
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => setMobileFiltersOpen((prev) => !prev)}
                            className="lg:hidden inline-flex items-center gap-2 border border-primary/30 bg-white rounded-full px-4 py-2.5 text-sm font-medium cursor-pointer"
                        >
                            <IoFilter />
                            <span>{mobileFiltersOpen ? 'Hide filters' : 'Filters'}</span>
                        </button>

                        <div className="flex items-center border border-primary/30 bg-white rounded-full pl-4 pr-2">
                            <span className="text-xs sm:text-sm text-[#6B675F] whitespace-nowrap">
                                Sort by :
                            </span>
                            <select
                                aria-label="Sort products"
                                className="w-36 sm:w-48 py-2.5 sm:py-3 pl-2 pr-3 outline-none cursor-pointer font-semibold text-xs sm:text-sm bg-transparent"
                            >
                                <option value="featured">Featured</option>
                                <option value="price-asc">Price: Low-To-High</option>
                                <option value="price-desc">Price: High-To-Low</option>
                                <option value="name-asc">Name: A-Z</option>
                            </select>
                        </div>

                        <div className="flex items-center border border-primary/30 bg-white rounded-full p-1">
                            <button
                                type="button"
                                aria-label="Grid view"
                                className="text-[18px] p-2 rounded-full hover:bg-primary hover:text-white transition-colors cursor-pointer"
                            >
                                <RxDashboard />
                            </button>
                            <button
                                type="button"
                                aria-label="List view"
                                className="text-[18px] p-2 rounded-full hover:bg-primary hover:text-white transition-colors cursor-pointer"
                            >
                                <LiaBarsSolid />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Top Category Pills */}
                <div className="pb-6 sm:pb-8 flex flex-wrap gap-2 items-center font-semibold">
                    {TOP_CATEGORIES.map((d) => (
                        <button
                            key={d}
                            type="button"
                            onClick={() => {
                                if (!select.includes(d)) {
                                    setselect([...select, d])
                                }
                            }}
                            className="px-4 py-2 sm:py-2.5 text-xs sm:text-sm rounded-full bg-white border border-gray-300 hover:border-primary cursor-pointer transition-colors"
                        >
                            {d}
                        </button>
                    ))}
                </div>

                {/* Sidebar + Product Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-10 items-start">
                    <aside
                        className={`${
                            mobileFiltersOpen ? 'block' : 'hidden'
                        } lg:block bg-white/60 lg:bg-transparent rounded-2xl p-4 lg:p-0 border lg:border-0 border-[#E5E0D5]`}
                    >
                        <div className="flex items-center justify-between pb-4 border-b border-[#DED8CA]">
                            <span className="flex items-center gap-x-1.5 font-semibold">
                                <IoFilter /> Filter
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setselect([])
                                    setsizebox(null)
                                    setclr(null)
                                    settogle(false)
                                }}
                                className="text-sm border-b border-primary cursor-pointer"
                            >
                                Clear all
                            </button>
                        </div>

                        <div className="pt-5 border-b border-[#DED8CA]">
                            <div className="flex justify-between items-center pb-2">
                                <h4 className="font-medium text-[15px]">Category</h4>
                                <FaAngleUp />
                            </div>
                            <div>
                                {CATEGORY_LIST.map((s) => (
                                    <label
                                        className="flex items-center justify-between cursor-pointer py-2.5 text-sm"
                                        key={s.name}
                                    >
                                        <span className="flex items-center gap-2">
                                            <input type="checkbox" className="accent-primary" />
                                            <span>{s.name}</span>
                                        </span>
                                        <span className="text-[#6B675F]">{s.count}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="border-b border-[#DED8CA] py-4">
                            <div className="flex items-center justify-between pb-3">
                                <label className="font-medium text-[15px]">Price</label>
                                <FaAngleUp />
                            </div>
                            <input type="range" className="w-full accent-primary" />
                            <div className="grid grid-cols-2 gap-3 pt-4">
                                <input
                                    type="number"
                                    className="border border-gray-300 bg-white w-full h-11 rounded-2xl px-3 text-sm"
                                    placeholder="$50"
                                />
                                <input
                                    type="number"
                                    className="border border-gray-300 bg-white w-full h-11 rounded-2xl px-3 text-sm"
                                    placeholder="$250"
                                />
                            </div>
                        </div>

                        <div className="border-b border-[#DED8CA] py-4">
                            <div className="flex items-center justify-between pb-3">
                                <label className="font-medium text-[15px]">Size</label>
                                <FaAngleUp />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {SIZES.map((se) => (
                                    <button
                                        key={se}
                                        type="button"
                                        onClick={() => setsizebox(se)}
                                        className={`text-sm sm:text-base w-11 h-10 border rounded-xl border-primary bg-white cursor-pointer hover:ring-1 ${
                                            sizebox === se ? 'bg-primary text-white ring-1 ring-primary' : ''
                                        }`}
                                    >
                                        {se}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="border-b border-[#DED8CA] py-4">
                            <div className="flex items-center justify-between pb-3">
                                <label className="font-medium text-[15px]">Color</label>
                                <FaAngleUp />
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {COLORS.map((s) => (
                                    <button
                                        key={s.name}
                                        type="button"
                                        aria-label={s.name}
                                        onClick={() => setclr(s.name)}
                                        className={`w-7 h-7 rounded-full border border-black/15 cursor-pointer ${
                                            clr === s.name ? 'ring-2 ring-black ring-offset-2' : ''
                                        } hover:ring-2 hover:ring-offset-2 hover:ring-black`}
                                        style={{ backgroundColor: s.code }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between py-4 border-b border-[#DED8CA]">
                                <span className="font-medium text-[15px]">Rating</span>
                                <FaAngleUp />
                            </div>
                            <div className="flex items-center justify-between py-4 border-b border-[#DED8CA]">
                                <span className="font-medium text-[15px]">Material</span>
                                <FaAngleUp />
                            </div>
                            <div className="flex items-center justify-between pt-4">
                                <span className="font-medium text-[15px]">In stock only</span>
                                <button
                                    type="button"
                                    aria-label="In stock only"
                                    onClick={() => settogle(!togle)}
                                    className="w-11 h-6.5 rounded-full bg-primary cursor-pointer p-0.5"
                                >
                                    <div
                                        className={`w-5 h-5 rounded-full bg-grn duration-300 transition-transform ${
                                            togle ? 'translate-x-4.5' : 'translate-x-0'
                                        }`}
                                    />
                                </button>
                            </div>
                        </div>
                    </aside>

                    <div>
                        {select.length > 0 && (
                            <ul className="flex flex-wrap items-center gap-2 pb-5">
                                {select.map((i) => (
                                    <li
                                        key={i}
                                        className="px-4 py-2 text-sm rounded-full bg-white border border-gray-300 flex items-center gap-x-2"
                                    >
                                        <Link href="/">{i}</Link>
                                        <button
                                            type="button"
                                            aria-label={`Remove ${i}`}
                                            className="cursor-pointer hover:text-red-600"
                                            onClick={() => setselect(select.filter((s) => s !== i))}
                                        >
                                            <RxCross2 />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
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
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default ShopPage
