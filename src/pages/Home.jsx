

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
// import { fetchProducts, addToCart } from "@/features/products/productSlice";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { addToCart, fetchProducts } from "@/features/products/productSlice";
import { toast } from "sonner";

const Home = () => {
 
  const { items, loading } = useSelector((state) => state.product); 
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // --- Skeleton Loading UI ---
  const SkeletonLoader = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <Card key={n} className="border-none shadow-md overflow-hidden">
          <CardHeader className="p-4 flex justify-center items-center">
            <Skeleton className="h-40 w-full rounded-xl bg-slate-200" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-3/4 bg-slate-200" />
            <Skeleton className="h-6 w-1/4 bg-slate-200" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-10 w-full bg-slate-200" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
  const handleAddToCart = (product) => {
  dispatch(addToCart(product));
  
  // सुंदर पॉप-अप मैसेज
  toast.success(`${product.title.slice(0, 20)}...`, {
    description: "सफलतापूर्वक कार्ट में जोड़ दिया गया है ✅",
  });
};

  if (loading) return <SkeletonLoader />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {items.map((product) => (
        <Card key={product.id} className="hover:shadow-2xl transition-all duration-300 border-none shadow-md group">
          {/* इमेज पर क्लिक करने से Product Details पेज खुलेगा */}
          <Link to={`/product/${product.id}`}>
            <CardHeader className="flex items-center justify-center p-4 bg-white">
              <img 
                src={product.image} 
                alt={product.title} 
                className="h-40 object-contain group-hover:scale-110 transition-transform duration-300" 
              />
            </CardHeader>
          </Link>

          <CardContent>
            <Link to={`/product/${product.id}`}>
              <CardTitle className="text-sm line-clamp-1 hover:text-blue-600 cursor-pointer">
                {product.title}
              </CardTitle>
            </Link>
            <p className="text-lg font-bold mt-2 text-slate-900">
              ₹{(product.price * 80).toFixed(0)}
            </p>
          </CardContent>

          <CardFooter>
            <Button 
              onClick={()=>handleAddToCart(product)} 
              className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold rounded-lg shadow-sm"
            >
              Add to Cart
            </Button>
     

          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default Home;