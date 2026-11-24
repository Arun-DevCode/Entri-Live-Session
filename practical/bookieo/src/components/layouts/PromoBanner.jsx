import React from "react";
import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-16">
      <div className="bg-[#f4eee8] rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Offer Copy */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[11px] font-bold tracking-widest text-[#8c6d53] uppercase">
            Special Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">
            Up to 50% Off
          </h2>
          <p className="text-sm text-stone-500 max-w-sm leading-relaxed">
            Limited time offer on selected items. Hurry up and grab the best
            deals!
          </p>
          <div className="pt-2">
            <button className="bg-[#8c6d53] hover:bg-[#775b44] text-white px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors">
              Shop the Sale
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl overflow-hidden h-64 md:h-72 relative shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80"
              alt="Shopping Bag 50% Sale"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
