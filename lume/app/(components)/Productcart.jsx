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
            if (colorbox.current && !colorbox.current.contains(a.target)) {
                setSelected(null)
            }
        }

        document.addEventListener('mousedown', handleout)
        return () => document.removeEventListener('mousedown', handleout)
    }, [])

    return (
        <div className="w-full relative cursor-pointer group">
            <div className="relative w-full overflow-hidden rounded-2xl bg-[#EFECE4]">
                <Image
                    src={imgsrc}
                    width={312}
                    height={320}
                    alt={name || 'product'}
                    className="w-full h-auto aspect-[312/320] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="absolute top-3.5 right-3.5 text-[16px] sm:text-[18px] p-2.5 sm:p-3 border border-[#E5E0D5] rounded-full bg-white text-primary cursor-pointer"
                >
                    <FaRegHeart className="hover:text-red-500 transition-colors" aria-hidden="true" />
                </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 text-[16px] sm:text-[18px] font-semibold text-primary">
                <h3 className="truncate">{name}</h3>
                <span className="shrink-0">{price}</span>
            </div>

            <div className="text-[13px] sm:text-[14px] py-1.5 flex items-center justify-between gap-2 text-[#6B675F]">
                <h4 className="truncate">{colorname}</h4>
                <span className="shrink-0">{rating}</span>
            </div>

            <div className="flex gap-x-2 pt-1" ref={colorbox}>
                {colors.map((c) => (
                    <button
                        key={c}
                        type="button"
                        aria-label={`Select color ${c}`}
                        onClick={() => setSelected(c)}
                        style={{ backgroundColor: c }}
                        className={`w-5 h-5 rounded-full border border-black/15 cursor-pointer ${
                            selected === c ? 'ring-2 ring-black ring-offset-2' : ''
                        }`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Productcart
