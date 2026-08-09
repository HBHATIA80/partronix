import Link from "next/link";
import { Smartphone, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black text-white">partronix.IN</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium mobile spare parts for every model. Wholesale and retail solutions for repair shops and individuals.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/orders" className="hover:text-white transition-colors">My Orders</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><span className="hover:text-white transition-colors cursor-pointer">Displays</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Batteries</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Charging Ports</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Cameras</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-blue-500" />
                +91 9996609399
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-blue-500" />
                support@partronix.in
              </li>
              <li className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-blue-500" />
                Delhi, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          © 2026 partronix.IN. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
