import { Link } from "react-router-dom";
import { Product } from "@/data/products";

const ProductCard = ({ id, name, price, merchant, image }: Product) => {
  return (
    <Link to={`/shop/${id}`} className="group cursor-pointer space-y-3 lg:space-y-4 block">
      <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </div>

      <div className="space-y-1 px-1">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-1 lg:gap-4">
          <h3 className="text-[13px] lg:text-[14px] font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
            {name}
          </h3>
          <p className="text-[13px] lg:text-[14px] font-black text-slate-900">
            ₦{price.toLocaleString()}
          </p>
        </div>
        <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
          {merchant}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
