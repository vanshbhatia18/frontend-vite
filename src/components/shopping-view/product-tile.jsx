import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { brandOptionsMap, categoryOptionsMap } from "@/config";
import { Badge } from "../ui/badge";
import { ShoppingBag } from "lucide-react";

function ShoppingProductTile({
  product,
  handleGetProductDetails,
  handleAddtoCart,
}) {
  const displayPrice = product?.salePrice > 0 ? product?.salePrice : product?.price;

  return (
    <Card
      onClick={() => handleGetProductDetails(product._id)}
      className="group flex h-full min-h-[390px] w-full cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border-white/80 bg-white/95 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
    >
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50 p-5">
        <img
          src={product?.image}
          alt={product?.title}
          className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-110"
        />
        {product?.totalStock === 0 ? (
          <Badge className="absolute left-4 top-4 rounded-full border-0 bg-red-500 px-3 py-1 text-xs shadow-lg">
            Sold out
          </Badge>
        ) : product?.totalStock < 10 ? (
          <Badge className="absolute left-4 top-4 rounded-full border-0 bg-amber-500 px-3 py-1 text-xs shadow-lg">
            {`${product?.totalStock} left`}
          </Badge>
        ) : product?.salePrice > 0 ? (
          <Badge className="absolute left-4 top-4 rounded-full border-0 bg-emerald-500 px-3 py-1 text-xs shadow-lg">
            Sale
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          <span>{categoryOptionsMap[product?.category]}</span>
          <span>{brandOptionsMap[product?.brand]}</span>
        </div>
        <h2 className="line-clamp-2 min-h-[3rem] text-base font-bold leading-snug text-slate-950 transition group-hover:text-primary">
          {product?.title}
        </h2>

        <div className="mt-4 flex items-end gap-2">
          <span className="text-2xl font-black text-slate-950">${displayPrice}</span>
          {product?.salePrice > 0 && (
            <span className="pb-1 text-sm font-semibold text-slate-400 line-through">
              ${product?.price}
            </span>
          )}
        </div>
      </div>

      <div className="px-5 pb-5">
        {product?.totalStock === 0 ? (
          <Button className="h-11 w-full cursor-not-allowed rounded-full bg-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-200">
            Out of Stock
          </Button>
        ) : (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAddtoCart(product?._id, product?.totalStock);
            }}
            className="h-11 w-full rounded-full bg-slate-950 text-sm font-bold shadow-lg shadow-slate-950/20 transition hover:bg-primary hover:shadow-primary/30"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        )}
      </div>
    </Card>
  );
}

export default ShoppingProductTile;
