// src/components/Product.jsx  (or wherever your file lives)
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import img1 from "../images/product-categor/1.png";
import img2 from "../images/product-categor/2.png";
import img3 from "../images/product-categor/3.png";
import img4 from "../images/product-categor/4.png";
import img5 from "../images/product-categor/5.png";
import img6 from "../images/product-categor/6.png";
import img7 from "../images/product-categor/7.png";

const products = [
  { name: "Samples", img: img1, link: "/Categrios" },
  { name: "Shampoo/Body Wash", img: img2, link: "/Categrios" },
  { name: "Hand/Body Lotion", img: img3, link: "/Categrios" },
  { name: "EDP Perfume Spray", img: img4, link: "//Categrios" },
  { name: "Fragrance Oils", img: img5, link: "/Categrios" },
  { name: "Dry Oil Perfume Spray", img: img6, link: "/Categrios" },
  { name: "Perfume Roll-On", img: img7, link: "/Categrios" },
];

function Product() {
  useEffect(() => {
    AOS.init({
      duration: 700,        // animation duration (ms)
      easing: "ease-out-cubic",
      once: true,           // animate only once while scrolling down
      mirror: false,        // animate out while scrolling past element
    });
    // optional: refresh AOS if content may change later
    // AOS.refresh();
  }, []);

  return (
    <div className="bg-black py-8">

        <h2 className="font-syne text-4xl text-center font-bold bg-[linear-gradient(90deg,_rgba(67,170,214,1)_60%,_rgba(0,0,0,1)_100%)] bg-clip-text text-transparent m-auto w-full max-w-[500px] leading-tight mb-10">
                 Our Exclusive Collection of Body Care Products
                </h2>
             
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 justify-items-center">
        {products.map((product, index) => (
          <li
            key={index}
            className="flex flex-col items-center"
            data-aos="fade-up"                      // animation type
            data-aos-delay={index * 80}             // stagger by index (ms)
            data-aos-offset="120"                   // trigger offset
          >
            <a href={product.link} className="flex flex-col items-center group">
              <img
                src={product.img}
                alt={product.name}
                className="w-32 h-32 object-cover rounded-lg shadow-lg group-hover:scale-105 transition-transform"
              />
              <p className="mt-2 font-syne font-medium text-center text-white group-hover:bg-[linear-gradient(90deg,_rgba(67,170,214,1)_60%,_rgba(1,14,1,12)_100%)] group-hover:bg-clip-text group-hover:text-transparent transition">
                {product.name}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Product;
