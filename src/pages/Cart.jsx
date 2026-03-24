


import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"; // नेविगेशन के लिए
import { updateQuantity, removeFromCart, clearCart } from "@/features/products/productSlice"; 
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { formatPrice } from "@/utils/formatPrice";

const Cart = () => {
  const { cart } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Calculation
  const subtotal = cart.reduce((acc, item) => acc + item.price * 80 * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 40; 
  const total = subtotal + shipping;

  // ऑर्डर पूरा होने पर कार्ट खाली करना और सक्सेस पेज पर भेजना
  const handleCheckout = () => {
    dispatch(clearCart()); 
    navigate("/order-success");
  };

  if (!cart || cart.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <div className="bg-slate-100 p-6 rounded-full">
        <ShoppingBag className="h-16 w-16 text-slate-400" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800">आपका कार्ट खाली है!</h2>
      <p className="text-slate-500">लगता है आपने अभी तक कुछ पसंद नहीं किया।</p>
      <Link to="/">
        <Button className="bg-primary hover:bg-primary/90 px-8">अभी शॉपिंग करें</Button>
      </Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-extrabold mb-8">Shopping Cart ({cart.length})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-4 p-4 bg-white border border-slate-100 shadow-sm rounded-2xl items-center transition-all hover:shadow-md">
              <img src={item.image} alt={item.title} className="h-24 w-24 object-contain p-2" />
              
              <div className="flex-1 space-y-1 text-center sm:text-left">
                <h3 className="font-bold text-slate-800 line-clamp-1">{item.title}</h3>
                <p className="text-slate-500 text-sm capitalize">{item.category}</p>
                <p className="text-lg font-bold text-primary">{formatPrice(item.price)}</p>
              </div>

              <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-lg">
                <button 
                  onClick={() => dispatch(updateQuantity({id: item.id, type: "dec"}))}
                  className="p-2 hover:bg-white rounded-md transition-colors shadow-sm"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-bold w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => dispatch(updateQuantity({id: item.id, type: "inc"}))}
                  className="p-2 hover:bg-white rounded-md transition-colors shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button 
                variant="ghost" 
                size="icon" 
                className="text-red-400 hover:text-red-600 hover:bg-red-50"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit space-y-4 sticky top-24">
          <h2 className="text-xl font-bold border-b pb-4 text-slate-800">Order Summary</h2>
          <div className="space-y-3 text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">{formatPrice(subtotal / 80)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-green-600 font-bold" : "font-medium text-slate-900"}>
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </span>
            </div>
          </div>
          <div className="flex justify-between py-4 text-2xl font-black border-t mt-4">
            <span>Total:</span>
            <span className="text-primary">{formatPrice(total / 80)}</span>
          </div>
          <Button 
            onClick={handleCheckout}
            className="w-full h-14 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all active:scale-95"
          >
            Checkout Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;