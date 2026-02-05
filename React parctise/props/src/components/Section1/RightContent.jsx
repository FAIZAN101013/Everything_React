import React from 'react'
import RightCard from './RightCard'

const RightContent = () => {


    const cardData = [
        {
            image: "https://plus.unsplash.com/premium_photo-1661576736099-4d4e613bddca?w=500&auto=format&fit=crop&q=60",

        },
        {
            image: "https://plus.unsplash.com/premium_photo-1661764601699-10c47be708aa?w=500&auto=format&fit=crop&q=60",

        },
        {
            image: "https://plus.unsplash.com/premium_photo-1663134433288-f6f4ebe309e2?w=500&auto=format&fit=crop&q=60",

        }
    ]
    return (
        <div className='h-full w-4/5 bg-blue-400 rounded-2xl px-8 py-16 flex gap-2' >
            {cardData.map((card, index) => (
                <RightCard key={index} image={card.image} index={index + 1} />
            ))}
        </div>
    )
}

export default RightContent