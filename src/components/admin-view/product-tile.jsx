import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";

function AdminProductTile({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDelete,
}) {
  return (
    <Card className="group w-full max-w-sm mx-auto overflow-hidden rounded-[2rem] border-white/80 bg-white/90 shadow-sm shadow-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-300/70">
      <div>
        <div className="relative overflow-hidden bg-slate-100">
          <img
            src={product?.image}
            alt={product?.title}
            className="h-[280px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <CardContent className="p-5">
          <h2 className="mb-3 line-clamp-2 text-lg font-bold text-slate-950">
            {product?.title}
          </h2>
          <div className="flex justify-between items-center mb-2">
            <span
              className={`${product?.salePrice > 0 ? "line-through" : ""
                } text-lg font-semibold text-slate-500`}
            >
              ${product?.price}
            </span>
            {product?.salePrice > 0 ? (
              <span className="text-xl font-black text-slate-950">
                ${product?.salePrice}
              </span>
            ) : null}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center gap-3 px-5 pb-5">
          <Button
            variant="outline"
            className="flex-1 rounded-full border-slate-200 bg-white hover:bg-slate-50"
            onClick={() => {
              setOpenCreateProductsDialog(true);
              setCurrentEditedId(product?._id);
              setFormData(product);
            }}
          >
            Edit
          </Button>
          <Button
            className="flex-1 rounded-full bg-slate-950 hover:bg-slate-800"
            onClick={() => handleDelete(product?._id)}
          >
            Delete
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}

export default AdminProductTile;
