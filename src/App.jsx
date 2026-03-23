// // // import React from 'react'
// // // import { useDispatch } from 'react-redux'
// // // import { loginUser } from './features/auth/authSlice'

// // // const App = () => {
// // //   const dispatch = useDispatch()
// // //   return (
// // //     <div>
// // //       <button onClick={dispatch(loginUser())}></button>
// // //     </div>
// // //   )
// // // }

// // // export default App


// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// // import { useSelector } from 'react-redux';

// // // Layouts & Pages
// // import Sidebar from './components/layout/Sidebar';
// // import Login from './pages/Login';
// // import VendorDashboard from './pages/vendor/VendorDashboard';
// // import AdminDashboard from './pages/admin/AdminDashboard';

// // // --- Protected Route Helper ---
// // const ProtectedRoute = ({ children, allowedRoles }) => {
// //   const { isAuthenticated, role } = useSelector((state) => state.auth);

// //   if (!isAuthenticated) return <Navigate to="/login" />;
// //   if (!allowedRoles.includes(role)) return <Navigate to="/unauthorized" />;

// //   return (
// //     <div className="flex bg-gray-100 min-h-screen">
// //       <Sidebar />
// //       <div className="flex-1 p-6">{children}</div>
// //     </div>
// //   );
// // };

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>
// //         {/* Public Routes */}
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/unauthorized" element={<h1>Access Denied</h1>} />

// //         {/* Vendor Routes */}
// //         <Route 
// //           path="/vendor/*" 
// //           element={
// //             <ProtectedRoute allowedRoles={['vendor']}>
// //               <VendorDashboard />
// //             </ProtectedRoute>
// //           } 
// //         />

// //         {/* Admin Routes */}
// //         <Route 
// //           path="/admin/*" 
// //           element={
// //             <ProtectedRoute allowedRoles={['admin']}>
// //               <AdminDashboard />
// //             </ProtectedRoute>
// //           } 
// //         />

// //         {/* Default Redirect */}
// //         <Route path="/" element={<Navigate to="/login" />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// // import React, { useState } from 'react'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addItem, deleteItem } from './features/products/productSlice'

// // const App = () => {
// //   const data = useSelector(state => state.app.items)
// // const [name, setName]  = useState('')
// // const [price, setPrice] = useState('')

// // const totalPrice = data.reduce((sum, item)=> {return sum + Number(item.price)}, 0)

// //   // const newItem = {id: Date.now() , name: 'item3', price: 7000}
// //   const handleAddNew = (e) => {
// //     // const newP = { id: Date.now(), name: 'New Item', price: 1000 };
// //     e.preventDefault()
// //     const newP={
// //       name:name,
// //       price:price,
// //       id: Date.now()
// //     }
// //     if(name && price){
// //     dispatch(addItem(newP)); // Redux को बोला: "नया आइटम जोड़ो!"
// //     }
// //     setName('')
// //     setPrice('')
// //   };
// //   const dispatch = useDispatch()
// //   console.log(data)
// //   return (
// //     <div>
// //         <form onSubmit={handleAddNew}>
// //         <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
// //         <input type="text" value={price} onChange={(e)=>setPrice(e.target.value)} />
// //        <button onClick={handleAddNew}>addItem</button>
// //        </form>
// //       {data.map(item=>{
// //        return <div key={item.id}> 
     
// //        <li  >{item.name}- {item.price}
// //         <button onClick={()=>dispatch(deleteItem(item.id))}>delete</button>
// //         </li>
// //       <h2>total value: {totalPrice}</h2>
// //       <p>total value: {data.length}</p>
// //       </div>
// //       })}
      
// //     </div>
// //   )
// // }

// // export default App

// // import React, { useEffect, useState } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { fetchProducts, deleteItem, addToCart } from './features/products/productSlice';
// // import './App.css'
// // import { data } from 'react-router-dom';

// // const App = () => {
// //   const dispatch = useDispatch();
// //   const { items, loading, error, cart } = useSelector(state => state.app);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [selectedcategory, setSelectedcategory] = useState("All")

