import { ArrowRight } from 'lucide-react';

export default function CategoriesSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-stone-900">Shop by Categories</h2>
        <a
          href="#categories"
          className="text-sm font-medium text-[#8c6d53] hover:text-[#6e543f] inline-flex items-center gap-1.5"
        >
          View All Categories
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Category Circles Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {/* Electronics */}
        <a href="#electronics" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80"
              alt="Electronics"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Electronics
          </span>
        </a>

        {/* Fashion */}
        <a href="#fashion" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80"
              alt="Fashion"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Fashion
          </span>
        </a>

        {/* Home & Kitchen */}
        <a href="#home-kitchen" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=300&q=80"
              alt="Home & Kitchen"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Home &amp; Kitchen
          </span>
        </a>

        {/* Beauty */}
        <a href="#beauty" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80"
              alt="Beauty"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Beauty
          </span>
        </a>

        {/* Sports */}
        <a href="#sports" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=300&q=80"
              alt="Sports"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Sports
          </span>
        </a>

        {/* Accessories */}
        <a href="#accessories" className="group flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-[#f6f1ec] p-5 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#8c6d53]/40 transition-all">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80"
              alt="Accessories"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="mt-3.5 text-sm font-medium text-stone-800 group-hover:text-[#8c6d53]">
            Accessories
          </span>
        </a>
      </div>
    </section>
  );
}