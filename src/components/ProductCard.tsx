import { useState } from "react";
import { formatPrice } from "../utils/formatPrice";

type Variant = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  priceCents: number;
  imageUrl: string;
  variants: Variant[];
  inStock: boolean;
};

export default function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart?: (product: Product, variant?: Variant) => void;
}) {
  const hasMultipleVariants = product.variants && product.variants.length > 1;
  const [selectedVariantId, setSelectedVariantId] = useState(
    hasMultipleVariants ? product.variants[0].id : product.variants?.[0]?.id
  );

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        {!product.inStock && (
          <div className="absolute left-3 top-3 z-10 rounded-full bg-gray-900/80 px-3 py-1 text-xs font-medium text-white">
            Out of stock
          </div>
        )}
        <img
          src={product.imageUrl}
          alt={product.name}
          className={`h-full w-full object-${product.id === "sku-local-003" ? "contain" : "cover"} transition duration-300 group-hover:scale-[1.03] bg-white p-4`}
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <header className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-base font-semibold text-gray-900 sm:text-lg">
            {product.name}
          </h3>
          <div className="shrink-0 text-right text-base font-bold text-gray-900 sm:text-lg">
            {formatPrice(product.priceCents)}
          </div>
        </header>

        {product.variants?.length ? (
          hasMultipleVariants ? (
            <div className="flex items-center gap-2">
              <label htmlFor={`variant-${product.id}`} className="text-sm text-gray-600">
                Variant
              </label>
              <select
                id={`variant-${product.id}`}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                value={selectedVariantId}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                aria-label="Choose variant"
                disabled={!product.inStock}
              >
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="text-sm text-gray-600">
              Variant: <span className="font-medium text-gray-900">{product.variants[0].name}</span>
            </div>
          )
        ) : null}

        <div className="mt-auto">
          {product.inStock ? (
            <button
              type="button"
              onClick={() => onAddToCart?.(product, selectedVariant)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add to cart
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600"
            >
              Out of stock
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
