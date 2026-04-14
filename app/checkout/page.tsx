
'use client';
import { useState } from 'react';
import { useCart } from '../../lib/cart';
import { criarCliente, criarPedido, criarPagamento, calcularFrete, buscarCep } from '../../lib/api';
import { ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import Link from 'next/link';
 
export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState('');
 
  const [form, setForm] = useState({
    nome: '', email: '', telefone: '',
    cep: '', numero: '', complemento: '',
    logradouro: '', bairro: '', cidade: '', estado: '',
    freteOpcao: 'PAC', freteValor: 0, fretePrazo: 0,
  });
 
  const [freteOpcoes, setFreteOpcoes] = useState<any[]>([]);
 
  const set = (key: string, value: string | number) => setForm(f => ({ ...f, [key]: value }));
 
  const buscarEndereco = async () => {
    if (form.cep.length < 8) return;
    setLoading(true);
    try {
      const data = await buscarCep(form.cep.replace('-', ''));
      if (data.logradouro) {
        set('logradouro', data.logradouro);
        set('bairro', data.bairro);
        set('cidade', data.cidade);
        set('estado', data.estado);
      }
      const frete = await calcularFrete(form.cep);
      if (frete.opcoes_frete) {
        setFreteOpcoes(frete.opcoes_frete);
        set('freteValor', frete.opcoes_frete[0].preco);
        set('fretePrazo', frete.opcoes_frete[0].prazo_dias);
      }
    } catch (e) {}
    setLoading(false);
  };
 
  const finalizarPedido = async () => {
    setLoading(true);
    try {
      // Cria cliente
      const cliente = await criarCliente({
        nome: form.nome, email: form.email, telefone: form.telefone,
        endereco: `${form.logradouro}, ${form.numero} - ${form.bairro}, ${form.cidade}/${form.estado}`,
      });
 
      if (!cliente.id) throw new Error('Erro ao criar cliente');
 
      // Cria pedido
      const pedido = await criarPedido({
        cliente_id: cliente.id,
        itens: items.map(i => ({ produto_id: i.produto.id, quantidade: i.quantidade })),
      });
 
      if (!pedido.id) throw new Error('Erro ao criar pedido');
 
      // Cria pagamento
      const pagamento = await criarPagamento(pedido.id, form.email, form.nome);
 
      if (pagamento.link_pagamento) {
        setPaymentUrl(pagamento.link_pagamento);
        clearCart();
        setStep(3);
      }
    } catch (e) {
      alert('Erro ao finalizar pedido. Tente novamente.');
    }
    setLoading(false);
  };
 
  if (items.length === 0 && step !== 3) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Carrinho vazio</h2>
        <Link href="/produtos" className="text-indigo-600 hover:underline">Ver produtos</Link>
      </div>
    );
  }
 
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
 
      {/* STEPS */}
      <div className="flex items-center gap-4 mb-10">
        {['Dados pessoais', 'Entrega', 'Pagamento'].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors
              ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <span className={`font-medium text-sm ${step === i + 1 ? 'text-gray-900' : 'text-gray-400'}`}>{s}</span>
            {i < 2 && <div className="w-12 h-px bg-gray-200 ml-2" />}
          </div>
        ))}
      </div>
 
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
 
          {/* STEP 1: DADOS */}
          {step === 1 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-bold mb-4">Seus dados</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
                  <input className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                    value={form.nome} onChange={e => set('nome', e.target.value)} placeholder="João Silva" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                    value={form.email} onChange={e => set('email', e.target.value)} placeholder="joao@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                  value={form.telefone} onChange={e => set('telefone', e.target.value)} placeholder="(11) 99999-9999" />
              </div>
              <button onClick={() => setStep(2)} disabled={!form.nome || !form.email}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-4 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                Continuar <ArrowRight size={18} />
              </button>
            </div>
          )}
 
          {/* STEP 2: ENTREGA */}
          {step === 2 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-bold mb-4">Endereço de entrega</h2>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">CEP</label>
                  <input className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                    value={form.cep} onChange={e => set('cep', e.target.value)}
                    onBlur={buscarEndereco} placeholder="00000-000" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número</label>
                  <input className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                    value={form.numero} onChange={e => set('numero', e.target.value)} placeholder="123" />
                </div>
              </div>
              {form.logradouro && (
                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700">
                  {form.logradouro}, {form.numero} — {form.bairro}, {form.cidade}/{form.estado}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Complemento</label>
                <input className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400"
                  value={form.complemento} onChange={e => set('complemento', e.target.value)} placeholder="Apto, bloco..." />
              </div>
 
              {/* FRETE */}
              {freteOpcoes.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Opção de frete</label>
                  <div className="space-y-2">
                    {freteOpcoes.map((opcao: any) => (
                      <label key={opcao.tipo} className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors
                        ${form.freteOpcao === opcao.tipo ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex items-center gap-3">
                          <input type="radio" name="frete" value={opcao.tipo} checked={form.freteOpcao === opcao.tipo}
                            onChange={() => { set('freteOpcao', opcao.tipo); set('freteValor', opcao.preco); set('fretePrazo', opcao.prazo_dias); }} />
                          <div>
                            <div className="font-semibold">{opcao.tipo}</div>
                            <div className="text-xs text-gray-500">{opcao.prazo_dias} dias úteis</div>
                          </div>
                        </div>
                        <span className="font-bold text-indigo-600">R$ {opcao.preco.toFixed(2).replace('.', ',')}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
 
              <button onClick={finalizarPedido} disabled={!form.cep || !form.numero || loading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-4 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 mt-4">
                {loading ? <><Loader2 size={18} className="animate-spin" /> Processando...</> : <>Finalizar e Pagar <ArrowRight size={18} /></>}
              </button>
            </div>
          )}
 
          {/* STEP 3: SUCESSO */}
          {step === 3 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
              <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Pedido criado!</h2>
              <p className="text-gray-500 mb-8">Clique abaixo para realizar o pagamento</p>
              <a href={paymentUrl} target="_blank" rel="noopener noreferrer"
                className="inline-block bg-indigo-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-indigo-700 transition-colors text-lg">
                Pagar agora →
              </a>
            </div>
          )}
        </div>
 
        {/* RESUMO */}
        {step < 3 && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 h-fit">
            <h3 className="font-bold text-gray-900 mb-4">Resumo</h3>
            <div className="space-y-2 mb-4">
              {items.map(({ produto, quantidade }) => (
                <div key={produto.id} className="flex justify-between text-sm text-gray-600">
                  <span className="truncate">{produto.nome} x{quantidade}</span>
                  <span>R$ {(produto.preco * quantidade).toFixed(2).replace('.', ',')}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
              {form.freteValor > 0 && (
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Frete ({form.freteOpcao})</span>
                  <span>R$ {form.freteValor.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-100">
                <span>Total</span>
                <span className="text-indigo-600">R$ {(total + form.freteValor).toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
