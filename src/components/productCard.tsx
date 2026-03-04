'use client';

import { useState } from 'react';

export default function ProductCard({ product }: { product: any }) {
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const phoneNumber = "92318889900"; // Your formatted number

  const handleWhatsAppOrder = () => {
    const message = `*New Order Alert!*%0A%0A` +
                    `*Product:* ${product.name}%0A` +
                    `*Price:* $${product.price}%0A` +
                    `*Payment:* ${paymentMethod}%0A%0A` +
                    `Please let me know the delivery process!`;
    
    // Opens WhatsApp in a new tab
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition duration-500"
        />
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg">{product.name}</h3>
        <p className="text-blue-600 font-bold text-xl">${product.price}</p>

        {/* --- Payment Selection --- */}
        <div className="mt-4 space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase">Select Payment</p>
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => setPaymentMethod('Cash on Delivery')}
              className={`text-xs py-2 rounded-md border ${paymentMethod === 'Cash on Delivery' ? 'bg-black text-white border-black' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
            >
              🚚 COD
            </button>
            <button 
              onClick={() => setPaymentMethod('Online Payment')}
              className={`text-xs py-2 rounded-md border ${paymentMethod === 'Online Payment' ? 'bg-black text-white border-black' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
            >
              💳 Online
            </button>
          </div>
        </div>

        {/* --- WhatsApp Button --- */}
        <button 
          onClick={handleWhatsAppOrder}
          className="mt-4 w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition flex items-center justify-center gap-2"
        >
          <span>Buy via WhatsApp</span>
        </button>
      </div>
    </div>
  );
}