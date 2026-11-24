import React from "react";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-6 pb-10">
      <div className="bg-[#f4eee8] rounded-3xl p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c6d53]"></span>
            <span className="text-[11px] font-semibold tracking-wider text-[#8c6d53] uppercase">
              New Arrivals
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 leading-[1.15] tracking-tight">
            Discover The Best <br /> Products for You
          </h1>

          <p className="text-stone-500 text-base md:text-lg max-w-md leading-relaxed">
            Explore our wide range of high-quality products at affordable
            prices. Shop now and enjoy the best deals!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button className="bg-[#8c6d53] hover:bg-[#775b44] text-white px-7 py-3.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors shadow-xs">
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="bg-white hover:bg-stone-50 text-stone-800 px-7 py-3.5 rounded-xl text-sm font-medium border border-stone-200 transition-colors">
              Explore Deals
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-3.5 pt-3">
            <div className="flex -space-x-2.5">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Customer 1"
                className="w-8 h-8 rounded-full object-cover border-2 border-[#f4eee8]"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Customer 2"
                className="w-8 h-8 rounded-full object-cover border-2 border-[#f4eee8]"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                alt="Customer 3"
                className="w-8 h-8 rounded-full object-cover border-2 border-[#f4eee8]"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                alt="Customer 4"
                className="w-8 h-8 rounded-full object-cover border-2 border-[#f4eee8]"
              />
            </div>
            <p className="text-xs text-stone-500">
              Trusted by{" "}
              <strong className="text-stone-800 font-semibold">10,000+</strong>{" "}
              Happy Customers
            </p>
          </div>
        </div>

        {/* Right Showcase Image */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden bg-[#e7dfd7] aspect-4/3 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
              alt="Navy Backpack and Headphones on Pedestal"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
