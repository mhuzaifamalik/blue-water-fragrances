import React from "react";
import { Row, Col } from "antd";
import Img from "../images/products/product1.png";

import { FaStar } from "react-icons/fa";

function ProductDescription() {
    return (
        <div className="bg-black min-h-screen">

            <section className="main-product-page pt-40 pb-40">
                <div className="container mx-auto p-10">
                    <Row gutter={[16, 16]} justify="center" align="middle">
                        {/* Product Image */}
                        <Col span={12} style={{ textAlign: "center" }}>
                            <div className="main-product-slide p-[50px] bg-gray-900 mx-auto flex justify-center rounded-2xl shadow-lg">
                                <img className="mx-auto block" src={Img} alt="Product" />
                            </div>
                        </Col>

                        {/* Product Description */}
                        <Col span={12}>
                            <div className="main-product-desciption text-white px-6">
                                <div className="product-dce-title">
                                    <h1 className="text-3xl font-bold mb-4 font-syne text-white 
             group-hover:bg-[linear-gradient(90deg,_rgba(67,170,214,1)_60%,_rgba(1,14,1,12)_100%)] 
             group-hover:bg-clip-text group-hover:text-transparent transition"
                                        data-aos="fade-up"
                                        data-aos-delay="200"
                                        data-aos-duration="1000" >Dry Oil</h1>
                                    <p className="text-gray-300 mb-6">
                                        2oz Dry Oil Body Spray Perfume Oil Fragrance Oil Cologne
                                        Oils 2oz 60ml
                                    </p>
                                </div>

                                <p>This Offer Is For 1 Item Only!</p>
                                <p>Leave Your Fragrance Choice At Checkout</p>
                                <p>Under "NOTE TO BLUE WATER FRAGRANCES"</p>
                                <p>
                                    Fragrance shopping at BLUE WATER FRAGRANCES is special &
                                    unique in the following ways!!
                                </p>

                                <div className="grid md:grid-cols-2 gap-8 text-sm md:text-base font-outfit">
                                    {/* Left Column */}
                                    <ul className="space-y-3 list-disc list-inside">
                                        <li>We offer Over 1800 Fragrance Items</li>
                                        <li>Over 300 FRAGRANCES</li>
                                        <li>Over 200 DESIGNER INSPIRED SCENTS</li>
                                        <li>17 Different Fragrance Categories</li>
                                        <li>FAST & FREE USA SHIPPING</li>
                                    </ul>

                                    {/* Right Column */}
                                    <ul className="space-y-3 list-disc list-inside">
                                        <li>17 Years in Business</li>
                                        <li>10 Years on ETSY.COM</li>
                                        <li>OVER 16000 ETSY SALES</li>
                                        <li>5 STAR RATED – HIGH CUSTOMER SATISFACTION</li>
                                    </ul>
                                </div>

                                {/* Pricing + Reviews */}
                                <div className="pricing-section pt-5 pb-5">
                                    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
                                        {/* Price */}
                                        <div className="text-4xl font-bold text-blue-400 font-syne">
                                            $28.99
                                        </div>

                                        {/* Reviews */}
                                        <div className="flex flex-col">
                                            {/* Stars + label */}
                                            <div className="flex items-center gap-3">
                                                <div className="flex text-yellow-400 text-2xl">
                                                    <FaStar />
                                                    <FaStar />
                                                    <FaStar />
                                                    <FaStar />
                                                    <FaStar />
                                                </div>
                                                <span className="text-lg font-medium">
                                                    5 Star Reviews
                                                </span>
                                            </div>

                                            {/* Avatars + label */}
                                            <div className="flex items-center gap-3 mt-3">
                                                <div className="flex -space-x-2">
                                                    <img
                                                        src="https://i.pravatar.cc/40?img=1"
                                                        alt="User 1"
                                                        className="w-10 h-10 rounded-full border-2 border-black"
                                                    />
                                                    <img
                                                        src="https://i.pravatar.cc/40?img=2"
                                                        alt="User 2"
                                                        className="w-10 h-10 rounded-full border-2 border-black"
                                                    />
                                                    <img
                                                        src="https://i.pravatar.cc/40?img=3"
                                                        alt="User 3"
                                                        className="w-10 h-10 rounded-full border-2 border-black"
                                                    />
                                                    <img
                                                        src="https://i.pravatar.cc/40?img=4"
                                                        alt="User 4"
                                                        className="w-10 h-10 rounded-full border-2 border-black"
                                                    />
                                                </div>
                                                <span className="text-lg font-medium">
                                                    +10 Customer Reviews
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Add to Cart Button */}
                                <button className="add-to-cart-btn bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
                                    Add to Cart
                                </button>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
        </div>
    );
}

export default ProductDescription;
