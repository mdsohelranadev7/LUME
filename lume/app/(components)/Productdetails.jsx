'use client'
import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Image from 'next/image'
import { MdOutlineStar } from 'react-icons/md'
import { CiExport } from 'react-icons/ci'
import { FaArrowLeft, FaArrowRight, FaCheck, FaMinus, FaRegHeart } from 'react-icons/fa'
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

    let bagprize = 189.00

    const [count, setcount] = useState(1)

    const total = Math.floor(count * bagprize * 100) / 100



    const color = ["#A0612F", "#1F1F1F", "#D8C3A5", "#6B4A35"]
    const [rings, setrings] = useState(null)
    const box = useRef()

    useEffect(() => {
        function out(s) {
            if (box.current && !box.current.contains(s.target))
                setrings(null)

        }
        document.addEventListener("mousedown", out)
        return () => document.removeEventListener("mousedown", out)


    }, [])



    useEffect(() => {
        function sl() {

        }

    }, [])

    const products = [
        { id: 1, img: shoe, name: "Cloud Runner Sneaker", price: "$150", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Footwear · 3 colors", rating: "4.9 (212)" },
        { id: 2, img: bag, name: "Mara Leather Tote", price: "$180", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Bags · 2 colors", rating: "4.8 (164)" },
        { id: 3, img: headphone, name: "Halo ANC Headphones", price: "$220", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Halo ANC Headphones", rating: "4.7 (389)" },
        { id: 4, img: watch, name: "Sólo Classic 36mm", price: "$650", colornaem: "Footwear · 3 colors", rating: "4.9 (212)", colorname: "Sólo Classic 36mm", rating: "4.9 (96)" },
    ]


    return (
        <>
            <main className="">
                <Container>
                    <h4 className='py-6 text-[14px]  text-left'>Home  /  Shop  /  Women</h4>
                    <section className='flex justify-between '>
                        <div className="flex items-start gap-x-4">
                            <figure className='grid grid-rows-4 gap-y-3'>
                                <Image className='border border-black rounded-2xl' src={bag} width={88} height={110} alt='image' />
                                <Image className='border border-black rounded-2xl' src={bag} width={88} height={110} alt='image' />
                                <Image className='border border-black rounded-2xl' src={bag} width={88} height={110} alt='image' />
                                <Image className='border border-black rounded-2xl' src={bag} width={88} height={110} alt='image' />
                            </figure>

                            <figure>
                                <Image src={bag} width={616} height={760} alt='image' />
                            </figure>
                        </div>


                        <div className="">

                            <div className="flex gap-x-2.5 items-center text-[16px]">
                                <span className='flex gap-x-0.5'>
                                    <MdOutlineStar />
                                    <MdOutlineStar />
                                    <MdOutlineStar />
                                    <MdOutlineStar />
                                    <MdOutlineStar />
                                </span>
                                <span>4.8 · 164 reviews</span>
                            </div>


                            <div className="pt-7 flex gap-x-23.25">
                                <h1 className='text-5xl'>Mara Leather <i>Tote</i></h1>
                                <div className="flex gap-x-2 items-center">
                                    <button className='text-[20px] p-3 border rounded-full bg-white cursor-pointer text-gray-700 hover:text-white hover:bg-blue-600 hover:rotate-90 transition-all duration-500 '><CiExport /></button>
                                    <button className='text-[20px] p-3 border rounded-full bg-white cursor-pointer text-gray-700 hover:text-red-500 transition-all duration-300  '><FaRegHeart /></button>
                                </div>
                            </div>


                            <div className="flex items-center py-3.5">
                                <span className="text-[28px] font-semibold">{bagprize}</span>
                                <del className="px-3 text-[18px] text-[#6B675F] ">$236.00</del>
                                <span className="text-[13px] font-medium px-2.5 py-1.5 bg-grn rounded-3xl text-primary" >You save $47</span>
                            </div>


                            <p className="text-[18px] text-[#6B675F] pb-7  [word-spacing:7px] border-b border-textprimary ">A roomy everyday tote in full-grain pebbled leather that softens <br /> beautifully with time. Unlined interior, magnetic closure and an <br /> inner zip pocket for the essentials.</p>


                            <div className="">
                                <p className='pt-7 pb-3.5'>Color: <b>Caramel</b></p>
                                <div className={"flex gap-x-3"} ref={box}>
                                    {color.map((s) => (
                                        <button
                                            key={s}
                                            aria-label={`Select color ${s}`}
                                            onClick={() => setrings(s)}
                                            style={{ backgroundColor: s }}
                                            className={`w-12 h-12 rounded-full  hover: ring - offset - 2 cursor-pointer ${rings === s ? "ring-2 ring-black ring-offset-2" : ""} `}
                                        >

                                        </button>

                                    ))}


                                </div>
                            </div>


                            <div className="">
                                <p className='text-[18px] pt-7 pb-3.5'>Size: <b>Standard</b></p>

                                <div className="flex justify-between">
                                    <button className='px-12.5 py-3.5 border rounded-2xl font-medium bg-white'>Mini <small className='font-normal'> <br />24 × 18 cm</small></button>

                                    <button className='px-12.5 py-3.5 border rounded-2xl font-medium bg-white'>Standard <small className='font-normal'> <br />36 × 30 cm</small></button>

                                    <button className='px-12.5 py-3.5 border rounded-2xl font-medium bg-white'>Large <small className='font-normal'> <br />44 × 36 cm</small></button>

                                </div>
                            </div>


                            <div className="flex justify-between py-7">
                                <div className="rounded-3xl px-2 border">

                                    <button className='rounded-full bg-grn w-10 h-10 text-[16px] cursor-pointer disabled:opacity-30  disabled:cursor-not-allowed ' onClick={() => setcount(count - 1)} disabled={count === 1}>
                                        −
                                    </button>
                                    <span className='text-[18px] px-5'>{count}</span>
                                    <button className='rounded-full bg-grn w-10 h-10 text-[16px] cursor-pointer' onClick={() => setcount(count + 1)}>+</button>

                                </div>
                                <button className="px-24.25 bg-primary rounded-3xl text-white text-[15px] flex items-center gap-x-2.5"><SlHandbag />  Add to bag — <span>{total}</span></button>
                            </div>

                            <button className="text-[15px] px-45.75 py-4.5 bg-grn rounded-4xl w-full font-medium">Buy now with Apple Pay</button>

                            <p className="text-[14px] text-[#6B675F] text-center py-7"> In stock — only 6 left in Caramel. Order in the next 4h 12m for delivery Friday.</p>


                            <div className="mb-7">
                                <div className='flex gap-x-4 bg-white p-5 rounded-t-2xl mb-0.5 '>
                                    <span className='text-[20px] p-3 rounded-2xl bg-bgprimary'><TbTruckDelivery /></span>

                                    <div className="flex flex-col">
                                        <span className='text-[15px] font-medium'>Free delivery by Fri, Dec 11</span>
                                        <span className='text-[14px] text-[#6B675F]'>On orders over $75 · Express available</span>
                                    </div>

                                </div>
                                <div className='flex gap-x-4 bg-white p-5 rounded-b-2xl '>
                                    <span className='text-[20px] p-3 rounded-2xl bg-bgprimary'><TbTruckDelivery /></span>

                                    <div className="flex flex-col">
                                        <span className='text-[15px] font-medium'>Free 30-day returns</span>
                                        <span className='text-[14px] text-[#6B675F]'>Easy drop-off or home pickup</span>
                                    </div>

                                </div>
                            </div>

                            <div className="">
                                <div className="flex justify-between">
                                    <h5>Details & materials</h5>
                                    <span><FaMinus /></span>
                                </div>
                                <div className="border-b border-textprimary">
                                    <span className='flex items-center gap-x-2.5 py-3.5'> <FaCheck /> Full-grain Italian pebbled leather, vegetable tanned</span>
                                    <span className='flex items-center gap-x-2.5 py-3.5'> <FaCheck /> Fits a 16" laptop · Magnetic snap closure</span>
                                    <span className='flex items-center gap-x-2.5 py-3.5'> <FaCheck /> Inner zip pocket + 2 slip pockets</span>
                                    <span className='flex items-center gap-x-2.5 py-3.5'> <FaCheck /> Ethically made in Portugal</span>
                                </div>
                                <div className="py-5 border-b border-textprimary ">
                                    <div className=" flex justify-between items-center">
                                        <span>Shipping & returns</span>
                                        <span><FiPlus /></span>
                                    </div>

                                </div>
                                <div className="py-5 border-b mb-24.5 border-textprimary">
                                    <div className=" flex justify-between items-center">
                                        <span>Care guide</span>
                                        <span><FiPlus /></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="">
                        <h5 className=''>Designed for real life</h5>
                        <h4 className='text-5xl pt-3 pb-10'>Made to be carried everywhere</h4>
                    </div>
                    <div className="flex justify-between items-center pb-24">
                        <Image src={lifestyle} width={520} height={560} alt='image' />
                        <div className="flex flex-col gap-y-4">
                            <Image src={details} />
                            <div className=" flex justify-between">
                                <Image src={frame1} width={248} height={272} alt='image' />
                                <Image src={frame2} width={248} height={272} alt='image' />
                                <Image src={frame3} width={248} height={272} alt='image' />

                            </div>


                        </div>
                    </div>

                    <div className=" pb-24">
                        <header className="mb-5 flex items-end justify-between gap-4">
                            <h2 className=" text-4xl tracking-tight sm:text-5xl">
                                What customers <em>say</em>
                            </h2>
                            <button type="button"
                                className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium transition hover:bg-white dark:border-neutral-700 dark:hover:bg-neutral-800">
                                Write a review
                            </button>
                        </header>


                        <div className="flex justify-between">
                            <section className="rounded-[20px] bg-white p-8 dark:bg-neutral-900 w-95 h-109.25">
                                <p className="mb-5 font-serif text-[112px] ">4.8</p>
                                <div className="text-[20px] tracking-[3px] flex gap-x-2 pb-5">
                                    <IoStar />
                                    <IoStar />
                                    <IoStar />
                                    <IoStar />
                                    <IoStar />

                                </div>
                                <p className=" text-[#6B675F] text-[14px] ">Based on 164 verified reviews</p>

                                <div className="mt-5 grid gap-2.5">
                                    <div className="grid grid-cols-[22px_1fr_34px] items-center gap-2.5 text-xs text-neutral-500">
                                        <span>5 ★</span>
                                        <div className="h-2  w-60.25 rounded-full bg-neutral-200 dark:bg-neutral-700">
                                            <div className="h-full w-[82%] rounded-full bg-neutral-900 dark:bg-neutral-100"></div>
                                        </div>
                                        <span className="text-right">82%</span>
                                    </div>
                                    <div className="grid grid-cols-[22px_1fr_34px] items-center gap-2.5 text-xs text-neutral-500">
                                        <span>4 ★</span>
                                        <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><div className="h-full w-[12%] rounded-full bg-neutral-900 dark:bg-neutral-100"></div></div>
                                        <span className="text-right">12%</span>
                                    </div>
                                    <div className="grid grid-cols-[22px_1fr_34px] items-center gap-2.5 text-xs text-neutral-500">
                                        <span>3 ★</span>
                                        <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><div className="h-full w-[4%] rounded-full bg-neutral-900 dark:bg-neutral-100"></div></div>
                                        <span className="text-right">4%</span>
                                    </div>
                                    <div className="grid grid-cols-[22px_1fr_34px] items-center gap-2.5 text-xs text-neutral-500">
                                        <span>2 ★</span>
                                        <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><div className="h-full w-[1%] rounded-full bg-neutral-900 dark:bg-neutral-100"></div></div>
                                        <span className="text-right">1%</span>
                                    </div>
                                    <div className="grid grid-cols-[22px_1fr_34px] items-center gap-2.5 text-xs text-neutral-500">
                                        <span>1 ★</span>
                                        <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><div className="h-full w-[1%] rounded-full bg-neutral-900 dark:bg-neutral-100"></div></div>
                                        <span className="text-right">1%</span>
                                    </div>
                                </div>
                            </section>


                            <article className="rounded-[20px] bg-white p-6 dark:bg-neutral-900 w-112.5 h-91.25">
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-sm tracking-[3px]">★★★★★</span>
                                    <span className="text-xs text-neutral-500">2 weeks ago</span>
                                </div>
                                <h3 className="mb-2.5 font-serif text-2xl">“Worth every penny”</h3>
                                <p className="text-sm leading-relaxed text-neutral-500">
                                    The leather is gorgeous and it only gets better. Fits my laptop, a water bottle and all my everyday clutter. I get compliments constantly.
                                </p>

                                <div className="mt-4 flex gap-2">
                                    <div className="size-13 rounded-[10px] bg-linear-to-br from-[#b97a4a] to-[#7a4a28]"></div>
                                    <div className="size-13 rounded-[10px] bg-linear-to-br from-[#8a5a34] to-[#4e2f18]"></div>
                                </div>

                                <div className="mt-5 flex items-center gap-2.5">
                                    <div className="grid size-7.5 place-items-center rounded-full bg-[#e9d9c9] text-xs font-semibold text-neutral-900">S</div>
                                    <div>
                                        <b className="block text-[13px] font-semibold">Sofia M.</b>
                                        <small className="text-xs text-neutral-500">Verified buyer · Caramel, Standard</small>
                                    </div>
                                </div>
                            </article>




                            <article className="rounded-[20px] bg-white p-6 dark:bg-neutral-900 w-118.75 h-69.25">
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-sm tracking-[3px]">★★★★★</span>
                                    <span className="text-xs text-neutral-500">2 weeks ago</span>
                                </div>
                                <h3 className="mb-2.5 font-serif text-2xl">“My new everyday bag”</h3>
                                <p className="text-sm leading-relaxed text-neutral-500">
                                    Beautifully made and surprisingly light. Delivery was fast and the packaging felt really premium. Already eyeing a second colour!
                                </p>

                                <div className="mt-5 flex items-center gap-2.5">
                                    <div className="grid size-7.5 place-items-center rounded-full bg-[#e9d9c9] text-xs font-semibold text-neutral-900">H</div>
                                    <div>
                                        <b className="block text-[13px] font-semibold">Hannah K.</b>
                                        <small className="text-xs text-neutral-500">Verified buyer · Black, Mini</small>
                                    </div>
                                </div>
                            </article>
                        </div>









                    </div>
                    <div className="">
                        <h3 className='pb-10 text-6xl'>You may also like</h3>

                        <section id='newin'>
                            <div className="pb-12">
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
                            </div>
                        </section>
                    </div>
                </Container>
            </main >


        </>
    )
}

export default Productdetails
