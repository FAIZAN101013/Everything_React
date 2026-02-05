import React from 'react'
import 'remixicon/fonts/remixicon.css'
import LeftHeroText from './LeftHeroText'
import LeftArrow from './LeftArrow'
const LeftContent = () => {
    return (
        <div className='h-full flex flex-col w-1/3 bg-blue-600 rounded-2xl '>
            <LeftHeroText />
            <LeftArrow />


        </div>
    )
}

export default LeftContent