import React from "react";
import { Heart } from "lucide-react";

const ProductCard = (props) => {
    return (
        <div className="parent">
            <div className="card">

                <div className="top">
                    <span className="trendtag">{props.tag}</span>
                    <Heart className="heart-icon" />

                    <img
                        src={props.image}
                        alt="Nike Shoe"
                        className="productimg"
                    />
                </div>

                <div className="centre">
                    <h1 className="productName">{props.name}</h1>
                    <p className="productDesc">
                        {props.description}
                    </p>
                </div>

                <div className="bottom">
                    <span className="price">{props.price}</span>
                    <button className="addToCartBtn">Add to Cart</button>
                </div>

            </div>
        </div>
    );
};

export default ProductCard;
