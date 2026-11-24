import React from "react";
import { ArrowRight, Heart, Star, ShoppingCart } from "lucide-react";

export default function BestSellingProducts() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-stone-900">
          Best Selling Products
        </h2>
        <a
          href="#products"
          className="text-sm font-medium text-[#8c6d53] hover:text-[#6e543f] inline-flex items-center gap-1.5"
        >
          View All Products
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* 5-Column Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {/* Product 1: Smart Watch Series 5 */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-3.5 flex flex-col">
          <div className="relative bg-[#f7f4f0] rounded-xl h-44 p-4 flex items-center justify-center overflow-hidden">
            <button
              aria-label="Add to wishlist"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-red-500 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80"
              alt="Smart Watch Series 5"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="pt-3.5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Smart Watch Series 5
              </h3>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-stone-700">4.5</span>
                <span className="text-stone-400">(128)</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-bold text-stone-900">
                  $89.99
                </span>
                <span className="text-xs text-stone-400 line-through">
                  $119.99
                </span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 2: Wireless Headphones */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-3.5 flex flex-col">
          <div className="relative bg-[#f7f4f0] rounded-xl h-44 p-4 flex items-center justify-center overflow-hidden">
            <button
              aria-label="Add to wishlist"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-red-500 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
              alt="Wireless Headphones"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="pt-3.5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Wireless Headphones
              </h3>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-stone-700">4.3</span>
                <span className="text-stone-400">(95)</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-bold text-stone-900">
                  $59.99
                </span>
                <span className="text-xs text-stone-400 line-through">
                  $79.99
                </span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 3: Travel Backpack */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-3.5 flex flex-col">
          <div className="relative bg-[#f7f4f0] rounded-xl h-44 p-4 flex items-center justify-center overflow-hidden">
            <button
              aria-label="Add to wishlist"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-red-500 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80"
              alt="Travel Backpack"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="pt-3.5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Travel Backpack
              </h3>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-stone-700">4.6</span>
                <span className="text-stone-400">(156)</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-bold text-stone-900">
                  $39.99
                </span>
                <span className="text-xs text-stone-400 line-through">
                  $54.99
                </span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 4: Running Shoes */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-3.5 flex flex-col">
          <div className="relative bg-[#f7f4f0] rounded-xl h-44 p-4 flex items-center justify-center overflow-hidden">
            <button
              aria-label="Add to wishlist"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-red-500 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
              alt="Running Shoes"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="pt-3.5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Running Shoes
              </h3>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-stone-700">4.4</span>
                <span className="text-stone-400">(73)</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-bold text-stone-900">
                  $49.99
                </span>
                <span className="text-xs text-stone-400 line-through">
                  $69.99
                </span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 5: Luxury Perfume */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-3.5 flex flex-col">
          <div className="relative bg-[#f7f4f0] rounded-xl h-44 p-4 flex items-center justify-center overflow-hidden">
            <button
              aria-label="Add to wishlist"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-red-500 shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
            </button>
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80"
              alt="Luxury Perfume"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="pt-3.5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Luxury Perfume
              </h3>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-stone-700">4.5</span>
                <span className="text-stone-400">(84)</span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-base font-bold text-stone-900">
                  $29.99
                </span>
                <span className="text-xs text-stone-400 line-through">
                  $44.99
                </span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