// //   useEffect(() => {
// //     dispatch(fetchProducts());
// //   }, [dispatch]);

// // // कैटेगरीज की लिस्ट (Fake Store API में ये 4 मुख्य कैटेगरीज हैं)
// // const categories =["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

// //    const filterProducts = items.filter(item=> item.title.toLowerCase().includes(searchTerm.toLowerCase()) && selectedcategory==="All" || item.category ===selectedcategory)

// //   if (loading) return (
// //       <div style={{ padding: '20px' }}>
// //         <h1 style={{ textAlign: 'center' }}>Loading Products...</h1>
// //         <div style={{ 
// //           display: 'grid', 
// //           gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
// //           gap: '20px' 
// //         }}>
// //           {/* हम 8 खाली डिब्बे (Skeletons) दिखा रहे हैं */}
// //           {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
// //             <div key={n} className="skeleton-card"></div>
// //           ))}
// //         </div>
// //       </div>
// //     );
// //   if (error) return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;

// //   return (
// //     <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
// //       <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
// //         OmniCommerce - Real API Store
// //       </h1>
// //   <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}  />
// //   {categories.map(data=>
// //     <button key={data}  onClick={()=>setSelectedcategory(data)}>{data}</button>
// //   )}
// //       {/* Grid Layout for Products */}
// //       <div style={{ 
// //         display: 'grid', 
// //         gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
// //         gap: '20px' 
// //       }}>
      
// //         {filterProducts.map(product => (
// //           <div key={product.id} style={{ 
// //             border: '1px solid #ddd', 
// //             borderRadius: '12px', 
// //             padding: '15px', 
// //             textAlign: 'center',
// //             backgroundColor: '#fff',
// //             boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
// //           }}>
// //             <img 
// //               src={product.image} 
// //               alt={product.title} 
// //               style={{ width: '100%', height: '150px', objectFit: 'contain', marginBottom: '10px' }} 
// //             />
// //             <h3 style={{ fontSize: '16px', height: '40px', overflow: 'hidden' }}>
// //               {product.title.slice(0, 30)}...
// //             </h3>
// //             <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2ecc71' }}>
// //               ₹{(product.price * 80).toFixed(0)} {/* डॉलर को रुपये में दिखाने के लिए */}
// //             </p>
// //             <button onClick={()=>dispatch(addToCart(product))}>Add to cart</button>
// //             {/* 2. Cart Section (Right Side) */}
// //       <div style={{ flex: 1, borderLeft: '2px solid #eee', paddingLeft: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
// //         <h2 style={{ color: '#2c3e50' }}>Your Cart ({cart.length})</h2>
// //         {cart.length === 0 ? <p>Cart खाली है। 🛍️</p> : (
// //           <div>
// //             {cart.map(item => (
// //               <div key={item.id} style={{ marginBottom: '10px', borderBottom: '1px solid #ddd', paddingBottom: '5px', display: 'flex', justifyContent: 'space-between' }}>
// //                 <span style={{ fontSize: '12px' }}>{item.title.slice(0, 15)}...</span>
// //                 <button onClick={() => dispatch(deleteItem(item.id))} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>❌</button>
// //               </div>
// //             ))}
// //             <h3 style={{ marginTop: '20px' }}>
// //               Total: ₹{(cart.reduce((total, item) => total + item.price, 0) * 80).toFixed(0)}
// //             </h3>
// //           </div>
// //         )}
// //       </div>
    
           
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;


// // import React, { useEffect, useState } from 'react';
// // import Swal from 'sweetalert2';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { 
// //   fetchProducts, 
// //   addToCart, 
 
// //   updateQuantity, 
// //   deleteItem
// // } from './features/products/productSlice';
// // import './App.css';

// // const App = () => {
// //   const dispatch = useDispatch();
// //   const { items, loading, error, cart } = useSelector(state => state.app);
  
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [selectedCategory, setSelectedCategory] = useState("All");
// //   const currencyFormatter = new Intl.NumberFormat('en-IN', {
// //   style: 'currency',
// //   currency: 'INR',
// //   maximumFractionDigits: 0, // दशमलव (paise) हटाने के लिए
// // });

