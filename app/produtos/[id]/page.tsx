import { getProduto, getImageUrl } from '../../../lib/api';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import AddToCartButton from '../../../components/AddToCartButton';

export default async function ProdutoPage({ params }: { params: { id: string } }) {
  const produto = await getProduto(parseInt(params.id));

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/produtos" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft size={18} /> Voltar aos produtos
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* IMAGEM */}
        <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden">
          {produto.imagem ? (
            <img src={getImageUrl(produto.imagem)} alt={produto.nome} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingBag size={80} className="text-gray-300" />
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="flex flex-col justify-center">
          {produto.categoria && (
            <span className="text-indigo-600 font-medium text-sm mb-2">{produto.categoria.nome}</span>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{produto.nome}</h1>
          {produto.descricao && (
            <p className="text-gray-600 text-lg mb-6">{produto.descricao}</p>
          )}
          <div className="text-4xl font-bold text-indigo-600 mb-6">
            R$ {produto.preco.toFixed(2).replace('.', ',')}
          </div>
          <div className={`text-sm font-medium mb-6 ${produto.estoque > 0 ? 'text-green-500' : 'text-red-400'}`}>
            {produto.estoque > 0 ? `✓ ${produto.estoque} unidades em estoque` : '✗ Produto sem estoque'}
          </div>
          <AddToCartButton produto={produto} large />
        </div>
      </div>
    </div>
  );
}
