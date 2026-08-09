"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/hooks/use-cart";
import { useSession } from "next-auth/react";
import { ShoppingCart, Check, Truck, Shield, Package, ArrowLeft, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { data: session } = useSession();
  const addItem = useCart((s) => s.addItem);
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    const res = await fetch(`/api/products?search=${slug}`);
    const data = await res.json();
    const found = data.find((p: any) => p.slug === slug);
    setProduct(found);
  };

  const getPrice = () => {
    if (!product) return 0;
    if (session?.user?.userType === "WHOLESALE" && session?.user?.status === "APPROVED") {
      return Number(product.wholesalePrice);
    }
    return Number(product.retailPrice);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0] || "",
      price: getPrice(),
      stock: product.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <Package className="h-16 w-16 mx-auto mb-4 text-slate-300" />
          <p className="text-lg font-medium text-slate-400">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        <Link href="/products">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="relative aspect-square bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
              {product.images[selectedImage] ? (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <Package className="h-24 w-24" />
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? "border-blue-500 shadow-lg" : "border-slate-200"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge>{product.category?.name}</Badge>
                <Badge variant="outline">{product.brand?.name}</Badge>
                {product.stock < 10 && product.stock > 0 && (
                  <Badge variant="warning">Low Stock: {product.stock}</Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
                {product.name}
              </h1>
              <p className="text-sm text-slate-500">SKU: {product.sku}</p>
            </div>

            {/* Price */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                  {formatPrice(getPrice())}
                </span>
                {session?.user?.userType === "WHOLESALE" && session?.user?.status === "APPROVED" && (
                  <Badge variant="success" className="text-sm">Wholesale Price</Badge>
                )}
              </div>
              {session?.user?.userType === "WHOLESALE" && session?.user?.status !== "APPROVED" && (
                <p className="text-sm text-amber-600">
                  Your wholesale account is pending approval. Showing retail price.
                </p>
              )}
            </div>

            {/* Compatibility */}
            {product.compatibleModels.length > 0 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <Check className="h-5 w-5 text-blue-600" />
                  Compatible Models
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.compatibleModels.map((model: string) => (
                    <Badge key={model} variant="secondary" className="text-sm">
                      {model}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                <button
                  className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span className="px-4 py-3 font-bold min-w-[3rem] text-center">{quantity}</span>
                <button
                  className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  +
                </button>
              </div>
              <Button
                size="lg"
                className="flex-1 h-14 text-lg font-bold"
                variant={added ? "success" : "gradient"}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {added ? (
                  <><Check className="mr-2 h-5 w-5" /> Added to Cart</>
                ) : (
                  <><ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart</>
                )}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Shield, label: "Genuine Quality" },
                { icon: Truck, label: "Fast Shipping" },
                { icon: Star, label: "Tested & Verified" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <item.icon className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <p className="text-xs font-semibold">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="description" className="flex-1">Description</TabsTrigger>
                <TabsTrigger value="specs" className="flex-1">Specifications</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="specs" className="mt-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">SKU</span>
                    <span className="font-semibold">{product.sku}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">Brand</span>
                    <span className="font-semibold">{product.brand?.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">Category</span>
                    <span className="font-semibold">{product.category?.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">Stock</span>
                    <span className="font-semibold">{product.stock} units</span>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
