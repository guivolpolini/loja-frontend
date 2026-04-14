'use client';
import { useCart } from '../../lib/cart';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getImageUrl } from '../../lib/api';

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantidade, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Carrinho vazio</h2>
        <p className="text-gray-500 mb-8">Adicione produtos para continuar</p>
        <Link href="/produtos" className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-indigo-700 transition-colors">
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Meu Carrinho</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* ITENS */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ produto, quantidade }) => (
            <div key={produto.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 items-center">
              <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                {produto.imagem ? (
                  <img src={getImageUrl(produto.imagem)} alt={produto.nome} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag size={28} className="text-gray-300" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{produto.nome}</h3>
                <div className="text-indigo-600 font-bold">R$ {produto.preco.toFixed(2).replace('.', ',')}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantidade(produto.id, quantidade - 1)}
                  className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-semibold">{quantidade}</span>
                <button onClick={() => updateQuantidade(produto.id, quantidade + 1)}
                  className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <div className="text-gray-900 font-bold w-24 text-right">
                R$ {(produto.preco * quantidade).toFixed(2).replace('.', ',')}
              </div>
              <button onClick={() => removeItem(produto.id)}
                className="text-red-400 hover:text-red-600 transition-colors ml-2">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500 transition-colors mt-2">
            Limpar carrinho
          </button>
        </div>

        {/* RESUMO */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Resumo do pedido</h2>
          <div className="space-y-3 mb-6">
            {items.map(({ produto, quantidade }) => (
              <div key={produto.id} className="flex justify-between text-sm text-gray-600">
                <span>{produto.nome} x{quantidade}</span>
                <span>R$ {(produto.preco * quantidade).toFixed(2).replace('.', ',')}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 mb-6">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-indigo-600">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
          <Link href="/checkout"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-4 rounded-xl hover:bg-indigo-700 transition-colors">
            Finalizar Pedido <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
