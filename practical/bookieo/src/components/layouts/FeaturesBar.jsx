import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";

export default function FeaturesBar() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-14">
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Feature 1 */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#f6f1ec] flex items-center justify-center text-[#8c6d53] shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Free Shipping
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">On orders over $50</p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#f6f1ec] flex items-center justify-center text-[#8c6d53] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Secure Payment
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">100% secure payment</p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#f6f1ec] flex items-center justify-center text-[#8c6d53] shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Easy Returns
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              30 days return policy
            </p>
          </div>
        </div>

        {/* Feature 4 */}
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#f6f1ec] flex items-center justify-center text-[#8c6d53] shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              24/7 Support
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">Dedicated support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
