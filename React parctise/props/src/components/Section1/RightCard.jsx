import React from "react";
import RightCardContent from "./RightCardContent";
const cardData = [
    {
        image: "https://plus.unsplash.com/premium_photo-1661576736099-4d4e613bddca?w=500&auto=format&fit=crop&q=60",
        desc: "Identify high-value customers based on transaction history and account activity."
    },
    {
        image: "https://plus.unsplash.com/premium_photo-1661764601699-10c47be708aa?w=500&auto=format&fit=crop&q=60",
        desc: "Analyze customer spending behavior to offer personalized banking solutions."
    },
    {
        image: "https://plus.unsplash.com/premium_photo-1663134433288-f6f4ebe309e2?w=500&auto=format&fit=crop&q=60",
        desc: "Segment customers to improve loan offers, credit scoring, and risk assessment."
    }
]

const RightCard = (props) => {
    return (
        <div className="relative w-64 h-100 rounded-2xl overflow-hidden text-white ">


            <img
                src={props.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />


            <div className="absolute inset-0 bg-black/40"></div>

            {cardData[props.index - 1] && <RightCardContent index={props.index} desc={cardData[props.index - 1].desc} />}
        </div>
    );
};

export default RightCard;
