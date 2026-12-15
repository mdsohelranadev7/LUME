import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import logo from '@/public/Logo.png'
import Container from './Container'
import { Check, Frown } from 'lucide-react';
import { FaAngleDown, FaLock } from 'react-icons/fa'
import Flex from './Flex'



const steps = ["bag", "address", "payment", "review", "done"];

const Checkout = () => {
    return (
        <>
            <div className="py-6 border-b bg-bgprimary ">
                <Container>
                    <div className=" flex justify-between items-center ">

                        <Link href={"/"}>
                            <Image src={logo} width={77} height={44} alt='image' />
                        </Link>

                        <div className="flex items-center gap-x-2">
                            {steps.map((s, index) => {
                                return (
                                    <div className=" flex items-center" key={s}>
                                        <span className='rounded-full p-1.5 bg-black text-grn'> <Check /></span>
                                        <span className='px-2'>{s}</span>

                                        {index !== steps.length - 1 && (
                                            <span className='w-7 h-1.5 bg-black'></span>
                                        )}
                                    </div>
                                )

                            })}

                        </div>

                        <div className="">
                            <button className='flex items-center gap-x-2 cursor-pointer px-3 py-2 hover:border rounded-3xl transition-all  '> <FaLock />Secure checkout</button>
                        </div>

                    </div>


                </Container>
            </div>



            <div className="bg-bgprimary">
                <Container>
                    <Flex>
                        <div className="pt-12 w-[60%]">
                            <h3 className='italic text-[56px] pb-6'>Almost there — let’s get it to you.</h3>
                            <section className='flex items-center justify-between pb-4 '>
                                <button className='font-medium text-[18px] px-20.25 py-4.5 bg-primary text-white rounded-2xl'>Apple Pay</button>
                                <button className='font-medium text-[18px] px-20.25 py-4.5 bg-primary text-white rounded-2xl'>Apple Pay</button>
                                <button className='font-medium text-[18px] px-20.25 py-4.5 bg-primary text-white rounded-2xl'>Apple Pay</button>
                            </section>
                            <div className="flex items-center gap-4 w-full">
                                <span className="h-px flex-1 bg-gray-300"></span>
                                <span className="text-[13px] font-medium text-[#6B675F]">or pay with card</span>
                                <span className="h-px flex-1 bg-gray-300"></span>
                            </div>



                            <section className="rounded-3xl bg-white p-5 my-6">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">1</span>
                                        <h2 className="text-xl font-medium">Contact</h2>
                                    </div>
                                    <button type="button" className="text-xs underline underline-offset-2">Edit</button>
                                </div>
                                <p className="text-sm text-neutral-500">sofia.morgan@email.com · +1 (555) 201-4482</p>
                            </section>


                            <section className="rounded-3xl bg-white p-5">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">2</span>
                                        <h2 className="text-xl font-medium">Delivery address</h2>
                                    </div>
                                    <button type="button" className="text-xs underline underline-offset-2">Edit</button>
                                </div>

                                <div className="flex flex-col gap-4">

                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">Country / region</span>
                                        <div className="relative">
                                            <select className="appearance-none py-4 px-4.5 w-full bg-bgprimary rounded-2xl outline-none focus:ring-2 focus:ring-black/20 ">
                                                <option>United States</option>
                                                <option>Bangladesh</option> 
                                                <option>United Kingdom</option>
                                                <option>Canada</option>
                                            </select>
                                            <span className='absolute top-1/2 transition-transform  -translate-y-1/2 right-2'><FaAngleDown /></span>
                                        </div>
                                    </label>

                                    <div className="grid grid-cols-2 gap-3">
                                        <label className="flex flex-col gap-1.5">
                                            <span className="text-[11px] text-neutral-500">First name</span>
                                            <input type="text" className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20" placeholder='Enter your first name' />
                                        </label>
                                        <label className="flex flex-col gap-1.5">
                                            <span className="text-[11px] text-neutral-500">Last name</span>
                                            <input type="text" className='h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20' placeholder='Enter your last name' />
                                        </label>
                                    </div>

                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">Address</span>
                                        <input type="text" className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20" placeholder='Enter your Address' />
                                    </label>

                                    <label className="flex flex-col gap-1.5">
                                        <span className="text-[11px] text-neutral-500">Apartment, suite (optional)</span>
                                        <input type="text" className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20"  placeholder='Enter your apartment' />
                                    </label>

                                    <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-3">
                                        <label className="flex flex-col gap-1.5">
                                            <span className="text-[11px] text-neutral-500">City</span>
                                            <input type="text" className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20" placeholder='Enter your City' />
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
                                                <span className='absolute top-1/2 transition-transform  -translate-y-1/2 right-2'><FaAngleDown /></span>
                                            </div>
                                        </label>

                                        <label className="flex flex-col gap-1.5">
                                            <span className="text-[11px] text-neutral-500">ZIP code</span>
                                            <input type="text" className="h-12 w-full rounded-xl bg-[#f3efe7] px-4 text-sm outline-none focus:ring-2 focus:ring-black/20" placeholder='Enter your Zip code' />
                                        </label>
                                    </div>
                                </div>
                            </section>

                            <section className="rounded-3xl bg-white p-5 mt-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-medium text-white">3</span>
                                    <h2 className="text-xl font-medium">Shipping method</h2>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 transition-colors ">
                                        <input type="radio" className='peer sr-only'/>

                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 peer-checked:border-black peer-checked:bg-black [&>span]:hidden peer-checked:[&>span]:block">
                                            <span className="h-2 w-2 rounded-full bg-white"></span>
                                        </span>
                                        
                                        
                                       
                                        <span className="flex flex-1 flex-col">
                                            <span className="text-sm font-medium">Express delivery</span>
                                            <span className="text-[11px] text-neutral-500">Arrives Fri, Dec 11 · tracked</span>
                                        </span>
                                        <span className="text-sm">Free</span>
                                    </label>


                                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 transition-colors">
                                        <input type="radio" />
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 peer-checked:border-black peer-checked:bg-black [&>span]:hidden peer-checked:[&>span]:block">
                                            <span className="h-2 w-2 rounded-full bg-white"></span>
                                        </span>
                                        
                                        <span className="flex flex-1 flex-col">
                                            <span className="text-sm font-medium">Standard delivery</span>
                                            <span className="text-[11px] text-neutral-500">3–5 business days · carbon neutral</span>
                                        </span>
                                        <span className="text-sm">Free</span>
                                    </label>

                                </div>
                            </section>



                        </div>
                        <div className="w-[40%]">

                        </div>
                    </Flex>
                </Container>
            </div>
        </>
    )
}

export default Checkout