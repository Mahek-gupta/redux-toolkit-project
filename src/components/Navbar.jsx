import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, Store } from 'lucide-react'; 
import { Button } from "@/components/ui/button";

const Navbar = () => {
  
  const { cart } = useSelector((state) => state.product);

  
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* 1. Logo Section */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="bg-primary p-1.5 rounded-lg">
                <Store className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                OmniStore
              </span>
            </Link>
          </div>

          {/* 2. Navigation Links & Cart */}
          <div className="flex items-center gap-4">
            <Link to="/" className="hidden sm:block">
              <Button variant="ghost" className="text-slate-600 font-medium">
                Home
              </Button>
            </Link>

            <Link to="/cart" className="relative group">
              <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-slate-50 transition-all">
                <ShoppingCart className="h-5 w-5 text-slate-700 group-hover:text-primary" />
                
                {/* Cart Badge - सिर्फ तभी दिखेगा जब आइटम हों */}
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white animate-in zoom-in">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* User Profile Placeholder (Professional Touch) */}
            <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 cursor-pointer hover:bg-slate-200">
              MG
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;