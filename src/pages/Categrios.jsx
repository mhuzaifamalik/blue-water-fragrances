import React from 'react'
import InnerBanner from '../component/InnerBanner'
import { useNavigate } from "react-router-dom";
import { Row } from 'antd';
import Crafted from '../component/Crafted';


function Categrios() {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate("/Cart"); // Redirects to Home page
    };
    return (
        <div>
            <section className="main-categrios">

                <InnerBanner secttile="Explore our diverse range of categories, each crafted to elevate your everyday experiences with a touch of elegance and sophistication." title="Categories" />
              
                <Crafted title="Crafted for the Confident Man"
                    tagline="Bold, captivating, and made to last—our men’s collection is designed for those who command presence. Whether you're seeking fresh daytime notes or deep evening blends, each fragrance reflects strength, charisma, and individuality."
                    btn="Shop the Collection" />

            </section>
        </div>
    )
}

export default Categrios
