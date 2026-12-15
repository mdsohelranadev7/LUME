import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import logo from '@/public/Logo.png'
import Container from './Container'
import { ImCheckmark } from 'react-icons/im'
import { IoMdCheckmark } from 'react-icons/io'
import { IoCheckmarkOutline } from 'react-icons/io5'
import { Check } from 'lucide-react';

const Checkout = () => {
    return (
        <>
            <Container>

                <section className=''>
                    <div className="flex justify-end items-center py-6">

                        <Link href={"/"}>
                            <Image src={logo} width={77} height={44} alt='image' />
                        </Link>

                        <div className="flex items-center gap-x-2">
                            <div className="flex items-center">
                                <span className='rounded-full p-1.5 bg-black text-grn'> <Check /> </span>
                                <span className='px-2'>bag </span>
                                <span className='w-7 h-1.5 bg-black'></span>

                            </div>
                            <div className="flex items-center">
                                <span className='rounded-full p-1.5 bg-black text-grn'> <Check /> </span>
                                <span className='px-2'>bag </span>
                                <span className='w-7 h-1.5 bg-black'></span>

                            </div>
                            <div className="flex items-center">
                                <span className='rounded-full p-1.5 bg-black text-grn'> <Check /> </span>
                                <span className='px-2'>bag </span>
                                <span className='w-7 h-1.5 bg-black'></span>

                            </div>
                            <div className="flex items-center">
                                <span className='rounded-full p-1.5 bg-black text-grn'> <Check /> </span>
                                <span className='px-2'>bag </span>
                                <span className='w-7 h-1.5 bg-black'></span>

                            </div>
                            <div className="flex items-center">
                                <span className='rounded-full p-1.5 bg-black text-grn'> <Check /> </span>
                                <span className='px-2'>bag </span>
                                <span className='w-7 h-1.5 bg-black'></span>

                            </div>
                        </div>

                        <div className="">
                            <button>Secure checkout</button>
                        </div>

                    </div>

                </section>

            </Container>
        </>
    )
}

export default Checkout