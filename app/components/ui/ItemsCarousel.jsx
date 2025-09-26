// components/FestivalCarousel.jsx
'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, Zap } from 'lucide-react';

const FestivalCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [slideDirection, setSlideDirection] = useState('right'); // 'left' or 'right'

  const bestSellers = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 79.99,
      originalPrice: 129.99,
      rating: 4.8,
      reviews: 1247,
      image: "🎧",
      category: "Electronics",
      discount: 40,
      isNew: false,
      badge: "BEST SELLER",
      badgeColor: "from-red-500 to-pink-500",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      name: "Smart Fitness Watch Series 5",
      price: 149.99,
      originalPrice: 199.99,
      rating: 4.6,
      reviews: 892,
      image: "⌚",
      category: "Wearables",
      discount: 25,
      isNew: true,
      badge: "NEW ARRIVAL",
      badgeColor: "from-green-500 to-emerald-500",
      color: "from-green-500 to-teal-500"
    },
    {
      id: 3,
      name: "Professional Camera DSLR",
      price: 899.99,
      originalPrice: 1199.99,
      rating: 4.9,
      reviews: 567,
      image: "📷",
      category: "Photography",
      discount: 30,
      isNew: false,
      badge: "TRENDING",
      badgeColor: "from-purple-500 to-pink-500",
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: 4,
      name: "Gaming Laptop Pro",
      price: 1299.99,
      originalPrice: 1599.99,
      rating: 4.7,
      reviews: 1342,
      image: "💻",
      category: "Computers",
      discount: 20,
      isNew: false,
      badge: "HOT DEAL",
      badgeColor: "from-orange-500 to-red-500",
      color: "from-gray-700 to-gray-900"
    },
    {
      id: 5,
      name: "Wireless Earbuds Pro",
      price: 59.99,
      originalPrice: 89.99,
      rating: 4.5,
      reviews: 2156,
      image: "🔊",
      category: "Audio",
      discount: 35,
      isNew: true,
      badge: "POPULAR",
      badgeColor: "from-yellow-500 to-orange-500",
      color: "from-yellow-500 to-red-500"
    },
    {
      id: 6,
      name: "Smart Home Speaker",
      price: 49.99,
      originalPrice: 79.99,
      rating: 4.4,
      reviews: 1789,
      image: "🔊",
      category: "Smart Home",
      discount: 40,
      isNew: false,
      badge: "SMART DEAL",
      badgeColor: "from-indigo-500 to-purple-500",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const itemsPerView = 4;

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(timer);
  }, [currentIndex, isAutoPlaying]);

  const nextSlide = () => {
    setSlideDirection('right');
    setCurrentIndex((prev) => 
      prev >= bestSellers.length - itemsPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setSlideDirection('left');
    setCurrentIndex((prev) => 
      prev <= 0 ? bestSellers.length - itemsPerView : prev - 1
    );
  };

  const goToSlide = (index) => {
    setSlideDirection(index > currentIndex ? 'right' : 'left');
    setCurrentIndex(index * itemsPerView);
  };

  const visibleItems = bestSellers.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <div className="relative bg-gradient-to-br from-orange-50 to-red-50 py-12 rounded-3xl mx-4 my-8 shadow-2xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full mb-4">
          <Zap className="h-5 w-5 animate-pulse" />
          <span className="font-bold text-sm uppercase tracking-wide">Festival Special</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Best Sellers</h2>
        <p className="text-gray-600 text-lg">Most loved products this season</p>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/90 text-gray-900 p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-200"
          aria-label="Previous products"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/90 text-gray-900 p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-200"
          aria-label="Next products"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Pause/Play Button */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="absolute top-4 right-4 z-30 bg-white/90 backdrop-blur-sm text-gray-900 p-2 rounded-full shadow-lg hover:bg-white transition-all"
          aria-label={isAutoPlaying ? "Pause carousel" : "Play carousel"}
        >
          {isAutoPlaying ? "⏸️" : "▶️"}
        </button>

        {/* Products Grid with Slide Animation */}
        <div className="relative overflow-hidden">
          <div 
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-transform duration-500 ease-in-out ${
              slideDirection === 'right' ? 'translate-x-0' : 'translate-x-0'
            }`}
            key={currentIndex} // Force re-render for animation
          >
            {visibleItems.map((product, index) => (
              <div 
                key={product.id}
                className={`
                  group transform transition-all duration-500
                  ${slideDirection === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden h-full">
                  {/* Product Image */}
                  <div className="relative p-6">
                    <div className="flex justify-center mb-4">
                      <div className={`relative w-32 h-32 rounded-full bg-gradient-to-r ${product.color} flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300`}>
                        <span className="text-4xl">{product.image}</span>
                        
                        {/* Badge */}
                        <div className={`absolute -top-2 -right-2 bg-gradient-to-r ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform rotate-12`}>
                          {product.badge}
                        </div>

                        {/* Discount Badge */}
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          {product.discount}% OFF
                        </div>
                      </div>
                    </div>

                    {/* New Arrival Badge */}
                    {product.isNew && (
                      <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        NEW
                      </div>
                    )}

                    {/* Wishlist Button */}
                    <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-all duration-300 group-hover:scale-110">
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 pt-0">
                    <div className="text-center mb-3">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-100 px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="font-semibold text-lg text-gray-900 text-center mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= Math.floor(product.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        ({product.rating})
                      </span>
                      <span className="text-sm text-gray-500">
                        ({product.reviews.toLocaleString()})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="text-center mb-4">
                      <span className="text-2xl font-bold text-gray-900">
                        ${product.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        ${product.originalPrice}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 group-hover:shadow-xl">
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(bestSellers.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === Math.floor(currentIndex / itemsPerView)
                  ? 'bg-blue-600 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slide-in-left {
          from {
            transform: translateX(-100px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// Alternative Festival Theme Carousel
export const FestivalThemeCarousel = () => {
  const [currentFestivalIndex, setCurrentFestivalIndex] = useState(0);
  
  const festivalProducts = [
    {
      id: 1,
      name: "Diwali Special Gold Lamp",
      price: 29.99,
      image: "🪔",
      theme: "from-yellow-400 to-orange-500",
      category: "Festival Decor"
    },
    {
      id: 2,
      name: "Christmas Light Set",
      price: 39.99,
      image: "🎄",
      theme: "from-green-500 to-red-500",
      category: "Holiday Lights"
    },
    {
      id: 3,
      name: "Easter Gift Basket",
      price: 49.99,
      image: "🐰",
      theme: "from-pink-400 to-purple-500",
      category: "Festival Gifts"
    },
    {
      id: 4,
      name: "Halloween Costume Set",
      price: 34.99,
      image: "🎃",
      theme: "from-orange-500 to-black",
      category: "Costumes"
    }
  ];

  const nextFestivalSlide = () => {
    setCurrentFestivalIndex((prev) => (prev + 1) % festivalProducts.length);
  };

  const prevFestivalSlide = () => {
    setCurrentFestivalIndex((prev) => (prev - 1 + festivalProducts.length) % festivalProducts.length);
  };

  return (
    <div className="bg-gradient-to-br from-purple-100 to-pink-100 py-12 rounded-3xl mx-4 my-8 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Festival Specials</h2>
        <p className="text-gray-600 text-lg">Celebrate with our exclusive collection</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative">
        <button
          onClick={prevFestivalSlide}
          className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/90 text-gray-900 p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-200"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={nextFestivalSlide}
          className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/90 text-gray-900 p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-200"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {festivalProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center h-full transform hover:-translate-y-1">
                <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${product.theme} mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                  <span className="text-3xl">{product.image}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{product.category}</p>
                <span className="text-2xl font-bold text-purple-600">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FestivalCarousel;