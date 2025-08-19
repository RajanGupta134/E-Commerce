'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const RecentlyViewed = () => {
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewed');
    if (stored) {
      const products = JSON.parse(stored);
      setRecentProducts(products.slice(-3));
    }
  }, []);

  if (!recentProducts.length) return null;

  return (
    <div className="mt-12 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recentProducts.map(product => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <a className="block border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={300}
                height={200}
                className="object-cover w-full h-32"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
                <p className="text-blue-600 font-bold mt-1">${product.price.toFixed(2)}</p>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;

