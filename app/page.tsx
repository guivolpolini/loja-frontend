import Link from 'next/link';
import { getProdutos, getCategorias, getImageUrl } from '../lib/api';
import { ShoppingBag, Truck, Shield, Zap, ArrowRight } from 'lucide-react';

export default async function Home() {
  const [produtos, categorias] = await Promise.all([getProdutos(), getCategorias()]);
  const destaques = produtos.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#0c0c0e]">

      {/* HERO */}
      <section className="relative overflow-hidden min-h-[92vh] flex items-center">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/15 blur-[120px]" />
          <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[80px]" />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/60 text-sm font-medium">Novos produtos toda semana</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
              TUDO QUE<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
                VOCÊ QUER
              </span><br />
              ESTÁ AQUI
            </h1>

            <p className="text-white/50 text-xl mb-12 max-w-lg leading-relaxed">
              Descubra produtos incríveis com os melhores preços e entrega rápida para todo o Brasil.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/produtos"
                className="group inline-flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-2xl text-lg hover:bg-white/90 transition-all hover:gap-4">
                Explorar produtos
                <ArrowRight size={20} className="transition-all" />
              </Link>
              <Link href="/produtos"
                className="inline-flex items-center gap-2 text-white/60 hover:text-white font-medium transition-colors px-4 py-4">
                Ver categorias →
              </Link>
            </div>
          </div>

          {/* Floating stats */}
          <div className="absolute bottom-12 right-6 hidden lg:flex gap-4">
            {[
              { num: '500+', label: 'Produtos' },
              { num: '10k+', label: 'Clientes' },
              { num: '4.9★', label: 'Avaliação' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                <div className="text-2xl font-black text-white">{num}</div>
                <div className="text-white/40 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: 'Frete Rápido', desc: 'Entrega para todo o Brasil com rastreamento em tempo real', color: 'from-violet-500 to-fuchsia-500' },
            { icon: Shield, title: 'Compra Segura', desc: 'Pagamento 100% protegido e criptografado', color: 'from-cyan-500 to-blue-500' },
            { icon: Zap, title: 'Qualidade', desc: 'Produtos selecionados com garantia de satisfação', color: 'from-amber-500 to-orange-500' },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="group relative bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 hover:bg-white/[0.06] transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <Icon size={24} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
              <p className="text-white/40 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIAS */}
      {categorias.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">Explorar</p>
                <h2 className="text-4xl font-black text-white">Categorias</h2>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/produtos"
                className="px-6 py-3 bg-violet-500 text-white rounded-full font-semibold hover:bg-violet-400 transition-colors text-sm">
                ✦ Todos
              </Link>
              {categorias.map((cat, i) => (
                <Link key={cat.id} href={`/produtos?categoria=${cat.id}`}
                  className="px-6 py-3 bg-white/5 border border-white/10 text-white/70 rounded-full font-semibold hover:bg-white/10 hover:text-white hover:border-white/20 transition-all text-sm">
                  {cat.nome}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PRODUTOS DESTAQUES */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-fuchsia-400 text-sm font-semibold uppercase tracking-widest mb-2">Selecionados</p>
              <h2 className="text-4xl font-black text-white">Destaques</h2>
            </div>
            <Link href="/produtos" className="text-white/40 hover:text-white font-medium transition-colors flex items-center gap-2 text-sm">
              Ver todos <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {destaques.map((produto, i) => (
              <Link key={produto.id} href={`/produtos/${produto.id}`}
                className="group relative bg-white/[0.03] border border-white/[0.06] rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-1">
                {/* Product image */}
                <div className="aspect-square bg-white/5 relative overflow-hidden">
                  {produto.imagem ? (
                    <img src={getImageUrl(produto.imagem)} alt={produto.nome}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag size={48} className="text-white/10 group-hover:text-white/20 transition-colors" />
                    </div>
                  )}
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {i === 0 && (
                    <div className="absolute top-4 left-4 bg-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      DESTAQUE
                    </div>
                  )}
                </div>

                {/* Product info */}
                <div className="p-5">
                  {produto.categoria && (
                    <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-1">{produto.categoria.nome}</p>
                  )}
                  <h3 className="text-white font-bold text-lg leading-tight mb-3 truncate">{produto.nome}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                      R$ {produto.preco.toFixed(2).replace('.', ',')}
                    </span>
                    <div className={`text-xs font-medium px-2 py-1 rounded-full ${produto.estoque > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                      {produto.estoque > 0 ? 'Em estoque' : 'Esgotado'}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border border-violet-500/20 rounded-3xl p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Pronto para<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">comprar?</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-md mx-auto">
              Explore nossa coleção completa e encontre exatamente o que você procura.
            </p>
            <Link href="/produtos"
              className="inline-flex items-center gap-3 bg-white text-black font-bold px-10 py-5 rounded-2xl text-lg hover:bg-white/90 transition-all hover:gap-4">
              Ver todos os produtos <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
