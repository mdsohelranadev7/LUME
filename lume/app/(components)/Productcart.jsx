import Image from 'next/image'
import React from 'react'

const Productcart = ({ imgsrc, name, price, colorname, rating }) => {
    return (
        <>
            <div className="w-78 h-105">
                <Image src={imgsrc} width={312} height={320} alt='image'/>

                <div className='flex items-center justify-between pt-3  text-[18px]  font-semibold'>
                    <h3 className="">{name}</h3>
                    <span>{price}</span>
                </div>
                <div className="text-[14px] py-2  flex items-center justify-between">
                    <h4>{colorname}</h4>
                    <span>{rating}</span>
                </div>
                <div className="flex gap-x-1">
                    <span className='p-2 bg-white rounded-full'></span>
                    <span className='p-2 bg-black rounded-full'></span>
                    <span className='p-2 bg-red-500 rounded-full'></span>
                </div>

            </div >
        </>
    )
}

export default Productcart