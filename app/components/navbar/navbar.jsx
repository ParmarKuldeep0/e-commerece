// components/Navbar.jsx
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  Heart,
  ChevronDown,
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  BookOpen
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [megaMenuTimer, setMegaMenuTimer] = useState(null);
  const pathname = usePathname();
  const megaMenuRef = useRef(null);
  const categoriesButtonRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setActiveMegaMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMegaMenuEnter = (category) => {
    if (megaMenuTimer) {
      clearTimeout(megaMenuTimer);
    }
    setActiveMegaMenu(category);
  };

  const handleMegaMenuLeave = () => {
    const timer = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 200);
    setMegaMenuTimer(timer);
  };

  // Mock data
  const cartItemsCount = 3;
  const wishlistItemsCount = 2;

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Deals', href: '/deals' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const categories = [
    {
      name: 'Electronics',
      href: '/category/electronics',
      icon: Smartphone,
      subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Cameras', 'Audio', 'Wearables'],
      featured: [
        { name: 'iPhone 15 Pro', href: '/product/iphone-15-pro' },
        { name: 'MacBook Air', href: '/product/macbook-air' },
        { name: 'Wireless Earbuds', href: '/category/wireless-earbuds' }
      ]
    },
    {
      name: 'Fashion',
      href: '/category/fashion',
      icon: Shirt,
      subcategories: ["Men's Clothing", "Women's Clothing", 'Shoes', 'Accessories', 'Bags', 'Jewelry'],
      featured: [
        { name: 'Summer Collection', href: '/collection/summer' },
        { name: 'Designer Shoes', href: '/category/designer-shoes' },
        { name: 'Luxury Watches', href: '/category/watches' }
      ]
    },
    {
      name: 'Home & Garden',
      href: '/category/home-garden',
      icon: Home,
      subcategories: ['Furniture', 'Kitchen', 'Bed & Bath', 'Decor', 'Garden', 'Lighting'],
      featured: [
        { name: 'Smart Home', href: '/category/smart-home' },
        { name: 'Outdoor Furniture', href: '/category/outdoor-furniture' },
        { name: 'Kitchen Essentials', href: '/category/kitchen' }
      ]
    },
    {
      name: 'Beauty',
      href: '/category/beauty',
      icon: Sparkles,
      subcategories: ['Skincare', 'Makeup', 'Hair Care', 'Fragrance', 'Bath & Body', 'Men\'s Grooming'],
      featured: [
        { name: 'Luxury Skincare', href: '/category/luxury-skincare' },
        { name: 'Makeup Kits', href: '/category/makeup-kits' },
        { name: 'Perfumes', href: '/category/perfumes' }
      ]
    },
    {
      name: 'Sports',
      href: '/category/sports',
      icon: Dumbbell,
      subcategories: ['Fitness', 'Outdoor', 'Team Sports', 'Water Sports', 'Winter Sports', 'Cycling'],
      featured: [
        { name: 'Fitness Equipment', href: '/category/fitness-equipment' },
        { name: 'Camping Gear', href: '/category/camping' },
        { name: 'Yoga Mats', href: '/category/yoga' }
      ]
    },
    {
      name: 'Books',
      href: '/category/books',
      icon: BookOpen,
      subcategories: ['Fiction', 'Non-Fiction', 'Academic', 'Children\'s', 'Cookbooks', 'Audio Books'],
      featured: [
        { name: 'Bestsellers', href: '/category/bestsellers' },
        { name: 'New Releases', href: '/category/new-releases' },
        { name: 'Classic Literature', href: '/category/classics' }
      ]
    }
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 text-sm">
        🎉 Free shipping on orders over $50! Limited time offer.
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white'
      }`} ref={megaMenuRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Navigation */}
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ShopEasy
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`hover:text-blue-600 transition-colors ${
                    pathname === item.href ? 'text-blue-600 font-semibold' : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Categories with Mega Menu */}
              <div className="relative" ref={categoriesButtonRef}>
                <button
                  className={`flex items-center space-x-1 hover:text-blue-600 transition-colors ${
                    activeMegaMenu ? 'text-blue-600 font-semibold' : 'text-gray-700'
                  }`}
                  onMouseEnter={() => handleMegaMenuEnter('categories')}
                  onMouseLeave={handleMegaMenuLeave}
                >
                  <span>Categories</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {/* Mega Menu - Centered */}
                {activeMegaMenu === 'categories' && (
                  <div 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 w-[90vw] max-w-6xl bg-white shadow-2xl border border-gray-200 rounded-lg mt-1"
                    onMouseEnter={() => handleMegaMenuEnter('categories')}
                    onMouseLeave={handleMegaMenuLeave}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
                      {/* Categories List */}
                      <div className="lg:col-span-1 space-y-3">
                        <h3 className="font-semibold text-gray-900 mb-3 text-lg">Shop by Category</h3>
                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                          {categories.map((category) => {
                            const IconComponent = category.icon;
                            return (
                              <Link
                                key={category.name}
                                href={category.href}
                                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 group transition-colors"
                                onClick={() => setActiveMegaMenu(null)}
                              >
                                <IconComponent className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                                <span className="text-gray-700 group-hover:text-blue-600 font-medium">{category.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Featured Products */}
                      <div className="lg:col-span-3">
                        <h3 className="font-semibold text-gray-900 mb-4 text-lg">Featured Products</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {categories.slice(0, 3).map((category) => (
                            <div key={category.name} className="space-y-3">
                              <h4 className="font-medium text-gray-900 flex items-center space-x-2 text-sm uppercase tracking-wide text-gray-500">
                                <category.icon className="h-4 w-4" />
                                <span>{category.name}</span>
                              </h4>
                              <div className="space-y-2">
                                {category.featured.map((item) => (
                                  <Link
                                    key={item.name}
                                    href={item.href}
                                    className="block p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group bg-white"
                                    onClick={() => setActiveMegaMenu(null)}
                                  >
                                    <div className="flex items-center space-x-3">
                                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                                        <category.icon className="h-5 w-5 text-blue-600" />
                                      </div>
                                      <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 line-clamp-2">
                                        {item.name}
                                      </span>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Quick Links */}
                        <div className="mt-6 pt-4 border-t border-gray-200">
                          <div className="flex flex-wrap gap-4">
                            <Link href="/deals" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                              🔥 Today's Deals
                            </Link>
                            <Link href="/new-arrivals" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                              🆕 New Arrivals
                            </Link>
                            <Link href="/best-sellers" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                              ⭐ Best Sellers
                            </Link>
                            <Link href="/clearance" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                              💰 Clearance Sale
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Banner */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-t border-gray-200 p-4">
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
                        <span className="text-sm text-gray-700 font-medium">🎁 Special Offer: Get 20% off your first order!</span>
                        <Link 
                          href="/special-offer" 
                          className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap"
                          onClick={() => setActiveMegaMenu(null)}
                        >
                          Claim Offer →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products, brands, categories..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-1.5 rounded-md hover:bg-blue-700 transition-colors">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-3">
              {/* Search Icon - Mobile */}
              <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="h-5 w-5 text-gray-600" />
              </button>

              {/* Wishlist */}
              <Link href="/wishlist" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Heart className="h-5 w-5 text-gray-600 hover:text-red-500 transition-colors" />
                {wishlistItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistItemsCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link href="/cart" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <ShoppingCart className="h-5 w-5 text-gray-600 hover:text-blue-600 transition-colors" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {/* User Account */}
              <div className="relative group">
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <User className="h-5 w-5 text-gray-600 hover:text-blue-600 transition-colors" />
                </button>
                
                {/* User Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link href="/account" className="block px-4 py-2 hover:bg-gray-50 text-sm transition-colors">My Account</Link>
                  <Link href="/orders" className="block px-4 py-2 hover:bg-gray-50 text-sm transition-colors">My Orders</Link>
                  <Link href="/wishlist" className="block px-4 py-2 hover:bg-gray-50 text-sm transition-colors">Wishlist</Link>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600 text-sm transition-colors">Sign Out</button>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Categories Bar - Desktop */}
          <div className="hidden md:flex justify-center space-x-6 py-3 border-t border-gray-100 overflow-x-auto">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group whitespace-nowrap"
                >
                  <IconComponent className="h-4 w-4 group-hover:text-blue-600 transition-colors" />
                  <span>{category.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Search Bar - Mobile */}
          {isMenuOpen && (
            <div className="lg:hidden pb-4 pt-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-md">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    pathname === item.href
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Categories */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="px-3 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <div key={category.name} className="border-b border-gray-100 last:border-b-0">
                      <Link
                        href={category.href}
                        className="flex items-center justify-between px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <div className="flex items-center space-x-3">
                          <category.icon className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;