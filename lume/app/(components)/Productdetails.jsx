'use client'
import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Image from 'next/image'
import bag from '@/public/bag.png'
import { MdOutlineStar } from 'react-icons/md'
import { CiExport } from 'react-icons/ci'
import { FaRegHeart } from 'react-icons/fa'
import { SlHandbag } from 'react-icons/sl'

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
                                            className={`w - 12 h - 12 rounded - full hover: ring - 2 hover: ring - offset - 2 ${rings === s ? "ring-2 ring-black ring-offset-2" : ""} `}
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

                            <button className="apple-pay">Buy now with Apple Pay</button>

                            <p className="stock">● In stock — only 6 left in Caramel.</p>

                            {/* ডেলিভারি */}
                            <div className="info-box">
                                <div>🚚 Free delivery by Fri, Dec 11</div>
                                <div>↩ Free 30-day returns</div>
                            </div>

                        </div>


                    </section>


                </Container>
            </main >


        </>
    )
}

export default Productdetails
