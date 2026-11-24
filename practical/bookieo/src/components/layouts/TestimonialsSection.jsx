import React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">
      <h2 className="text-2xl font-bold text-stone-900 text-center mb-10">
        What Our Customers Say
      </h2>

      <div className="relative flex items-center">
        {/* Previous Arrow */}
        <button
          aria-label="Previous testimonial"
          className="hidden md:flex w-9 h-9 rounded-full bg-white border border-stone-200 items-center justify-center text-stone-500 hover:text-stone-900 shadow-2xs -mr-4 z-10 shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Testimonial 1 */}
          <div className="bg-[#faf8f5] border border-stone-200/70 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#efe8e0] text-[#8c6d53] font-serif text-xl font-bold flex items-center justify-center mb-4">
                &ldquo;
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Amazing products and fast delivery! ShopMate is my go-to store
                for all my needs.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                alt="John D."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-stone-900">
                  John D.
                </h4>
                <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-[#faf8f5] border border-stone-200/70 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#efe8e0] text-[#8c6d53] font-serif text-xl font-bold flex items-center justify-center mb-4">
                &ldquo;
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Great quality at affordable prices. The customer support is also
                very responsive.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                alt="Sarah M."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-stone-900">
                  Sarah M.
                </h4>
                <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-[#faf8f5] border border-stone-200/70 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#efe8e0] text-[#8c6d53] font-serif text-xl font-bold flex items-center justify-center mb-4">
                &ldquo;
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Very happy with my purchase. Highly recommend ShopMate to
                everyone!
              </p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Michael T."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-stone-900">
                  Michael T.
                </h4>
                <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Arrow */}
        <button
          aria-label="Next testimonial"
          className="hidden md:flex w-9 h-9 rounded-full bg-white border border-stone-200 items-center justify-center text-stone-500 hover:text-stone-900 shadow-2xs -ml-4 z-10 shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
