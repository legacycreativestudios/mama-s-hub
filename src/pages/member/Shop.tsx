import { useState } from "react";
import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import ShopHeader from "@/components/dashboard/ShopHeader";
import CategoryFilter from "@/components/dashboard/CategoryFilter";
import ProductGrid from "@/components/dashboard/ProductGrid";
import ShopEmptyState from "@/components/dashboard/ShopEmptyState";
import { products } from "@/data/products";

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-[#FAFAFA]">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 pb-[80px] lg:pb-12 h-full overflow-y-auto px-6 lg:px-8 text-neutral-900">
            <div className="max-w-4xl mx-auto py-6 lg:py-12 space-y-8 lg:space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
              <ShopHeader />
              <CategoryFilter 
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
              
              {filteredProducts.length > 0 ? (
                <ProductGrid products={filteredProducts} />
              ) : (
                <ShopEmptyState onReset={() => setActiveCategory("All")} />
              )}
            </div>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Shop;
