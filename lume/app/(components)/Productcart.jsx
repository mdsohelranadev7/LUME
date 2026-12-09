'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { FaRegHeart } from 'react-icons/fa'

const colors = ['#E2DDD2', '#1f1f1f', '#C9B79C']

const Productcart = ({ imgsrc, name, price, colorname, rating }) => {
    const [selected, setSelected] = useState(null)
    const colorbox = useRef()
    useEffect(() => {
        function handleout(a) {
            if (colorbox.current && !colorbox.current.contains(a.target))
                setSelected(null)

        }

        document.addEventListener("mousedown", handleout)
        return () => document.removeEventListener("mousedown", handleout)

    }, [])


    return (
        <div className="w-78 h-105 relative cursor-pointer" >
            <Image src={imgsrc} width={312} height={320} alt="image" />

            <button
                aria-label="Add to wishlist"
                className='absolute top-4 right-4 text-[18px] p-3 border rounded-full bg-white cursor-pointer'
            >
                <FaRegHeart className='hover:text-red-500 ' aria-hidden="true" />
            </button>

            <div className='flex items-center justify-between pt-3 text-[18px] font-semibold'>
                <h3>{name}</h3>
                <span>{price}</span>
            </div>

            <div className="text-[14px] py-2 flex items-center justify-between">
                <h4>{colorname}</h4>
                <span>{rating}</span>
            </div>

            <div className="flex gap-x-2 " ref={colorbox}>
                {colors.map((c) => (
                    <button
                        key={c}
                        aria-label={`Select color ${c}`}
                        onClick={() => setSelected(c)}
                        style={{ backgroundColor: c }}
                        className={`w-5 h-5 rounded-full border cursor-pointer ${selected === c ? "ring-2 ring-black ring-offset-2" : ""
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Productcart