// //   useEffect(() => {
// //     dispatch(fetchProducts());
// //   }, [dispatch]);

// //   const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

// //   // --- Filter Logic (Corrected with Brackets) ---
// //   const filteredProducts = items.filter(item => {
// //     const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
// //     const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
// //     return matchesSearch && matchesCategory;
// //   });
// //   const handleCheckout = () => {
// //     if (cart.length === 0) {
// //       Swal.fire({
// //         icon: 'error',
// //         title: 'Oops...',
// //         text: 'आपका कार्ट खाली है!',
// //       });
// //       return;
// //     }

// //     Swal.fire({
// //       title: 'क्या आप ऑर्डर प्लेस करना चाहते हैं?',
// //       text: "एक बार ऑर्डर होने के बाद इसे बदला नहीं जा सकता!",
// //       icon: 'question',
// //       showCancelButton: true,
// //       confirmButtonColor: '#2ecc71',
// //       cancelButtonColor: '#d33',
// //       confirmButtonText: 'हाँ, ऑर्डर कर दो!',
// //       cancelButtonText: 'अभी नहीं'
// //     }).then((result) => {
// //       if (result.isConfirmed) {
// //         // यहाँ आप अपनी कार्ट खाली करने का एक्शन भी चला सकती हैं
// //         Swal.fire(
// //           'सफलता!',
// //           'आपका ऑर्डर सफलतापूर्वक प्लेस हो गया है। 🚚',
// //           'success'
// //         );
// //       }
// //     });
// //   };

// //   return (
// //     // ... आपके बाकी कोड के नीचे, कार्ट टोटल के बाद:
// //     <button 
// //       onClick={handleCheckout}
// //       style={{
// //         width: '100%',
// //         padding: '12px',
// //         backgroundColor: '#3498db',
// //         color: 'white',
// //         border: 'none',
// //         borderRadius: '8px',
// //         fontSize: '16px',
// //         fontWeight: 'bold',
// //         cursor: 'pointer',
// //         marginTop: '15px'
// //       }}
// //     >
// //       Checkout (ऑर्डर करें) 💳
// //     </button>
  

// //   // --- Total Price Calculation ---
// //   const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

// //   if (loading) return (
// //     <div style={{ padding: '20px', textAlign: 'center' }}>
// //       <h1>Loading OmniCommerce Store...</h1>
// //       <div className="skeleton-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
// //         {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <div key={n} className="skeleton-card" style={{height:'300px', background:'#eee'}}></div>)}
// //       </div>
// //     </div>
// //   );

// //   if (error) return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;

// //   return (
// //     <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
// //       <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>OmniCommerce Store</h1>

// //       {/* --- Search & Category Section --- */}
// //       <div style={{ textAlign: 'center', marginBottom: '30px' }}>
// //         <input 
// //           type="text" 
// //           placeholder="Search items..."
// //           value={searchTerm} 
// //           onChange={(e) => setSearchTerm(e.target.value)}
// //           style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '10px' }}
// //         />
// //         <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
// //           {categories.map(cat => (
// //             <button 
// //               key={cat} 
// //               onClick={() => setSelectedCategory(cat)}
// //               style={{
// //                 padding: '8px 15px',
// //                 backgroundColor: selectedCategory === cat ? '#333' : '#eee',
// //                 color: selectedCategory === cat ? '#fff' : '#333',
// //                 border: 'none', borderRadius: '20px', cursor: 'pointer'
// //               }}
// //             >
// //               {cat.toUpperCase()}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
// //         {/* --- Product List (Left Side) --- */}
// //         <div style={{ flex: 3, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
// //           {filteredProducts.map(product => (
// //             <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '15px', textAlign: 'center', backgroundColor: '#fff' }}>
// //               <img src={product.image} alt={product.title} style={{ width: '100%', height: '120px', objectFit: 'contain' }} />
// //               <h3 style={{ fontSize: '14px', margin: '10px 0' }}>{product.title.slice(0, 30)}...</h3>
// //               <p style={{ fontWeight: 'bold' }}>₹{(product.price * 80).toFixed(0)}</p>
// //               <button 
// //                 onClick={() => dispatch(addToCart(product))}
// //                 style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
// //               >
// //                 Add to Cart 🛒
// //               </button>
// //             </div>
// //           ))}
// //         </div>

