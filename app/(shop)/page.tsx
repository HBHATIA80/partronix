"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CompatibilitySearch } from "@/components/shop/compatibility-search";
import { CategoryGrid } from "@/components/shop/category-grid";
import { FeaturedProducts } from "@/components/shop/featured-products";
import { ArrowRight, Zap, Shield, Truck, Clock, Star, TrendingUp } from "lucide-react";

export default function HomePage() {
  const [homepageData, setHomepageData] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchHomepage();
    fetchProducts();
  }, []);

  const fetchHomepage = async () => {
    try {
      const res = await fetch("/api/admin/homepage");
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setHomepageData(data);
      }
    } catch (e) {
      console.log("Homepage data not available yet");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products?featured=true");
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.log("Products not available yet");
    }
  };

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-3xl" />

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-8 px-4 py-1.5 text-sm font-semibold bg-blue-500/20 text-blue-300 border-blue-500/30 backdrop-blur-sm">
                <Zap className="w-3.5 h-3.5 mr-1.5" />
                partronix.IN- India&apos;s fastest growing Mobile Spare Parts Marketplace
              </Badge>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight mb-6"
            >
              Find The Perfect{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Spare Part
              </span>{" "}
              For Every Phone
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
            >
              {homepageData?.promoSubtext || 
                "Premium quality displays, batteries, charging ports & more. Compatible with 10,000+ models. Wholesale & Retail."}
            </motion.p>

            {/* Compatibility Search */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="max-w-3xl mx-auto mb-12"
            >
              <CompatibilitySearch />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/products">
                <Button size="lg" className="h-14 px-8 text-lg font-bold bg-white text-slate-950 hover:bg-slate-100 shadow-2xl shadow-white/10 rounded-xl">
                  Browse All Parts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/register">
  <Button 
    size="lg" 
    className="h-14 px-8 text-lg font-bold border-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white rounded-xl backdrop-blur-sm"
  >
    Become a Wholesale Partner
  </Button>
</Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            >
              {[
                { value: "10,000+", label: "Phone Models" },
                { value: "50,000+", label: "Spare Parts" },
                { value: "5,000+", label: "Happy Customers" },
                { value: "99%", label: "Compatibility" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-white dark:bg-slate-950 border-b dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Genuine Quality", desc: "100% tested parts" },
              { icon: Truck, title: "Fast Delivery", desc: "Same day dispatch" },
              { icon: Clock, title: "24/7 Support", desc: "Always available" },
              { icon: TrendingUp, title: "Best Prices", desc: "Wholesale rates" },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <CategoryGrid />

      {/* FEATURED PRODUCTS */}
      <FeaturedProducts products={products} />

      {/* HOW IT WORKS */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-1.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
              Simple Process
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Get your spare parts in 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Search", desc: "Enter your phone model or part name in our compatibility search" },
              { step: "02", title: "Select", desc: "Browse compatible parts and add to cart with one click" },
              { step: "03", title: "Pay", desc: "Secure UPI payment with instant screenshot verification" },
              { step: "04", title: "Receive", desc: "Fast delivery with tracking to your doorstep" },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
                  <span className="text-2xl font-black text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full">
                    <ArrowRight className="h-6 w-6 text-slate-300 mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-1.5 bg-amber-500/20 text-amber-300 border-amber-500/30">
              <Star className="w-3.5 h-3.5 mr-1.5" />
              Customer Reviews
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Trusted by Repair Shops
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Rahul Sharma", role: "Repair Shop Owner", text: "Best wholesale prices I've found. The compatibility search saves me hours every day." },
              { name: "Priya Patel", role: "Mobile Dealer", text: "Quality is consistent and delivery is always on time. My go-to supplier for 2 years now." },
              { name: "Amit Kumar", role: "Technician", text: "The UPI payment system is so smooth. Parts arrive tested and ready to install." },
            ].map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Ready to Stock Up?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join 5,000+ repair professionals who trust partronix.IN for their spare parts needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg font-bold bg-white text-blue-700 hover:bg-slate-100 rounded-xl shadow-2xl">
                  Create Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              

<Link href="/products">
  <Button 
    size="lg" 
    className="h-14 px-8 text-lg font-bold border-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white rounded-xl backdrop-blur-sm"
  >
    Become a Wholesale Partner
  </Button>
</Link>


            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
