


  'use client';

  import { useEffect, useState, useContext } from 'react';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
import { CartContext } from '@/context/CartContext';

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);

  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState('');

  const selectedVariant = product.variants.find(v => v.color === selectedColor);
  const availableSizesForColor = selectedVariant ? selectedVariant.sizes : [];

  useEffect(() => setSelectedSize(''), [selectedColor]);

  // Track recently viewed products
  useEffect(() => {
    if (product) {
      let recent = [];
      try {
        recent = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      } catch {}

      recent = recent.filter(item => item.id !== product.id);
      recent.push({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
      });
      localStorage.setItem('recentlyViewed', JSON.stringify(recent.slice(-3)));
    }
  }, [product]);

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert('Please select color and size');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
    alert('Added to cart!');
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}
