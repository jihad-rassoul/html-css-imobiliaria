'use strict';

// Imóveis inventados pra demonstrar a busca. Nenhum está à venda de verdade.
const imoveis = [
  { titulo: 'Apartamento 2 quartos perto do centro', tipo: 'apartamento', bairro: 'Centro', preco: 285000, detalhes: '62 m², 1 vaga, andar alto' },
  { titulo: 'Casa com quintal e churrasqueira', tipo: 'casa', bairro: 'Jardim das Acácias', preco: 520000, detalhes: '140 m², 3 quartos, 2 vagas' },
  { titulo: 'Apartamento 3 quartos com varanda', tipo: 'apartamento', bairro: 'Vila Nova', preco: 460000, detalhes: '89 m², suíte, 2 vagas' },
  { titulo: 'Terreno plano em rua tranquila', tipo: 'terreno', bairro: 'Jardim das Acácias', preco: 180000, detalhes: '300 m², escritura ok (fictício)' },
  { titulo: 'Casa térrea pra reformar', tipo: 'casa', bairro: 'Vila Nova', preco: 340000, detalhes: '95 m², 2 quartos, quintal nos fundos' },
  { titulo: 'Apartamento compacto pra primeira compra', tipo: 'apartamento', bairro: 'Centro', preco: 215000, detalhes: '45 m², 1 quarto, portaria 24h' },
  { titulo: 'Casa ampla em condomínio fechado', tipo: 'casa', bairro: 'Alto da Serra', preco: 780000, detalhes: '210 m², 4 quartos, piscina do condomínio' },
  { titulo: 'Terreno de esquina', tipo: 'terreno', bairro: 'Alto da Serra', preco: 260000, detalhes: '420 m², leve aclive' }
];

const selTipo = document.getElementById('f-tipo');
const selBairro = document.getElementById('f-bairro');
const selPreco = document.getElementById('f-preco');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');
const vazio = document.getElementById('vazio');
const formatoPreco = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

// O select de bairros nasce dos dados, pra não dessincronizar quando um imóvel novo entra.
[...new Set(imoveis.map(function (i) { return i.bairro; }))].sort().forEach(function (bairro) {
  const op = document.createElement('option');
  op.value = bairro; op.textContent = bairro;
  selBairro.appendChild(op);
});

function aplicarFiltros() {
  const tipo = selTipo.value;
  const bairro = selBairro.value;
  const teto = selPreco.value ? Number(selPreco.value) : Infinity;

  const achados = imoveis.filter(function (i) {
    return (!tipo || i.tipo === tipo) && (!bairro || i.bairro === bairro) && i.preco <= teto;
  });

  lista.innerHTML = '';
  achados.forEach(function (i) {
    const li = document.createElement('li');
    const titulo = document.createElement('h3'); titulo.textContent = i.titulo;
    const meta = document.createElement('p'); meta.className = 'meta';
    meta.textContent = i.tipo + ' · ' + i.bairro;
    const detalhes = document.createElement('p'); detalhes.className = 'detalhes';
    detalhes.textContent = i.detalhes;
    const preco = document.createElement('span'); preco.className = 'preco';
    preco.textContent = formatoPreco.format(i.preco);
    li.append(titulo, meta, detalhes, preco);
    lista.appendChild(li);
  });

  contador.textContent = achados.length + ' imóvel(is) encontrado(s).';
  vazio.hidden = achados.length > 0;
}

[selTipo, selBairro, selPreco].forEach(function (sel) {
  sel.addEventListener('change', aplicarFiltros);
});
document.getElementById('limpar').addEventListener('click', function () {
  selTipo.value = ''; selBairro.value = ''; selPreco.value = '';
  aplicarFiltros();
});

aplicarFiltros();
