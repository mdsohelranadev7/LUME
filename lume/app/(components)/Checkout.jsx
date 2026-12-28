import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import logo from '@/public/Logo.png'
import Container from './Container'
import { FaAngleDown, FaLock } from 'react-icons/fa'
import { FiCheck } from 'react-icons/fi'

const steps = ['bag', 'address', 'payment', 'review', 'done']

const Checkout = () => {
    return (
        <div className="bg-bgprimary text-primary pb-14">
            <div className="py-5 sm:py-6 border-b border-[#E5E0D5]">
                <Container>
                    <div className="flex flex-wrap justify-between items-center gap-4">
                        <Link href="/" className="shrink-0">
                            <Image src={logo} width={77} height={44} alt="lumé" />
                        </Link>

                        <div className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-center gap-x-1.5 sm:gap-x-2 overflow-x-auto py-1">
                            {steps.map((s, index) => (
                                <div className="flex items-center shrink-0" key={s}>
                                    <span className="rounded-full p-1 bg-black text-grn text-xs">
                                        <FiCheck />
                                    </span>
                                    <span className="px-1.5 sm:px-2 text-xs sm:text-sm capitalize">{s}</span>
                                    {index !== steps.length - 1 && (
                                        <span className="w-4 sm:w-7 h-0.5 bg-black/70" />
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="order-2 lg:order-3">
                            <button
                                type="button"
                                className="flex items-center gap-x-2 cursor-pointer px-3 py-2 text-xs sm:text-sm hover:border rounded-3xl transition-all"
                            >
                                <FaLock /> Secure checkout
                            </button>
                        </div>
                    </div>
                </Container>
            </div>

            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-8 pt-8 sm:pt-12 items-start">
                    <div>
                        <h3 className="italic font-serif text-3xl sm:text-4xl lg:text-[52px] leading-tight pb-6">
                            Almost there — let’s get it to you.
                        </h3>

                        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4">
                            <button
                                type="button"
                                className="font-medium text-base sm:text-[18px] py-3.5 sm:py-4 bg-primary text-white rounded-2xl cursor-pointer"
                            >
                                Apple Pay
                            </button>
                            <button
                                type="button"
                                className="font-medium text-base sm:text-[18px] py-3.5 sm:py-4 bg-white text-black rounded-2xl cursor-pointer"
                            >
                                G Pay
                            </button>
                            <button
                                type="button"
                                className="font-medium text-base sm:text-[18px] py-3.5 sm:py-4 bg-grn text-black rounded-2xl cursor-pointer"
                            >
                                PayPal
                            </button>
                        </section>

                        <div className="flex items-center gap-4 w-full">
                            <span className="h-px flex-1 bg-gray-300" />
                            <span className="text-[13px] font-medium text-[#6B675F]">or pay with card</span>
                            <span className="h-px flex-1 bg-gray-300" />
                        </div>

                        <section className="rounded-3xl bg-white p-5 my-6">
                            <div className="mb-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">
                                        1
                                    </span>
                                    <h2 className="text-lg sm:text-xl font-medium">Contact</h2>
                                </div>
                                <button type="button" className="text-xs underline underline-offset-2">
                                    Edit
                                </button>
                            </div>
                            <p className="text-sm text-neutral-500">sofia.morgan@email.com · +1 (555) 201-4482</p>
                        </section>

                        <section className="rounded-3xl bg-white p-5">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">
                                        2
                                    </span>
                                    <h2 className="text-lg sm:text-xl font-medium">Delivery address</h2>
                                </div>
                                <button type="button" className="text-xs underline underline-offset-2">
                                    Edit
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                <label className="flex flex-col gap-1.5">
                                    <span className="text-[11px] text-neutral-500">Country / region</span>
                                    <div className="relative">
                                        <select className="appearance-none py-3.5 px-4 w-full bg-bgprimary rounded-2xl outline-none focus:ring-2 focus:ring-black/20">
                                            <option>United States</option>
                                            <option>Bangladesh</option>
                                            <option>United Kingdom</option>
                                            <option>Canada</option>
                                        </select>
                                        <span className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none">
                                            <FaAngleDown />
                                        </span>
                                    </div>
                                </label>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">First name</span>
                                        <input
                                            type="text"
                                            className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                            placeholder="Enter your first name"
                                        />
                                    </label>
                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">Last name</span>
                                        <input
                                            type="text"
                                            className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                            placeholder="Enter your last name"
                                        />
                                    </label>
                                </div>

                                <label className="flex flex-col gap-1.5">
                                    <span className="text-[11px] text-neutral-500">Address</span>
                                    <input
                                        type="text"
                                        className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                        placeholder="Enter your Address"
                                    />
                                </label>

                                <label className="flex flex-col gap-1.5">
                                    <span className="text-[11px] text-neutral-500">Apartment, suite (optional)</span>
                                    <input
                                        type="text"
                                        className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                        placeholder="Enter your apartment"
                                    />
                                </label>

                                <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_0.9fr_1fr] gap-3">
                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">City</span>
                                        <input
                                            type="text"
                                            className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                            placeholder="Enter your City"
                                        />
                                    </label>

                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">State</span>
                                        <div className="relative">
                                            <select className="h-12 w-full appearance-none rounded-xl bg-[#f3efe7] px-4 pr-9 text-sm outline-none focus:ring-2 focus:ring-black/20">
                                                <option>NY</option>
                                                <option>CA</option>
                                                <option>TX</option>
                                                <option>FL</option>
                                            </select>
                                            <span className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none">
                                                <FaAngleDown />
                                            </span>
                                        </div>
                                    </label>

                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">ZIP code</span>
                                        <input
                                            type="text"
                                            className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"
                                            placeholder="Enter your Zip code"
                                        />
                                    </label>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-3xl bg-white p-5 mt-6">
                            <div className="mb-4 flex items-center gap-3">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">
                                    3
                                </span>
                                <h2 className="text-lg sm:text-xl font-medium">Shipping method</h2>
                            </div>

                            <div className="flex flex-col gap-3">
                                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 transition-colors">
                                    <input type="radio" name="checkoutShipping" defaultChecked className="accent-black" />
                                    <span className="flex flex-1 flex-col">
                                        <span className="text-sm font-medium">Express delivery</span>
                                        <span className="text-[11px] text-neutral-500">
                                            Arrives Fri, Dec 11 · tracked
                                        </span>
                                    </span>
                                    <span className="text-sm">Free</span>
                                </label>

                                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 transition-colors">
                                    <input type="radio" name="checkoutShipping" className="accent-black" />
                                    <span className="flex flex-1 flex-col">
                                        <span className="text-sm font-medium">Standard delivery</span>
                                        <span className="text-[11px] text-neutral-500">
                                            3–5 business days · carbon neutral
                                        </span>
                                    </span>
                                    <span className="text-sm">Free</span>
                                </label>
                            </div>
                        </section>
                    </div>

                    <div className="rounded-3xl bg-[#ECE8DE] border border-[#E2DDD2] p-6">
                        <h3 className="text-lg font-semibold mb-2">Order summary</h3>
                        <p className="text-sm text-[#6B675F] mb-4">
                            Review your selected items and proceed with secure payment.
                        </p>
                        <Link
                            href="/Checkout"
                            className="inline-flex w-full items-center justify-center rounded-full bg-primary text-white py-3.5 px-6 text-sm font-medium hover:bg-neutral-800 transition"
                        >
                            Continue to full checkout
                        </Link>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Checkout
