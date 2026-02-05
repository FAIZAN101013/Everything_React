import React from 'react'

const RightCardContent = (props) => {
    return (
        <div className="relative z-10 h-full p-5 flex flex-col justify-between">
            <h2 className="text-2xl font-semibold bg-gray-300/50 rounded-full w-12 h-12 flex items-center justify-center">{props.index}</h2>

            <div>
                <p className="text-lx font-semibold mb-4">
                    {props.desc}
                </p>

                <div className="flex justify-between items-center">
                    <button className="bg-yellow-500 px-4 py-1 rounded-full text-sm">
                        Satisfied
                    </button>

                    <button className="bg-white text-black p-2 rounded-full">
                        <i className="ri-arrow-right-line"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent