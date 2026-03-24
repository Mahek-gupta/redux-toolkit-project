/**
 * यह फंक्शन डॉलर को रुपये में बदलता है और 
 * उसे भारतीय करेंसी फॉर्मेट (₹1,25,000) में सजाता है।
 */
export const formatPrice = (priceInDollar) => {
  if (!priceInDollar) return "₹0";

  const priceInINR = priceInDollar * 80;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, // पैसों को राउंड ऑफ करने के लिए (.00 हटा देगा)
  }).format(priceInINR);
};