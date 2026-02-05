import React from 'react'
import 'remixicon/fonts/remixicon.css'
const LeftContent = () => {
    return (
        <div className='h-full flex flex-col w-1/3 bg-blue-600 rounded-2xl '>
            <div>
                <h3 className='text-4xl  leading-12 font-bold px-10 py-8 uppercase'>Prospective <br /> <span className='text-yellow-400 mt-4 mb-4 bg-gray-50 rounded-full px-2'>Customer </span> <br /> Segmentation</h3>
                <p className='text-xl px-11 text-amber-50'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio eius praesentium deserunt quae, error veniam?</p>

            </div>
            <div className='text-8xl px-6 mb-20 py-15'>
                <i className="ri-arrow-right-up-line"></i>
            </div>


        </div>
    )
}

export default LeftContent