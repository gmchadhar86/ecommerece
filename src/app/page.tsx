import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ProductCard from "@/components/productCard"; // file name changed to lowercase to avoid casing issues

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* --- BEAUTIFUL HEADER --- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black text-black tracking-tighter">
            PAK<span className="text-green-600">STORE</span>
          </Link>
          <Link
            href="/add-product"
            className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition"
          >
            + Add Product
          </Link>
        </nav>
      </header>

      <main className="flex-grow bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10 lg:grid lg:grid-cols-12 lg:gap-12">
          
          {/* LEFT SIDE: PRODUCTS SECTION (8 Columns) */}
          <section className="lg:col-span-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Arrivals</h2>
            
            {products.length === 0 ? (
              <div className="bg-white border-2 border-dashed rounded-3xl p-20 text-center text-gray-400">
                <p className="text-xl">No products in stock yet! 📦</p>
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2">
                {products.map((item) => (
                  // WE PASS 'item' AS THE PRODUCT PROP
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            )}
          </section>

          {/* RIGHT SIDE: ADVERTISEMENT SIDEBAR (4 Columns) */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              {/* Main Ad */}
              <div className="bg-green-600 rounded-3xl p-8 text-white relative overflow-hidden">
                <p className="text-xs font-bold bg-white/20 inline-block px-2 py-1 rounded">LIMITED OFFER</p>
                <h3 className="text-3xl font-bold mt-4">Free Shipping across Pakistan! 🇵🇰</h3>
                <p className="mt-2 text-green-100">On all orders above $50. Shop now and save big.</p>
                <div className="mt-8 h-24 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                   <span className="text-sm font-mono tracking-widest">CODE: PAK2026</span>
                </div>
              </div>

              {/* Smaller Ad */}
              <div className="bg-gray-900 rounded-3xl p-6 text-white text-center">
                <p className="text-gray-400 text-sm">Follow us for updates</p>
                <div className="flex justify-center gap-4 mt-3">
                  <span className="text-2xl cursor-pointer">📸</span>
                  <span className="text-2xl cursor-pointer">📘</span>
                  <span className="text-2xl cursor-pointer">🐦</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* --- MODERN FOOTER --- */}
      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-900 font-bold">PAK STORE</p>
          <p className="text-gray-500 text-sm mt-2">The best e-commerce experience in Pakistan.</p>
          <div className="mt-6 text-xs text-gray-400">
            © 2026 My Store | Built with Next.js + Prisma + Neon
          </div>
        </div>
      </footer>
    </div>
  );
}