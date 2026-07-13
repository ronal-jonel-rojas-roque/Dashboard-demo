import Drawer from "./Drawer";

export default function ProductDrawer({ open, onClose, product }: any) {
  if (!product) return null;

  return (
    <Drawer open={open} onClose={onClose} title={product.title}>
      <div className="space-y-4">

        {/* IMAGE */}
        <div className="w-full h-48 bg-surface rounded-lg overflow-hidden border border-border">
          <img
            src={product.thumbnail}
            className="w-full h-full object-cover"
          />
        </div>

        {/* INFO */}
        <div>
          <p className="text-text-secondary text-sm">
            {product.category}
          </p>

          <h2 className="text-xl font-semibold text-text-primary">
            {product.title}
          </h2>

          <p className="text-lg text-primary font-bold mt-2">
            ${product.price}
          </p>
        </div>

        {/* EXTRA INFO */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="p-2 border border-border rounded-lg">
            Stock: {product.stock}
          </div>

          <div className="p-2 border border-border rounded-lg">
            Rating: {product.rating}
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-text-secondary text-sm">
          {product.description}
        </p>
      </div>
    </Drawer>
  );
}