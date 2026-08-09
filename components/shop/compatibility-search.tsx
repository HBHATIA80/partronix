"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Smartphone, Cpu, Zap, ChevronRight, Loader2 } from "lucide-react";
import Fuse from "fuse.js";

interface SearchResult {
  id: string;
  name: string;
  slug: string;
  type: "product" | "model" | "category";
  image?: string;
  price?: number;
  brand?: string;
  category?: string;
  compatibleModels?: string[];
}

export function CompatibilitySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [models, setModels] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const debounceRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, modelRes, catRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/brands"),
        fetch("/api/categories"),
      ]);

      // Check if responses are JSON before parsing
      const contentType = prodRes.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        console.warn("API returned non-JSON response. Database may not be connected.");
        setDataLoaded(true);
        return;
      }

      const [products, brands, categories] = await Promise.all([
        prodRes.json().catch(() => []),
        modelRes.json().catch(() => []),
        catRes.json().catch(() => []),
      ]);

      setProducts(Array.isArray(products) ? products : []);
      setCategories(Array.isArray(categories) ? categories : []);

      const allModels: any[] = [];
      if (Array.isArray(brands)) {
        brands.forEach((brand: any) => {
          if (brand.models && Array.isArray(brand.models)) {
            brand.models.forEach((model: any) => {
              allModels.push({ ...model, brandName: brand.name });
            });
          }
        });
      }
      setModels(allModels);
      setDataLoaded(true);
    } catch (error) {
      console.error("Failed to load search data:", error);
      setDataLoaded(true);
    }
  };

  const performSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);

    const fuseOptions = {
      keys: ["name", "description", "sku", "compatibleModels"],
      threshold: 0.4,
      includeScore: true,
    };

    const productFuse = new Fuse(products, fuseOptions);
    const modelFuse = new Fuse(models, { keys: ["name", "brandName"], threshold: 0.3 });
    const categoryFuse = new Fuse(categories, { keys: ["name"], threshold: 0.3 });

    const productResults = productFuse.search(searchQuery).slice(0, 5).map((r) => ({
      ...r.item,
      type: "product" as const,
      price: Number(r.item.retailPrice),
    }));

    const modelResults = modelFuse.search(searchQuery).slice(0, 3).map((r) => ({
      ...r.item,
      type: "model" as const,
      brand: r.item.brandName,
    }));

    const categoryResults = categoryFuse.search(searchQuery).slice(0, 2).map((r) => ({
      ...r.item,
      type: "category" as const,
    }));

    setResults([...productResults, ...modelResults, ...categoryResults]);
    setIsLoading(false);
  }, [products, models, categories]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => performSearch(query), 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, performSearch]);

  const handleSelect = (result: SearchResult) => {
    setQuery("");
    setResults([]);
    setIsFocused(false);

    if (result.type === "product") {
      router.push(`/product/${result.slug}`);
    } else if (result.type === "model") {
      router.push(`/products?model=${result.id}`);
    } else if (result.type === "category") {
      router.push(`/products?category=${result.id}`);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "product": return <Cpu className="h-5 w-5 text-blue-500" />;
      case "model": return <Smartphone className="h-5 w-5 text-green-500" />;
      case "category": return <Zap className="h-5 w-5 text-amber-500" />;
      default: return <Search className="h-5 w-5" />;
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case "product": return "Part";
      case "model": return "Phone Model";
      case "category": return "Category";
      default: return "";
    }
  };

  return (
    <div className="relative w-full">
      {/* Search Input */}
      <div
        className={`relative flex items-center bg-white/10 backdrop-blur-xl border-2 rounded-2xl transition-all duration-300 ${
          isFocused
            ? "border-blue-400 shadow-2xl shadow-blue-500/20 bg-white/15"
            : "border-white/20 hover:border-white/40"
        }`}
      >
        <Search className="absolute left-5 h-6 w-6 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search by phone model (e.g. 'iPhone 13') or part name (e.g. 'Display')..."
          className="w-full h-16 pl-14 pr-14 bg-transparent text-white text-lg placeholder:text-slate-400 focus:outline-none rounded-2xl"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); inputRef.current?.focus(); }}
            className="absolute right-5 p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="h-5 w-5 text-slate-400" />
          </button>
        )}
        {isLoading && (
          <Loader2 className="absolute right-5 h-5 w-5 text-blue-400 animate-spin" />
        )}
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isFocused && (query.length >= 2 || results.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
          >
            {!dataLoaded ? (
              <div className="p-8 text-center text-slate-500">
                <Loader2 className="h-8 w-8 mx-auto mb-3 animate-spin" />
                <p>Loading data...</p>
              </div>
            ) : results.length === 0 && query.length >= 2 ? (
              <div className="p-8 text-center text-slate-500">
                <Search className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-lg font-medium">No results found</p>
                <p className="text-sm">Try searching for a different model or part</p>
              </div>
            ) : (
              <div className="max-h-[500px] overflow-y-auto">
                {/* Group by type */}
                {["product", "model", "category"].map((type) => {
                  const typeResults = results.filter((r) => r.type === type);
                  if (typeResults.length === 0) return null;

                  return (
                    <div key={type}>
                      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {type === "product" ? "Compatible Parts" : type === "model" ? "Phone Models" : "Categories"}
                        </span>
                      </div>
                      {typeResults.map((result) => (
                        <button
                          key={`${result.type}-${result.id}`}
                          onClick={() => handleSelect(result)}
                          className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                        >
                          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                            {getIcon(result.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm truncate">{result.name}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium">
                                {getLabel(result.type)}
                              </span>
                            </div>
                            {result.type === "product" && (
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-sm font-bold text-blue-600">
                                  Rs.{result.price}
                                </span>
                                {result.compatibleModels && result.compatibleModels.length > 0 && (
                                  <span className="text-xs text-slate-400 truncate">
                                    Fits: {result.compatibleModels.slice(0, 2).join(", ")}
                                    {result.compatibleModels.length > 2 && " +more"}
                                  </span>
                                )}
                              </div>
                            )}
                            {result.type === "model" && result.brand && (
                              <span className="text-xs text-slate-500">{result.brand}</span>
                            )}
                          </div>
                          <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quick Suggestions */}
            {query.length < 2 && (
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {["iPhone 13 Display", "Samsung Battery", "Redmi Charging Port", "OnePlus Camera", "Vivo Screen"].map((term) => (
                    <button
                      key={term}
                      onClick={() => { setQuery(term); performSearch(term); }}
                      className="px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
