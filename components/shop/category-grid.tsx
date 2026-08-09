"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Battery, Camera, Cpu, Zap, Speaker, Wifi, HardDrive } from "lucide-react";

const iconMap: Record<string, any> = {
  display: Smartphone,
  battery: Battery,
  camera: Camera,
  "charging-port": Cpu,
  motherboard: HardDrive,
  speaker: Speaker,
  "back-glass": Zap,
  "wifi-antenna": Wifi,
};

export function CategoryGrid() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => {
        const ct = res.headers.get("content-type");
        if (ct && ct.includes("application/json")) return res.json();
        return [];
      })
      .then((data) => {
        setCategories(Array.isArray(data) ? data.slice(0, 8) : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-slate-900 dark:text-white">
            Every Part You Need
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto mb-12">
            {[1,2,3,4,5,6,7,8].map((i) => (
              <div key={i} className="h-32 bg-slate-100 dark:bg-slate-900 rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 px-4 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full font-semibold text-sm">
            Browse by Category
          </Badge>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
            Every Part You Need
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From displays to motherboards, find genuine spare parts for every repair
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {categories.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-400">
              <p>Categories will appear once you add them from the admin panel.</p>
            </div>
          ) : (
            categories.map((category, idx) => {
              const Icon = iconMap[category.slug] || Cpu;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    href={`/products?category=${category.id}`}
                    className="group block rounded-xl border border-transparent bg-slate-50 dark:bg-slate-900 p-6 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-shadow hover:shadow-xl hover:shadow-blue-500/20"
                  >
                    <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg transition-transform group-hover:scale-105">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-center text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-center text-slate-500 dark:text-slate-400">
                      {category.subCategories?.length || 0} subcategories
                    </p>
                  </Link>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}