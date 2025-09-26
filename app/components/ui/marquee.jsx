// components/EcommerceMarquee.jsx
'use client';

import { motion } from 'framer-motion';
import { Truck, Shield, CreditCard, Gift, Star, Zap, Clock, Award } from 'lucide-react';

const EcommerceMarquee = () => {
  const marqueeItems = [
    {
      icon: Truck,
      text: "🚚 Free Shipping on Orders Over $50",
      color: "text-green-600"
    },
    {
      icon: Shield,
      text: "🛡️ 100% Secure Payment Protection",
      color: "text-blue-600"
    },
    {
      icon: CreditCard,
      text: "💳 Easy Returns & Refunds",
      color: "text-purple-600"
    },
    {
      icon: Gift,
      text: "🎁 Special Discounts for New Customers",
      color: "text-pink-600"
    },
    {
      icon: Star,
      text: "⭐ Rated 4.9/5 by 10,000+ Customers",
      color: "text-yellow-600"
    },
    {
      icon: Zap,
      text: "⚡ Same Day Delivery Available",
      color: "text-orange-600"
    },
    {
      icon: Clock,
      text: "⏰ Limited Time: Extra 15% Off Use Code: SAVE15",
      color: "text-red-600"
    },
    {
      icon: Award,
      text: "🏆 Best E-commerce Store 2024 Award",
      color: "text-indigo-600"
    }
  ];

  const duplicatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-4 border-y border-gray-700 overflow-hidden">
      {/* Main Marquee */}
      <div className="relative">
        <motion.div
          className="flex"
          animate={{
            x: [0, -1920] // Adjust based on content width
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear"
            }
          }}
        >
          {duplicatedItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-8 flex-shrink-0"
            >
              <item.icon className="h-5 w-5 text-white" />
              <span className={`text-sm font-semibold ${item.color} whitespace-nowrap`}>
                {item.text}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-900 to-transparent z-10" />
      </div>
    </div>
  );
};

// Alternative Marquee with Different Style
export const DiscountMarquee = () => {
  const discountItems = [
    "🔥 FLASH SALE: 70% OFF ELECTRONICS - ENDS TONIGHT!",
    "🎉 NEW ARRIVALS: Summer Collection 2024 Just Landed!",
    "💎 PREMIUM MEMBERS: Get Additional 20% Off Everything!",
    "🚀 TECH WEEK: Smartphones & Laptops Up to 40% Off!",
    "🌸 SPRING CLEANING: Home & Garden Deals from $9.99!",
    "🏆 BEST SELLERS: Top Rated Products with Free Shipping!",
    "⚡ LIMITED STOCK: Last Chance for These Amazing Deals!",
    "🎁 BUY 1 GET 1 FREE: Selected Beauty Products Only!"
  ];

  const duplicatedDiscounts = [...discountItems, ...discountItems];

  return (
    <div className="bg-gradient-to-r from-red-500 to-orange-500 py-3 border-b-4 border-yellow-300 shadow-lg">
      <motion.div
        className="flex"
        animate={{
          x: [0, -2000]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear"
          }
        }}
      >
        {duplicatedDiscounts.map((text, index) => (
          <div key={index} className="flex items-center px-6 flex-shrink-0">
            <span className="text-white font-bold text-sm whitespace-nowrap flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-300 animate-pulse" />
              {text}
            </span>
            <div className="w-2 h-2 bg-yellow-300 rounded-full mx-4 animate-bounce" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// Marquee for Testimonials
export const TestimonialMarquee = () => {
  const testimonials = [
    {
      text: "Amazing quality! Fast delivery and great customer service. Will shop again!",
      author: "Sarah M. ⭐⭐⭐⭐⭐",
      color: "from-blue-100 to-blue-50"
    },
    {
      text: "Best prices I've found online. Products exceeded my expectations!",
      author: "John D. ⭐⭐⭐⭐⭐",
      color: "from-green-100 to-green-50"
    },
    {
      text: "Easy returns process and quick refund. Highly recommended!",
      author: "Emma L. ⭐⭐⭐⭐⭐",
      color: "from-purple-100 to-purple-50"
    },
    {
      text: "Love the variety of products. Fast shipping and great packaging!",
      author: "Mike R. ⭐⭐⭐⭐⭐",
      color: "from-pink-100 to-pink-50"
    },
    {
      text: "Customer support was fantastic! Helped me choose the perfect product.",
      author: "Lisa K. ⭐⭐⭐⭐⭐",
      color: "from-orange-100 to-orange-50"
    }
  ];

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="bg-white border-y border-gray-200 py-4">
      <motion.div
        className="flex"
        animate={{
          x: [0, -1600]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 35,
            ease: "linear"
          }
        }}
      >
        {duplicatedTestimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 px-6 flex-shrink-0 bg-gradient-to-r ${testimonial.color} rounded-lg mx-2 py-3`}
          >
            <div className="flex items-center gap-3">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-800 text-sm font-medium max-w-xs">
                "{testimonial.text}"
              </span>
              <span className="text-gray-600 text-xs font-semibold">
                - {testimonial.author}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// Marquee for Brand Logos
export const BrandMarquee = () => {
  const brands = [
    { name: "Nike", emoji: "👟" },
    { name: "Apple", emoji: "📱" },
    { name: "Samsung", emoji: "📺" },
    { name: "Adidas", emoji: "👕" },
    { name: "Sony", emoji: "🎧" },
    { name: "LG", emoji: "📺" },
    { name: "Dell", emoji: "💻" },
    { name: "HP", emoji: "🖨️" },
    { name: "Canon", emoji: "📷" },
    { name: "Nikon", emoji: "📸" }
  ];

  const duplicatedBrands = [...brands, ...brands];

  return (
    <div className="bg-gray-50 py-6 border-y border-gray-200">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Trusted by Top Brands</h3>
      </div>
      <motion.div
        className="flex"
        animate={{
          x: [0, -1800]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear"
          }
        }}
      >
        {duplicatedBrands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-8 flex-shrink-0 group hover:scale-105 transition-transform duration-300"
          >
            <span className="text-2xl">{brand.emoji}</span>
            <span className="text-gray-700 font-semibold text-lg group-hover:text-blue-600 transition-colors">
              {brand.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// Combined Marquee Component
export const ComprehensiveMarquee = () => {
  return (
    <div className="space-y-1">
      <DiscountMarquee />
      <EcommerceMarquee />
      <TestimonialMarquee />
      <BrandMarquee />
    </div>
  );
};

export default EcommerceMarquee;