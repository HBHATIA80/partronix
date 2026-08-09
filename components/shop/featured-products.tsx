"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { useSession } from "next-auth/react";
import { ShoppingCart, Star, Package } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  slug: string;
  images: string[];
  retailPrice: number | string;
  wholesalePrice: number | string;
  stock: number;
  category: { name: string };
  brand: { name: string };
  compatibleModels: string[];
}

export function FeaturedProducts({ products }: { products: Product[] }) {
  const { data: session } = useSession();
  const addItem = useCart((s) => s.addItem);

  const getPrice = (product: Product) => {
    if (session?.user?.userType === "WHOLESALE" && session?.user?.status === "APPROVED") {
      return Number(product.wholesalePrice);
    }
    return Number(product.retailPrice);
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0] || "",
      price: getPrice(product),
      stock: product.stock,
    });
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <Badge className="mb-4 px-4 py-1.5 bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
              <Star className="w-3.5 h-3.5 mr-1.5" />
              Featured
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              Trending Parts
            </h2>
          </div>
          <Link href="/products">
            <Button variant="outline" className="font-semibold">
              View All Products
            </Button>
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-24">
            <Package className="h-16 w-16 mx-auto mb-4 text-slate-300" />
            <h3 className="text-xl font-bold mb-2">No Featured Products Yet</h3>
            <p className="text-slate-500">Add products from the admin panel to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
              >
                {/* Image */}
                <Link href={`/product/${product.slug}`}>
                  <div className="relative aspect-square bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    {product.images[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <ShoppingCart className="h-12 w-12" />
                      </div>
                    )}
                    {product.stock < 10 && product.stock > 0 && (
                      <Badge className="absolute top-3 left-3 bg-amber-500 text-white">
                        Low Stock
                      </Badge>
                    )}
                    {product.stock === 0 && (
                      <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                </Link>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {product.category?.name}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {product.brand?.name}
                    </Badge>
                  </div>

                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  {product.compatibleModels.length > 0 && (
                    <p className="text-xs text-slate-500 mb-3 line-clamp-1">
                      Compatible: {product.compatibleModels.slice(0, 3).join(", ")}
                      {product.compatibleModels.length > 3 && " +more"}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {formatPrice(getPrice(product))}
                      </span>
                      {session?.user?.userType === "WHOLESALE" && session?.user?.status === "APPROVED" && (
                        <p className="text-xs text-green-600 font-medium">Wholesale Price</p>
                      )}
                    </div>
                    <Button
                      size="icon"
                      className="h-10 w-10 rounded-xl"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
