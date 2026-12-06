

import Container from '../(components)/Container'
import { RxDashboard } from 'react-icons/rx'
import { LiaBarsSolid } from 'react-icons/lia'
import { IoFilter } from 'react-icons/io5'
import { FaAngleUp } from 'react-icons/fa'


const page = () => {

    const categoryList = [
        { name: 'Apparel', count: "(112)" },
        { name: 'Bags', count: "(34)" },
        { name: 'Footwear', count: "(28)" },
        { name: 'Accessories', count: "(46)" },
        { name: 'Home & Living', count: "(28)" },
    ]

    const topCategories = ['All', 'Apparel', 'Bags', 'Footwear', 'Accessories', 'Audio', 'Watches', 'Home & Living']



    return (
        <>
            <div className="bg-bgprimary">
                <Container>
                    <h4 className='pt-6 text-[14px] pb-7'>Home  /  Shop  /  Women</h4>
                    <div className="flex justify-between items-center pb-7">
                        <div className="">
                            <h3 className='pb-3 text-6xl'>Women’s collection</h3>
                            <span className='text-[#6B675F]  pb-10 '>248 products · Natural fabrics, made to last</span>
                        </div>
                        <div className="flex items-center gap-x-2.5">
                            <div className="flex items-center border rounded-3xl pl-5">
                                <h3>Sort by :</h3>
                                <select className='w-52  py-3.5 pr-6 mr-4 outline-0 cursor-pointer font-semibold' name="" id="">
                                    <option className='w-20' value="">Featured</option>
                                    <option className='w-20' value="">Price: Low-To-Hign</option>
                                    <option className='w-20' value="">Price: Hign-To-Low</option>
                                    <option className='w-20' value="">Name: A-Z</option>
                                </select>

                            </div>

                            <div className="flex items-center border rounded-3xl py-1 px-1">
                                <button className='text-[18px] p-2.5 rounded-full hover:bg-primary hover:text-white'> <RxDashboard /></button>
                                <button className='text-[18px] p-2.5 rounded-full hover:bg-primary hover:text-white'> <LiaBarsSolid /></button>
                            </div>

                        </div>
                    </div>
                    <div className=" pb-8 flex gap-x-2 items-center font-semibold">
                        {topCategories.map((d) => {
                            return (
                                <div className="" key={d}>
                                    <button className='px-4.5 py-3 rounded-4xl  bg-white border border-gray-400'>{d}</button>
                                </div>

                            )
                        })}
                    </div>





                    <div className="grid grid-cols-[270px_1fr] gap-x-10">
                        <div className="">
                            <div className="flex items-center justify-between pb-5 border-b">

                                <span className='flex items-center gap-x-1 font-semibold'> <IoFilter /> Filter</span>
                                <button className='border-b'>Clear all</button>
                            </div>

                            <div className="pt-5">
                                <div className="flex justify-between items-center">
                                    <h4 className='font-medium text-[15px]'>Category</h4>
                                    <FaAngleUp />
                                </div>

                                <div className="">
                                    {categoryList.map((s) => {
                                        return (
                                            <label className="flex items-center gap-2 cursor-pointer py-4" key={s.name} >

                                                <input type="checkbox" />
                                                <span>{s.name}</span>
                                                <span>{s.count}</span>


                                            </label>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="">
                                <div className="flex items-center justify-between py-4">
                                    <label htmlFor="">Price</label>
                                    <span> <FaAngleUp /></span>
                                </div>
                                <input type="range" className='w-full' />

                                <div className="flex justify-between py-4 border-b">
                                    <input type="number"  className='border w-33 h-12.5 rounded-2xl pl-4' placeholder='$50' />
                                    <input type="text" className='border w-33 h-12.5 rounded-2xl ' />
                                </div>

                            </div>

                        </div>
                        <div className="">
                            s
                        </div>


                    </div>








                </Container>

            </div>
        </>
    )
}

export default page