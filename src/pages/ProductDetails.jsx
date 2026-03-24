import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "@/features/products/productSlice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, Star, ShoppingCart, Zap } from "lucide-react";
import { formatPrice } from "@/utils/formatPrice";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) return <div className="text-center p-10 font-bold">Product not found!</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        className="mb-6 hover:bg-slate-100 transition-colors"
        onClick={() => navigate(-1)}
      >
        <ChevronLeft className="mr-2 h-4 w-4" /> Back to Products
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* 1. Product Image Section */}
        <Card className="border-none shadow-none bg-white p-8 rounded-3xl overflow-hidden">
          <CardContent className="flex items-center justify-center p-0">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-h-[500px] w-full object-contain hover:scale-105 transition-transform duration-500" 
            />
          </CardContent>
        </Card>

        {/* 2. Product Info Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none px-3 py-1">
              {product.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-green-50 px-2 py-1 rounded-md">
                <Star className="h-4 w-4 text-green-600 fill-current" />
                <span className="ml-1 text-green-700 font-bold">{product.rating?.rate}</span>
              </div>
              <span className="text-slate-500 text-sm">
                {product.rating?.count} Verified Ratings
              </span>
            </div>
          </div>

          <div className="border-y border-slate-100 py-6">
            <p className="text-4xl font-bold text-slate-900">
              {/* ₹{(product.price * 80).toLocaleString()} */}
        {formatPrice(product.price)}


            </p>
            <p className="text-sm text-green-600 font-medium mt-1">Inclusive of all taxes</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Description</h3>
            <p className="text-slate-600 leading-relaxed text-base">
              {product.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              onClick={() => dispatch(addToCart(product))}
              className="flex-1 h-14 text-lg bg-[#FFD814] hover:bg-[#F7CA00] text-black border-none font-bold rounded-xl"
            >
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button 
              className="flex-1 h-14 text-lg bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl"
            >
              <Zap className="mr-2 h-5 w-5" /> Buy Now
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="p-2 bg-slate-100 rounded-full">🚚</span>
              Fast Delivery
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="p-2 bg-slate-100 rounded-full">🔄</span>
              7 Day Replacement
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;