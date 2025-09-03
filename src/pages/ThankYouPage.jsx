import React from "react";
import { useNavigate } from "react-router-dom";
import InnerBanner from "../component/InnerBanner";

export default function ThankYouPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/"); // Redirects to Home page
  };

  return (
    <>
      <InnerBanner
        title="Thank You!"
        secttile="Your order has been successfully placed. We’ve sent a confirmation to your email."
        className="p-0!important"
      />

      <div className="flex justify-center ">
        <button
          onClick={handleGoHome}
          className="font-syne text-[18px] rounded-full w-60 mb-10 flex items-center justify-center gap-2 text-white bg-[linear-gradient(90deg,_rgba(67,170,214,1)_0%,_rgba(0,0,0,1)_100%)] h-[50px] transition-all duration-300 hover:shadow-lg hover:scale-105"
        >
          Go to Home
        </button>
      </div>
    </>
  );
}
