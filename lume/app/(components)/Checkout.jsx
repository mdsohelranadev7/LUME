import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import logo from '@/public/Logo.png'
import Container from './Container'
import { Check, Frown } from 'lucide-react';
import { FaLock } from 'react-icons/fa'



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
                    <div className="pt-12">
                        <div className="">
                            
                            
                        </div>
                    </div>
                </Container>
            </div>
        </>
    )
}

export default Checkout