// //         {/* --- Shopping Cart (Right Side) --- */}
// //         <div style={{ flex: 1, minWidth: '300px', background: '#f9f9f9', padding: '20px', borderRadius: '15px', alignSelf: 'flex-start' }}>
// //           <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>Your Cart ({cart.length})</h2>
// //           {cart.length === 0 ? <p>Cart खाली है। 🛍️</p> : (
// //             <div>
// //               {cart.map(item => (
// //                 <div key={item.id} style={{ marginBottom: '15px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
// //                   <p style={{ margin: '0 0 5px 0', fontSize: '14px', fontWeight: 'bold' }}>{item.title.slice(0, 20)}...</p>
// //                   <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
// //                       <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'dec' }))} style={{padding:'2px 8px'}}>-</button>
// //                       <span>{item.quantity}</span>
// //                       <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'inc' }))} style={{padding:'2px 8px'}}>+</button>
// //                     </div>
// //                     <span>₹{(item.price * item.quantity * 80).toFixed(0)}</span>
// //                     <button onClick={() => dispatch(deleteItem(item.id))} style={{ color: 'red', border:'none', background:'none', cursor:'pointer' }}>🗑️</button>
// //                   </div>
// //                 </div>
// //               ))}
// //               <div style={{ marginTop: '20px', textAlign: 'right', borderTop: '2px solid #333', paddingTop: '10px' }}>
// //                 <h3>Total Pay: {currencyFormatter.format(totalPrice * 80)}</h3>
// //               </div>
// //             </div>
// //           )}
// //         </div>




// //       </div>
// //     </div>
// //   );
// // };

// // export default App;

// import React, { useEffect, useState } from 'react';
// import Swal from 'sweetalert2';
// import { useDispatch, useSelector } from 'react-redux';
// import { 
//   fetchProducts, 
//   addToCart, 
//   updateQuantity, 
//   deleteItem
// } from './features/products/productSlice';
// import './App.css';

// const App = () => {
//   const dispatch = useDispatch();
//   const { items, loading, error, cart } = useSelector(state => state.app);
  
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   // Currency Formatter
//   const currencyFormatter = new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     maximumFractionDigits: 0,
//   });

//   useEffect(() => {
//     dispatch(fetchProducts());
//   }, [dispatch]);

//   const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

//   // Filter Logic
//   const filteredProducts = items.filter(item => {
//     const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   // --- Total Price Calculation (Return से पहले रखें) ---
//   const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

//   const handleCheckout = () => {
//     if (cart.length === 0) {
//       Swal.fire({ icon: 'error', title: 'Oops...', text: 'आपका कार्ट खाली है!' });
//       return;
//     }

//     Swal.fire({
//       title: 'क्या आप ऑर्डर प्लेस करना चाहते हैं?',
//       text: "एक बार ऑर्डर होने के बाद इसे बदला नहीं जा सकता!",
//       icon: 'question',
//       showCancelButton: true,
//       confirmButtonColor: '#2ecc71',
//       confirmButtonText: 'हाँ, ऑर्डर कर दो!',
//       cancelButtonText: 'अभी नहीं'
//     }).then((result) => {
//       if (result.isConfirmed) {
//         Swal.fire('सफलता!', 'आपका ऑर्डर सफलतापूर्वक प्लेस हो गया है। 🚚', 'success');
//       }
//     });
//   };

  // // Loading and Error States
  // if (loading) return (
  //   <div style={{ padding: '20px', textAlign: 'center' }}>
  //     <h1>Loading OmniCommerce Store...</h1>
  //     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
  //       {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <div key={n} className="skeleton-card" style={{height:'300px', background:'#eee'}}></div>)}
  //     </div>
  //   </div>
  // );

  // if (error) return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;

