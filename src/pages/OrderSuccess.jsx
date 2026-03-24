import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react'; // नया और सही इंपोर्ट
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";

const OrderSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 bg-white">
      
      {/* Lottie Animation Container */}
      <div className="w-80 h-80">
        <DotLottieReact
          // यह URL एकदम सही काम कर रहा है
          src="https://lottie.host/4db68bbd-31f6-4cd8-84eb-189de081159a/IGmMCqhzpt.lottie"
          loop={false} 
          autoplay={true}
        />
      </div>

      <div className="space-y-3 -mt-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
          ऑर्डर सफल रहा! 🎉
        </h1>
        <p className="text-slate-500 text-lg max-w-sm mx-auto">
          आपका ऑर्डर नंबर <span className="font-bold text-slate-800">#5421</span> सफलतापूर्वक प्लेस हो गया है।
        </p>
      </div>
      
      {/* बटन सेक्शन */}
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <Link to="/">
          <Button className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-7 text-lg rounded-2xl shadow-xl transition-all active:scale-95">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;