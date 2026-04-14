import { getProdutos, getCategorias, getImageUrl } from '../../lib/api';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import AddToCartButton from '../../components/AddToCartButton';

export default async function ProdutosPage({ searchParams }: { searchParams: { categoria?: string } }) {
  const categoriaId = searchParams.categoria ? parseInt(searchParams.categoria) : undefined;
  const [produtos, categorias] = await Promise.all([getProdutos(categoriaId), getCategorias()]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Produtos</h1>

      {/* FILTROS */}
      <div className="flex gap-3 flex-wrap mb-10">
        <Link href="/produtos"
          className={`px-5 py-2 rounded-full font-medium transition-colors ${!categoriaId ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:border-indigo-400'}`}>
          Todos
        </Link>
        {categorias.map(cat => (
          <Link key={cat.id} href={`/produtos?categoria=${cat.id}`}
            className={`px-5 py-2 rounded-full font-medium transition-colors ${categoriaId === cat.id ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:border-indigo-400'}`}>
            {cat.nome}
          </Link>
        ))}
      </div>

      {/* GRID */}
      {produtos.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
          <p>Nenhum produto encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produtos.map(produto => (
            <div key={produto.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
              <Link href={`/produtos/${produto.id}`}>
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  {produto.imagem ? (
                    <img src={getImageUrl(produto.imagem)} alt={produto.nome}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag size={48} className="text-gray-300" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 truncate">{produto.nome}</h3>
                  {produto.categoria && <p className="text-xs text-gray-400 mt-0.5">{produto.categoria.nome}</p>}
                  <div className="text-indigo-600 font-bold text-lg mt-2">
                    R$ {produto.preco.toFixed(2).replace('.', ',')}
                  </div>
                  <div className={`text-xs mt-1 ${produto.estoque > 0 ? 'text-green-500' : 'text-red-400'}`}>
                    {produto.estoque > 0 ? `${produto.estoque} em estoque` : 'Sem estoque'}
                  </div>
                </div>
              </Link>
              <div className="px-4 pb-4">
                <AddToCartButton produto={produto} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
