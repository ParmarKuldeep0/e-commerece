// components/TopDealsSection.jsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronRight, Star, ShoppingCart, ArrowRight, ChevronLeft } from 'lucide-react';

const TopDealsSection = () => {
  const [activeCategory, setActiveCategory] = useState('electronics');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const carouselRef = useRef(null);

  const topDeals = [
    {
      id: 1,
      title: "Up to 80% off | Electronics & Accessories",
      category: "electronics",
      subtitle: "Electronics",
      image: "📱",
      bgColor: "from-blue-50 to-cyan-50",
      badgeColor: "from-blue-500 to-cyan-500",
      items: [
        { name: "Smartphones", discount: "60% OFF", price: "₹8,999", originalPrice: "₹22,499", image: "📱" },
        { name: "Laptops", discount: "55% OFF", price: "₹32,999", originalPrice: "₹73,999", image: "💻" },
        { name: "Smart Watches", discount: "70% OFF", price: "₹1,999", originalPrice: "₹6,999", image: "⌚" },
        { name: "Headphones", discount: "80% OFF", price: "₹799", originalPrice: "₹3,999", image: "🎧" }
      ]
    },
    {
      id: 2,
      title: "Up to 70% off | Truly wireless earbuds, headphones & more",
      category: "audio",
      subtitle: "Electronics",
      image: "🎧",
      bgColor: "from-purple-50 to-pink-50",
      badgeColor: "from-purple-500 to-pink-500",
      items: [
        { name: "Wireless Earbuds", discount: "70% OFF", price: "₹1,299", originalPrice: "₹4,299", image: "🔊" },
        { name: "Bluetooth Headphones", discount: "65% OFF", price: "₹1,799", originalPrice: "₹5,199", image: "🎧" },
        { name: "Soundbars", discount: "60% OFF", price: "₹3,999", originalPrice: "₹9,999", image: "🔊" },
        { name: "Gaming Headsets", discount: "55% OFF", price: "₹2,499", originalPrice: "₹5,499", image: "🎮" }
      ]
    },
    {
      id: 3,
      title: "Shop by brand | Deals on top smartphones",
      category: "smartphones",
      subtitle: "Savings up to ₹12,000",
      image: "📱",
      bgColor: "from-green-50 to-emerald-50",
      badgeColor: "from-green-500 to-emerald-500",
      items: [
        { name: "Samsung", discount: "Save ₹12,000", price: "From ₹18,999", image: "📱", brandColor: "from-blue-500 to-purple-500" },
        { name: "Apple", discount: "Save ₹8,000", price: "From ₹49,999", image: "📱", brandColor: "from-gray-700 to-black" },
        { name: "OnePlus", discount: "Save ₹5,000", price: "From ₹24,999", image: "📱", brandColor: "from-red-500 to-red-600" },
        { name: "Xiaomi", discount: "Save ₹4,000", price: "From ₹11,999", image: "📱", brandColor: "from-orange-500 to-orange-600" },
        { name: "Realme", discount: "Save ₹4,000", price: "From ₹13,999", image: "📱", brandColor: "from-yellow-500 to-yellow-600" },
        { name: "Vivo", discount: "Save ₹5,000", price: "From ₹15,999", image: "📱", brandColor: "from-blue-400 to-cyan-500" }
      ]
    },
    {
      id: 4,
      title: "Up to 80% off | Home, kitchen & more",
      category: "home",
      subtitle: "Kitchen essentials",
      image: "🏠",
      bgColor: "from-orange-50 to-red-50",
      badgeColor: "from-orange-500 to-red-500",
      items: [
        { name: "Kitchen essentials", discount: "70% OFF", price: "From ₹299", image: "🔪", type: "Kitchen essentials" },
        { name: "Home decor", discount: "60% OFF", price: "From ₹499", image: "🖼️", type: "Home decor" },
        { name: "Furniture", discount: "55% OFF", price: "From ₹2,999", image: "🛋️", type: "Furniture" },
        { name: "Home improvement", discount: "65% OFF", price: "From ₹199", image: "🛠️", type: "Home improvement" }
      ]
    },
    {
      id: 5,
      title: "Up to 65% off | Offers on home appliances",
      category: "appliances",
      subtitle: "Washing machines",
      image: "🏠",
      bgColor: "from-indigo-50 to-blue-50",
      badgeColor: "from-indigo-500 to-blue-500",
      items: [
        { name: "Washing machines", discount: "65% OFF", price: "From ₹12,999", image: "🧼", type: "Washing machines" },
        { name: "Refrigerators", discount: "60% OFF", price: "From ₹14,999", image: "❄️", type: "Refrigerators" },
        { name: "Air conditioners", discount: "55% OFF", price: "From ₹24,999", image: "💨", type: "Air conditioners" },
        { name: "Chimneys", discount: "50% OFF", price: "From ₹5,999", image: "🌀", type: "Chimneys" }
      ]
    },
    {
      id: 6,
      title: "Starting ₹299 | Festive deals | Amazon brands & more",
      category: "festive",
      subtitle: "Min. 60% off | Home furnishing",
      image: "🎉",
      bgColor: "from-pink-50 to-rose-50",
      badgeColor: "from-pink-500 to-rose-500",
      items: [
        { name: "Home furnishing", discount: "Min. 60% OFF", price: "From ₹499", image: "🛏️", type: "Home furnishing" },
        { name: "Cookware sets", discount: "Min. 50% OFF", price: "From ₹1,299", image: "🍳", type: "Cookware sets" },
        { name: "Daily needs", discount: "Min. 40% OFF", price: "From ₹299", image: "🛒", type: "Daily needs" },
        { name: "Women's ethnicwear", discount: "Min. 55% OFF", price: "From ₹799", image: "👗", type: "Women's ethnicwear" },
        { name: "Top-rated styles", discount: "Min. 60% OFF", price: "From ₹599", image: "👕", type: "Top-rated styles" }
      ]
    },
    {
      id: 7,
      title: "Big Savings on top TV brands | Upto 65% Off",
      category: "tvs",
      subtitle: "Sony TVs | Up to ₹9,000 exchange offers",
      image: "📺",
      bgColor: "from-gray-50 to-blue-gray-50",
      badgeColor: "from-gray-600 to-blue-gray-600",
      items: [
        { name: "Sony TVs", discount: "Up to ₹9,000 off", price: "From ₹32,999", image: "📺", brand: "Sony" },
        { name: "Samsung TVs", discount: "12 months EMI", price: "From ₹28,999", image: "📺", brand: "Samsung" },
        { name: "LG TVs", discount: "Up to 40% OFF", price: "From ₹24,999", image: "📺", brand: "LG" },
        { name: "Xiaomi TVs", discount: "Up to 50% OFF", price: "From ₹18,999", image: "📺", brand: "Xiaomi" }
      ]
    },
    {
      id: 8,
      title: "Up to 70% off | Deals on outdoor toys",
      category: "toys",
      subtitle: "Outdoor toys",
      image: "🎮",
      bgColor: "from-yellow-50 to-amber-50",
      badgeColor: "from-yellow-500 to-amber-500",
      items: [
        { name: "Sports Equipment", discount: "65% OFF", price: "From ₹899", image: "⚽" },
        { name: "Ride-on Toys", discount: "70% OFF", price: "From ₹1,999", image: "🚗" },
        { name: "Water Toys", discount: "60% OFF", price: "From ₹499", image: "💦" },
        { name: "Play Sets", discount: "55% OFF", price: "From ₹2,499", image: "🏰" }
      ]
    }
  ];

  const categories = [
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'audio', name: 'Audio', icon: '🎧' },
    { id: 'smartphones', name: 'Smartphones', icon: '📱' },
    { id: 'home', name: 'Home & Kitchen', icon: '🏠' },
    { id: 'appliances', name: 'Appliances', icon: '❄️' },
    { id: 'festive', name: 'Festive Deals', icon: '🎉' },
    { id: 'tvs', name: 'TVs', icon: '📺' },
    { id: 'toys', name: 'Toys', icon: '🎮' }
  ];

  const currentDeal = topDeals.find(deal => deal.category === activeCategory) || topDeals[0];

  // Calculate items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1280) {
        setItemsPerView(3);
      } else {
        setItemsPerView(4);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const totalSlides = Math.ceil(currentDeal.items.length / itemsPerView);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Get current slide items
  const getCurrentSlideItems = () => {
    const start = currentSlide * itemsPerView;
    const end = start + itemsPerView;
    return currentDeal.items.slice(start, end);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Section Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Top Deals of the Day</h2>
        <p className="text-gray-600 text-lg">Don't miss out on these amazing offers</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => {
              setActiveCategory(category.id);
              setCurrentSlide(0);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            <span className="font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Main Deal Card */}
      <div className={`bg-gradient-to-br ${currentDeal.bgColor} rounded-3xl shadow-2xl p-8 mb-8`}>
        {/* Deal Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`bg-gradient-to-r ${currentDeal.badgeColor} text-white px-4 py-1 rounded-full text-sm font-bold`}>
                HOT DEAL
              </div>
              <span className="text-gray-600">{currentDeal.subtitle}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{currentDeal.title}</h3>
          </div>
          <button className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white transition-all duration-300">
            <span className="font-semibold">See all offers</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all duration-300"
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all duration-300"
              >
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </button>
            </>
          )}

          {/* Products Carousel */}
          <div 
            ref={carouselRef}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-transform duration-300">
              {getCurrentSlideItems().map((item, index) => (
                <div key={index} className="group">
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 transform hover:-translate-y-1 h-full">
                    {/* Product Image */}
                    <div className="flex justify-center mb-4">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl">{item.image}</span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.name}</h4>
                      
                      {/* Discount Badge */}
                      <div className="inline-block bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold mb-2">
                        {item.discount}
                      </div>

                      {/* Price */}
                      <div className="text-lg font-bold text-gray-900 mb-2">
                        {item.price}
                      </div>

                      {/* Original Price */}
                      {item.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">
                          {item.originalPrice}
                        </div>
                      )}

                      {/* Brand or Type */}
                      {(item.brand || item.type) && (
                        <div className="text-xs text-gray-600 mt-1">
                          {item.brand || item.type}
                        </div>
                      )}

                      {/* Rating */}
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${
                                star <= 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600">(4.2)</span>
                      </div>

                      {/* Add to Cart Button */}
                      <button className="w-full mt-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-sm">
                        <ShoppingCart className="h-3 w-3 inline mr-1" />
                        Shop Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Indicators */}
          {totalSlides > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View More */}
        <div className="text-center mt-6">
          <button className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full font-semibold hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
            View All {currentDeal.items.length}+ Products
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Additional Mini Cards Carousel */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-hidden">
          {topDeals.slice(0, 4).map((deal) => (
            <div 
              key={deal.id}
              onClick={() => {
                setActiveCategory(deal.category);
                setCurrentSlide(0);
              }}
              className={`bg-gradient-to-br ${deal.bgColor} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 transform hover:-translate-y-1 cursor-pointer ${
                activeCategory === deal.category ? 'ring-2 ring-orange-500' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{deal.image}</span>
                <div className={`bg-gradient-to-r ${deal.badgeColor} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                  HOT
                </div>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{deal.title.split('|')[0]}</h4>
              <p className="text-sm text-gray-600 mb-3">{deal.subtitle}</p>
              <button className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
                See offers
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopDealsSection;