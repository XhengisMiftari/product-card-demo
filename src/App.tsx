import ProductCard from "./components/ProductCard";
import image1 from "./assets/image1.jpg";
import image2 from "./assets/image2.jpg";
import image3 from "./assets/image3.jpg";

export default function App() {
  const demoProducts = [
    {
      id: "sku-local-001",
      name: "Local Product Image 1",
      priceCents: 1999,
      imageUrl: image1,
      variants: [{ id: "std", name: "Standard" }],
      inStock: true,
    },
    {
      id: "sku-local-002",
      name: "Local Product Image 2",
      priceCents: 2999,
      imageUrl: image2,
      variants: [{ id: "std", name: "Standard" }],
      inStock: true,
    },
    {
      id: "sku-local-003",
      name: "Local Product Image 3",
      priceCents: 3999,
      imageUrl: image3,
      variants: [{ id: "std", name: "Standard" }],
      inStock: false,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl p-6 sm:p-8">
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        Product List
      </h1>
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demoProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={(product, variant) => {
              alert(`Added to cart: ${product.name}${variant ? ` – ${variant.name}` : ""}`);
            }}
          />
        ))}
      </section>
    </main>
  );
}
