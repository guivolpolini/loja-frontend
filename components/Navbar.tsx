'use client';
import Link from 'next/link';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../lib/cart';

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <Store size={24} className="text-indigo-600" />
          Loja Online
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/produtos" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
            Produtos
          </Link>
          <Link href="/carrinho" className="relative flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
