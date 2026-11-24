import { ShoppingBag } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#f4eee8] pt-16 pb-10 border-t border-stone-200/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-200">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#8c6d53] flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-stone-900 tracking-tight">
                ShopMate
              </span>
            </a>
            <p className="text-xs text-stone-500 leading-relaxed max-w-xs">
              Your one-stop shop for quality products at the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-stone-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-stone-500">
              <li>
                <a
                  href="#home"
                  className="hover:text-stone-900 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#shop"
                  className="hover:text-stone-900 transition-colors"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="hover:text-stone-900 transition-colors"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="#deals"
                  className="hover:text-stone-900 transition-colors"
                >
                  Deals
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-stone-900">
              Customer Service
            </h4>
            <ul className="space-y-2 text-xs text-stone-500">
              <li>
                <a
                  href="#track"
                  className="hover:text-stone-900 transition-colors"
                >
                  Track Order
                </a>
              </li>
              <li>
                <a
                  href="#returns"
                  className="hover:text-stone-900 transition-colors"
                >
                  Returns &amp; Refunds
                </a>
              </li>
              <li>
                <a
                  href="#shipping"
                  className="hover:text-stone-900 transition-colors"
                >
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-stone-900 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold text-stone-900">
              Subscribe to our newsletter
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              Get the latest updates on new products and upcoming sales.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 pt-1"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#8c6d53]"
              />
              <button
                type="submit"
                className="bg-[#8c6d53] hover:bg-[#775b44] text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center">
          <p className="text-xs text-stone-500">
            &copy; 2025 ShopMate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
