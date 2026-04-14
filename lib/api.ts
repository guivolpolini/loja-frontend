const API_URL = 'http://localhost:8000';

export interface Categoria {
  id: number;
  nome: string;
  descricao?: string;
}

export interface Produto {
  id: number;
  nome: string;
  descricao?: string;
  preco: number;
  estoque: number;
  imagem?: string;
  categoria?: Categoria;
}

export interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  endereco?: string;
}

export interface ItemPedido {
  produto_id: number;
  quantidade: number;
}

export interface PedidoCreate {
  cliente_id: number;
  itens: ItemPedido[];
  observacao?: string;
}

export async function getProdutos(categoria_id?: number): Promise<Produto[]> {
  const url = categoria_id
    ? `${API_URL}/produtos/?categoria_id=${categoria_id}`
    : `${API_URL}/produtos/`;
  const res = await fetch(url);
  return res.json();
}

export async function getProduto(id: number): Promise<Produto> {
  const res = await fetch(`${API_URL}/produtos/${id}`);
  return res.json();
}

export async function getCategorias(): Promise<Categoria[]> {
  const res = await fetch(`${API_URL}/categorias/`);
  return res.json();
}

export async function criarCliente(data: Omit<Cliente, 'id'>): Promise<Cliente> {
  const res = await fetch(`${API_URL}/clientes/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function criarPedido(data: PedidoCreate) {
  const res = await fetch(`${API_URL}/pedidos/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function calcularFrete(cep: string) {
  const res = await fetch(`${API_URL}/enderecos/calcular-frete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cep_destino: cep }),
  });
  return res.json();
}

export async function buscarCep(cep: string) {
  const res = await fetch(`${API_URL}/enderecos/cep/${cep}`);
  return res.json();
}

export async function criarPagamento(pedido_id: number, email: string, nome: string) {
  const res = await fetch(`${API_URL}/pagamentos/criar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pedido_id, email_pagador: email, nome_pagador: nome }),
  });
  return res.json();
}

export function getImageUrl(imagem?: string): string {
  if (!imagem) return '/placeholder.png';
  return `${API_URL}/uploads/produtos/${imagem}`;
}
