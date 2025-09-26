// components/TopDealsWithExchange.jsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronRight, Star, ShoppingCart, ChevronLeft, RefreshCw, Zap, Truck, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TopDealsWithExchange = () => {
  const [activeCategory, setActiveCategory] = useState('electronics');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);

  const topDeals = [
    {
      id: 1,
      title: "Up to 80% off + Exchange Offers | Electronics",
      category: "electronics",
      subtitle: "Extra ₹5,000 off on exchange",
      bgColor: "from-blue-50 to-cyan-50",
      badgeColor: "from-blue-500 to-cyan-500",
      exchangeBonus: "₹5,000",
      items: [
        { 
          name: "Samsung Galaxy S23", 
          discount: "60% OFF", 
          price: "₹38,999", 
          originalPrice: "₹79,999", 
          image: "📱",
          exchangeOffer: "Up to ₹15,000",
          exchangeBonus: "Extra ₹3,000",
          rating: 4.5,
          delivery: "Tomorrow",
          warranty: "2 years"
        },
        { 
          name: "MacBook Air M2", 
          discount: "55% OFF", 
          price: "₹72,999", 
          originalPrice: "₹1,29,999", 
          image: "💻",
          exchangeOffer: "Up to ₹25,000",
          exchangeBonus: "Extra ₹5,000",
          rating: 4.8,
          delivery: "2 days",
          warranty: "1 year"
        },
        { 
          name: "Apple Watch Series 9", 
          discount: "70% OFF", 
          price: "₹24,999", 
          originalPrice: "₹45,999", 
          image: "⌚",
          exchangeOffer: "Up to ₹8,000",
          exchangeBonus: "Extra ₹2,000",
          rating: 4.6,
          delivery: "Tomorrow",
          warranty: "1 year"
        },
        { 
          name: "Sony WH-1000XM5", 
          discount: "80% OFF", 
          price: "₹15,999", 
          originalPrice: "₹32,999", 
          image: "🎧",
          exchangeOffer: "Up to ₹6,000",
          exchangeBonus: "Extra ₹1,500",
          rating: 4.7,
          delivery: "Today",
          warranty: "1 year"
        },
        { 
          name: "iPad Air 5th Gen", 
          discount: "65% OFF", 
          price: "₹34,999", 
          originalPrice: "₹54,999", 
          image: "📱",
          exchangeOffer: "Up to ₹12,000",
          exchangeBonus: "Extra ₹2,500",
          rating: 4.7,
          delivery: "Tomorrow",
          warranty: "1 year"
        },
        { 
          name: "Dell XPS 13", 
          discount: "50% OFF", 
          price: "₹64,999", 
          originalPrice: "₹89,999", 
          image: "💻",
          exchangeOffer: "Up to ₹18,000",
          exchangeBonus: "Extra ₹3,500",
          rating: 4.6,
          delivery: "3 days",
          warranty: "2 years"
        }
      ]
    },
    {
      id: 2,
      title: "Smartphone Exchange Bonanza | Save Up to ₹20,000",
      category: "smartphones",
      subtitle: "Special exchange bonuses on all brands",
      bgColor: "from-green-50 to-emerald-50",
      badgeColor: "from-green-500 to-emerald-500",
      exchangeBonus: "₹4,000",
      items: [
        { 
          name: "iPhone 15 Pro", 
          discount: "Save ₹18,000", 
          price: "₹1,06,999", 
          originalPrice: "₹1,24,999", 
          image: "📱",
          exchangeOffer: "Up to ₹40,000",
          exchangeBonus: "Extra ₹8,000",
          rating: 4.9,
          delivery: "Tomorrow",
          warranty: "1 year"
        },
        { 
          name: "OnePlus 12", 
          discount: "Save ₹12,000", 
          price: "₹63,999", 
          originalPrice: "₹75,999", 
          image: "📱",
          exchangeOffer: "Up to ₹25,000",
          exchangeBonus: "Extra ₹4,000",
          rating: 4.7,
          delivery: "Today",
          warranty: "2 years"
        },
        { 
          name: "Samsung S24 Ultra", 
          discount: "Save ₹15,000", 
          price: "₹1,19,999", 
          originalPrice: "₹1,34,999", 
          image: "📱",
          exchangeOffer: "Up to ₹35,000",
          exchangeBonus: "Extra ₹6,000",
          rating: 4.8,
          delivery: "2 days",
          warranty: "2 years"
        },
        { 
          name: "Google Pixel 8 Pro", 
          discount: "Save ₹10,000", 
          price: "₹79,999", 
          originalPrice: "₹89,999", 
          image: "📱",
          exchangeOffer: "Up to ₹20,000",
          exchangeBonus: "Extra ₹3,000",
          rating: 4.6,
          delivery: "Tomorrow",
          warranty: "1 year"
        },
        { 
          name: "Nothing Phone 2", 
          discount: "Save ₹8,000", 
          price: "₹39,999", 
          originalPrice: "₹47,999", 
          image: "📱",
          exchangeOffer: "Up to ₹15,000",
          exchangeBonus: "Extra ₹2,500",
          rating: 4.5,
          delivery: "Today",
          warranty: "1 year"
        },
        { 
          name: "Xiaomi 14 Pro", 
          discount: "Save ₹9,000", 
          price: "₹69,999", 
          originalPrice: "₹78,999", 
          image: "📱",
          exchangeOffer: "Up to ₹22,000",
          exchangeBonus: "Extra ₹3,500",
          rating: 4.6,
          delivery: "2 days",
          warranty: "2 years"
        }
      ]
    },
    {
      id: 3,
      title: "TV Exchange Festival | Get Up to ₹15,000 Off",
      category: "tvs",
      subtitle: "Old TV exchange + additional discounts",
      bgColor: "from-purple-50 to-pink-50",
      badgeColor: "from-purple-500 to-pink-500",
      exchangeBonus: "₹3,000",
      items: [
        { 
          name: "Sony Bravia 55\" 4K", 
          discount: "65% OFF", 
          price: "₹52,999", 
          originalPrice: "₹89,999", 
          image: "📺",
          exchangeOffer: "Up to ₹12,000",
          exchangeBonus: "Extra ₹3,000",
          rating: 4.7,
          delivery: "3 days",
          warranty: "3 years"
        },
        { 
          name: "Samsung The Frame 65\"", 
          discount: "60% OFF", 
          price: "₹89,999", 
          originalPrice: "₹1,49,999", 
          image: "📺",
          exchangeOffer: "Up to ₹15,000",
          exchangeBonus: "Extra ₹4,000",
          rating: 4.8,
          delivery: "4 days",
          warranty: "2 years"
        },
        { 
          name: "LG OLED 48\"", 
          discount: "55% OFF", 
          price: "₹64,999", 
          originalPrice: "₹99,999", 
          image: "📺",
          exchangeOffer: "Up to ₹10,000",
          exchangeBonus: "Extra ₹2,500",
          rating: 4.9,
          delivery: "2 days",
          warranty: "2 years"
        },
        { 
          name: "OnePlus TV 55\" QLED", 
          discount: "70% OFF", 
          price: "₹39,999", 
          originalPrice: "₹69,999", 
          image: "📺",
          exchangeOffer: "Up to ₹9,000",
          exchangeBonus: "Extra ₹2,000",
          rating: 4.5,
          delivery: "Tomorrow",
          warranty: "2 years"
        },
        { 
          name: "Mi TV 5X 50\"", 
          discount: "75% OFF", 
          price: "₹29,999", 
          originalPrice: "₹49,999", 
          image: "📺",
          exchangeOffer: "Up to ₹7,000",
          exchangeBonus: "Extra ₹1,500",
          rating: 4.4,
          delivery: "2 days",
          warranty: "1 year"
        },
        { 
          name: "TCL 65\" 4K Android", 
          discount: "60% OFF", 
          price: "₹44,999", 
          originalPrice: "₹74,999", 
          image: "📺",
          exchangeOffer: "Up to ₹11,000",
          exchangeBonus: "Extra ₹2,800",
          rating: 4.6,
          delivery: "3 days",
          warranty: "2 years"
        }
      ]
    }
  ];

  const categories = [
    { id: 'electronics', name: 'Electronics', icon: '📱', deals: '12,345' },
    { id: 'smartphones', name: 'Smartphones', icon: '📱', deals: '8,742' },
    { id: 'tvs', name: 'TVs & Audio', icon: '📺', deals: '5,321' },
    { id: 'appliances', name: 'Appliances', icon: '🏠', deals: '6,987' },
    { id: 'laptops', name: 'Laptops', icon: '💻', deals: '4,567' }
  ];

  const currentDeal = topDeals.find(deal => deal.category === activeCategory) || topDeals[0];

  // Responsive items per view calculation
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth < 1280) {
        setItemsPerView(4);
      } else {
        setItemsPerView(5);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const totalSlides = Math.ceil(currentDeal.items.length / itemsPerView);

  const nextSlide = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    await new Promise(resolve => setTimeout(resolve, 300));
    setIsAnimating(false);
  };

  const prevSlide = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    await new Promise(resolve => setTimeout(resolve, 300));
    setIsAnimating(false);
  };

  const goToSlide = async (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    await new Promise(resolve => setTimeout(resolve, 300));
    setIsAnimating(false);
  };

  const getVisibleItems = () => {
    const start = currentSlide * itemsPerView;
    return currentDeal.items.slice(start, start + itemsPerView);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <motion.div 
      className="max-w-7xl mx-auto px-4 py-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Section Header */}
      <motion.div className="text-center mb-8" variants={itemVariants}>
        <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
          <motion.div 
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw className="h-4 w-4" />
            EXCHANGE OFFER
          </motion.div>
          <motion.div 
            className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="h-3 w-3" />
            LIMITED TIME
          </motion.div>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Exchange & Save Big!</h2>
        <p className="text-gray-600 text-base md:text-lg">Get extra discounts when you exchange your old devices</p>
      </motion.div>

      {/* Category Filter */}
      <motion.div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide" variants={itemVariants}>
        {categories.map((category) => (
          <motion.button
            key={category.id}
            onClick={() => {
              setActiveCategory(category.id);
              setCurrentSlide(0);
            }}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 border-2 flex-shrink-0 min-w-max ${
              activeCategory === category.id
                ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-lg'
                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-2xl">{category.icon}</span>
            <div className="text-left">
              <div className="font-semibold text-sm">{category.name}</div>
              <div className="text-xs opacity-75">{category.deals} deals</div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Main Deal Card */}
      <motion.div 
        className={`bg-gradient-to-br ${currentDeal.bgColor} rounded-2xl shadow-xl p-6 mb-8`}
        variants={itemVariants}
        layoutId={`deal-${currentDeal.id}`}
        transition={{ duration: 0.3 }}
      >
        
        {/* Deal Header */}
        <motion.div 
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <motion.div 
                className={`bg-gradient-to-r ${currentDeal.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold`}
                whileHover={{ scale: 1.05 }}
              >
                EXCHANGE OFFER
              </motion.div>
              <motion.div 
                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                whileHover={{ scale: 1.05 }}
              >
                <Zap className="h-3 w-3" />
                Extra {currentDeal.exchangeBonus} off
              </motion.div>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">{currentDeal.title}</h3>
            <p className="text-gray-600 text-sm">{currentDeal.subtitle}</p>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows - Fixed Positioning */}
          {totalSlides > 1 && (
            <>
              <motion.button
                onClick={prevSlide}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg border border-gray-200 hover:bg-white transition-all duration-300"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.9 }}
                style={{ left: '10px' }}
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg border border-gray-200 hover:bg-white transition-all duration-300"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,1)' }}
                whileTap={{ scale: 0.9 }}
                style={{ right: '10px' }}
              >
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </motion.button>
            </>
          )}

          {/* Carousel Content */}
          <div className="overflow-hidden">
            <motion.div 
              className="grid gap-4 md:gap-6"
              style={{
                gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`
              }}
            >
              {getVisibleItems().map((item, index) => (
                <motion.div
                  key={`${currentSlide}-${index}`}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div 
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-4 h-full flex flex-col group"
                    whileHover={{ 
                      scale: 1.02,
                      y: -5,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Exchange Badge */}
                    <div className="flex justify-between items-start mb-3">
                      <motion.div 
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                        whileHover={{ scale: 1.05 }}
                      >
                        <RefreshCw className="h-3 w-3" />
                        EXCHANGE
                      </motion.div>
                      <motion.div 
                        className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold"
                        whileHover={{ scale: 1.05 }}
                      >
                        {item.discount}
                      </motion.div>
                    </div>

                    {/* Product Image */}
                    <motion.div 
                      className="flex justify-center mb-3"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center shadow-sm">
                        <span className="text-2xl md:text-3xl">{item.image}</span>
                      </div>
                    </motion.div>

                    {/* Product Info */}
                    <div className="flex-1 text-center">
                      <h4 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 leading-tight">{item.name}</h4>
                      
                      {/* Exchange Offer */}
                      <motion.div 
                        className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-2 mb-3"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="text-xs text-orange-600 font-semibold mb-1">EXCHANGE OFFER</div>
                        <div className="font-bold text-green-600 text-sm">{item.exchangeOffer}</div>
                        <div className="text-xs text-green-500">+ {item.exchangeBonus} bonus</div>
                      </motion.div>

                      {/* Price */}
                      <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
                        <div className="text-base md:text-lg font-bold text-gray-900">{item.price}</div>
                        {item.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">{item.originalPrice}</div>
                        )}
                      </div>

                      {/* Rating and Delivery */}
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-3 flex-wrap gap-1">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{item.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Truck className="h-3 w-3" />
                          <span>{item.delivery}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="h-3 w-3" />
                          <span>{item.warranty}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <motion.button 
                          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-semibold text-xs md:text-sm"
                          whileHover={{ 
                            scale: 1.05,
                            background: "linear-gradient(to right, #2563eb, #7c3aed)"
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ShoppingCart className="h-3 w-3 inline mr-1" />
                          Buy Now
                        </motion.button>
                        <motion.button 
                          className="px-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg font-semibold text-xs md:text-sm"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <RefreshCw className="h-3 w-3" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Carousel Indicators */}
          {totalSlides > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-gradient-to-r from-orange-500 to-red-500'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  whileHover={{ scale: 1.3 }}
                  animate={{ 
                    width: index === currentSlide ? 24 : 8,
                    height: 8,
                    transition: { duration: 0.2 }
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* View More */}
        <motion.div 
          className="text-center mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <motion.button 
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-semibold shadow-md border border-orange-200 text-sm"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: "rgba(255, 255, 255, 1)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw className="h-4 w-4" />
            View All Exchange Offers ({currentDeal.items.length}+ Products)
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default TopDealsWithExchange;