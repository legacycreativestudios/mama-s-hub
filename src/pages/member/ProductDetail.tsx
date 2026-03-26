import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import TopBar from "@/components/dashboard/TopBar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useCart } from "@/context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const { addItem, isCartOpen } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-black text-slate-800">Product Not Found</h2>
          <Button onClick={() => navigate("/shop")} variant="outline">Back to Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-[#FAFAFA] font-sans">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 pb-52 h-full overflow-y-auto px-6 lg:px-12 text-neutral-900">
            <div className="max-w-7xl mx-auto py-4 lg:py-8">
              {/* Desktop Back Button */}
              <button
                onClick={() => navigate("/shop")}
                className="hidden lg:flex items-center gap-2 text-slate-400 hover:text-brand-pink transition-colors group mb-6"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Back</span>
              </button>

              <div className="lg:grid lg:grid-cols-2 lg:gap-24 lg:items-start">

                {/* Left Column: Featured Image */}
                <div className="order-1 lg:order-1 mb-6 lg:mb-0 animate-in fade-in slide-in-from-left-4 duration-1000 ease-out">
                  <div className="aspect-square lg:aspect-square overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-sm relative sticky top-8">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />

                    {/* Subtle Floating Badge */}
                    <div className="absolute top-8 right-8 bg-white/40 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/50 border-t-white/80">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Edition 1.0</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Details & Actions */}
                <div className="order-2 lg:order-2 space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-right-4 duration-1000 ease-out">
                  {/* Product Header */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.25em] text-brand-pink">
                      <span>{product.merchant}</span>
                      <span className="w-1 h-1 rounded-full bg-brand-pink/20" />
                      <span className="text-slate-400">{product.category}</span>
                    </div>

                    <div className="space-y-1">
                      <h1 className="text-2xl lg:text-3xl font-bold tracking-tight leading-[1.1] text-slate-950">
                        {product.name}
                      </h1>
                      <div className="text-xl lg:text-2xl font-light text-slate-400">
                        {/* Using span for the symbol to keep weight light */}
                        <span className="font-normal mr-1 text-slate-200">₦</span>{product.price.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="max-w-md">
                    <p className="text-sm lg:text-[15px] text-slate-600 leading-relaxed font-normal">
                      {product.description}
                    </p>
                  </div>

                  {/* High-Density Info Rows */}
                  <div className="space-y-6">
                    {/* Highlights Row */}
                    <div className="space-y-3">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 border-b border-slate-100 pb-1.5">
                        Highlights
                      </h3>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
                        {product.features.map((feature, i) => (
                          <div key={i} className="flex flex-col gap-1.5 group">
                            <div className="w-1 h-1 rounded-full bg-brand-pink/40" />
                            <span className="text-[11px] lg:text-[12px] text-slate-600 font-medium leading-tight group-hover:text-slate-900 transition-colors">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical Specs Row */}
                    <div className="space-y-3">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 border-b border-slate-100 pb-1.5">
                        Details
                      </h3>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
                        {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                          <div key={key} className="space-y-1 group">
                            <span className="block text-[8px] font-black uppercase tracking-widest text-slate-300 group-hover:text-brand-pink transition-colors">
                              {key}
                            </span>
                            <span className="text-[10px] lg:text-[11px] font-bold text-slate-800 tracking-tight">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action - Desktop only */}
                  <div className="hidden lg:block">
                    <Button
                      onClick={() => addItem(product)}
                      className="w-full max-w-sm h-14 bg-slate-950 hover:bg-slate-800 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all active:scale-[0.98] group"
                    >
                      <ShoppingCart className="w-5 h-5 mr-3 transition-transform group-hover:scale-110" />
                      Add to basket
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <BottomTabBar />

          {/* Mobile Sticky Add to Cart */}
          {!isCartOpen && (
            <div className="lg:hidden fixed bottom-16 left-0 right-0 p-4 z-[70] bg-white/60 backdrop-blur-xl border-t border-slate-100/50">
              <Button
                onClick={() => addItem(product)}
                className="w-full h-14 bg-slate-950 hover:bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl active:scale-[0.98]"
              >
                <ShoppingCart className="w-5 h-5 mr-3" />
                Add to basket
              </Button>
            </div>
          )}
        </div>
      </div>
    </SidebarProvider>
  );
};

export default ProductDetail;
