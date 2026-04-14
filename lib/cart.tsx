'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Produto } from './api';

export interface CartItem {
  produto: Produto;
  quantidade: number;
}

interface CartContext {
  items: CartItem[];
  addItem: (produto: Produto, quantidade?: number) => void;
  removeItem: (produto_id: number) => void;
  updateQuantidade: (produto_id: number, quantidade: number) => void;
  clearCart: () => void;
  total: number;
  totalItems: number;
}

const CartCtx = createContext<CartContext>({} as CartContext);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (produto: Produto, quantidade = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.produto.id === produto.id);
      if (existing) {
        return prev.map(i => i.produto.id === produto.id
          ? { ...i, quantidade: i.quantidade + quantidade }
          : i);
      }
      return [...prev, { produto, quantidade }];
    });
  };

  const removeItem = (produto_id: number) => {
    setItems(prev => prev.filter(i => i.produto.id !== produto_id));
  };

  const updateQuantidade = (produto_id: number, quantidade: number) => {
    if (quantidade <= 0) { removeItem(produto_id); return; }
    setItems(prev => prev.map(i => i.produto.id === produto_id ? { ...i, quantidade } : i));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((acc, i) => acc + i.produto.preco * i.quantidade, 0);
  const totalItems = items.reduce((acc, i) => acc + i.quantidade, 0);

  return (
    <CartCtx.Provider value={{ items, addItem, removeItem, updateQuantidade, clearCart, total, totalItems }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
