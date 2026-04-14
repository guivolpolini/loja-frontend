'use client';
import { useCart } from '../lib/cart';
import { Produto } from '../lib/api';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';

interface Props {
  produto: Produto;
  large?: boolean;
}

export default function AddToCartButton({ produto, large }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (produto.estoque === 0) return;
    addItem(produto);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={produto.estoque === 0}
      className={`w-full flex items-center justify-center gap-2 font-semibold rounded-xl transition-all
        ${large ? 'py-4 text-lg' : 'py-2.5 text-sm'}
        ${produto.estoque === 0
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
          : added
            ? 'bg-green-500 text-white'
            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-0.5 shadow-md hover:shadow-lg'
        }`}
    >
      {added ? <><Check size={18} /> Adicionado!</> : <><ShoppingCart size={18} /> Adicionar ao Carrinho</>}
    </button>
  );
}