//   // Final UI Return
//   return (
//     <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
//       <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>OmniCommerce Store</h1>

//       {/* Search & Category Section */}
//       <div style={{ textAlign: 'center', marginBottom: '30px' }}>
//         <input 
//           type="text" 
//           placeholder="Search items..."
//           value={searchTerm} 
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '10px' }}
//         />
//         <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
//           {categories.map(cat => (
//             <button 
//               key={cat} 
//               onClick={() => setSelectedCategory(cat)}
//               style={{
//                 padding: '8px 15px',
//                 backgroundColor: selectedCategory === cat ? '#333' : '#eee',
//                 color: selectedCategory === cat ? '#fff' : '#333',
//                 border: 'none', borderRadius: '20px', cursor: 'pointer'
//               }}
//             >
//               {cat.toUpperCase()}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
//         {/* Product List */}
//         <div style={{ flex: 3, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
//           {filteredProducts.map(product => (
//             <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '15px', textAlign: 'center', backgroundColor: '#fff' }}>
//               <img src={product.image} alt={product.title} style={{ width: '100%', height: '120px', objectFit: 'contain' }} />
//               <h3 style={{ fontSize: '14px', margin: '10px 0' }}>{product.title.slice(0, 30)}...</h3>
//               <p style={{ fontWeight: 'bold' }}>₹{(product.price * 80).toFixed(0)}</p>
//               <button 
//                 onClick={() => dispatch(addToCart(product))}
//                 style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
//               >
//                 Add to Cart 🛒
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* Shopping Cart Section */}
//         <div style={{ flex: 1, minWidth: '300px', background: '#f9f9f9', padding: '20px', borderRadius: '15px', alignSelf: 'flex-start' }}>
//           <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>Your Cart ({cart.length})</h2>
//           {cart.length === 0 ? <p>Cart खाली है। 🛍️</p> : (
//             <div>
//               {cart.map(item => (
//                 <div key={item.id} style={{ marginBottom: '15px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
//                   <p style={{ margin: '0 0 5px 0', fontSize: '14px', fontWeight: 'bold' }}>{item.title.slice(0, 20)}...</p>
//                   <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                       <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'dec' }))}>-</button>
//                       <span>{item.quantity}</span>
//                       <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'inc' }))}>+</button>
//                     </div>
//                     <span>₹{(item.price * item.quantity * 80).toFixed(0)}</span>
//                     <button onClick={() => dispatch(deleteItem(item.id))} style={{ color: 'red', border:'none', background:'none', cursor:'pointer' }}>🗑️</button>
//                   </div>
//                 </div>
//               ))}
//               <div style={{ marginTop: '20px', textAlign: 'right', borderTop: '2px solid #333', paddingTop: '10px' }}>
//                 <h3>Total Pay: {currencyFormatter.format(totalPrice * 80)}</h3>
//                 {/* Checkout बटन यहाँ होना चाहिए */}
//                 <button 
//                   onClick={handleCheckout}
//                   style={{ width: '100%', padding: '12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' }}
//                 >
//                   Checkout (ऑर्डर करें) 💳
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;


import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import ProductDetails from './pages/ProductDetails';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      {/* Navbar हमेशा टॉप पर रहेगा, चाहे कोई भी पेज खुले */}
      <Navbar />

      {/* Routes तय करेंगे कि स्क्रीन पर क्या बदलना है */}
      <main style={{ padding: '20px' }}>
        <Routes>
          {/* होम पेज: यहाँ प्रोडक्ट लिस्ट, सर्च और फिल्टर दिखेगा */}
          <Route path="/" element={<Home />} />

          {/* कार्ट पेज: जहाँ यूजर अपना पूरा बिल देख सके */}
          <Route path="/cart" element={<CartPage />} />

          {/* डायनामिक रूट: :id हर प्रोडक्ट के लिए अलग होगा */}
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* 404 Page (Optional): अगर कोई गलत URL डाले */}
          <Route path="*" element={<h2 style={{textAlign:'center'}}>404 - पेज नहीं मिला! 🔍</h2>} />
        </Routes>
      </main>
    </div>
  );
};

export default App;