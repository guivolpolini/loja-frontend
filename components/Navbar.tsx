'use client';
import Link from 'next/link';
import { ShoppingCart, Store, Search } from 'lucide-react';
import { useCart } from '../lib/cart';
import { useState } from 'react';

export default function Navbar() {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 20));
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-black text-xl text-white">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Store size={16} className="text-white" />
          </div>
          LOJA<span className="text-violet-400">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white/60 hover:text-white font-medium transition-colors text-sm">
            Home
          </Link>
          <Link href="/produtos" className="text-white/60 hover:text-white font-medium transition-colors text-sm">
            Produtos
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/carrinho" className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all">
            <ShoppingCart size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-violet-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold border-2 border-black">
                {totalItems}
              </span>
            )}
          </Link>
          <Link href="/produtos"
            className="hidden md:inline-flex items-center gap-2 bg-white text-black font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-white/90 transition-all">
            Comprar agora
          </Link>
        </div>
      </div>
    </nav>
  );
}
