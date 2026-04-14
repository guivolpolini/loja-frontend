import Link from 'next/link';
import { getProdutos, getCategorias, getImageUrl } from '../lib/api';
import { ShoppingBag, Truck, Shield, Star } from 'lucide-react';

export default async function Home() {
  const [produtos, categorias] = await Promise.all([getProdutos(), getCategorias()]);
  const destaques = produtos.slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Os melhores produtos<br />estão aqui 🛍️
          </h1>
          <p className="text-xl text-indigo-100 mb-8">
            Descubra nossa seleção exclusiva com os melhores preços e entrega rápida.
          </p>
          <Link href="/produtos"
            className="inline-block bg-white text-indigo-600 font-bold px-8 py-4 rounded-full text-lg hover:shadow-xl transition-all hover:-translate-y-1">
            Ver todos os produtos →
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8">
          {[
            { icon: Truck, title: 'Frete Rápido', desc: 'Entrega em todo o Brasil' },
            { icon: Shield, title: 'Compra Segura', desc: 'Pagamento protegido' },
            { icon: Star, title: 'Qualidade', desc: 'Produtos selecionados' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Icon size={24} className="text-indigo-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">{title}</div>
                <div className="text-sm text-gray-500">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIAS */}
      {categorias.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Categorias</h2>
            <div className="flex gap-3 flex-wrap">
              <Link href="/produtos"
                className="px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors">
                Todos
              </Link>
              {categorias.map(cat => (
                <Link key={cat.id} href={`/produtos?categoria=${cat.id}`}
                  className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-full font-medium hover:border-indigo-400 hover:text-indigo-600 transition-colors">
                  {cat.nome}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DESTAQUES */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Destaques</h2>
            <Link href="/produtos" className="text-indigo-600 font-medium hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {destaques.map(produto => (
              <Link key={produto.id} href={`/produtos/${produto.id}`}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  {produto.imagem ? (
                    <img src={getImageUrl(produto.imagem)} alt={produto.nome}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl">
                      <ShoppingBag size={48} className="text-gray-300" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 truncate">{produto.nome}</h3>
                  <div className="text-indigo-600 font-bold mt-1">
                    R$ {produto.preco.toFixed(2).replace('.', ',')}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}