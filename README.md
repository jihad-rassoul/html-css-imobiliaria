# Página de imobiliária com busca filtrável

Demonstração de landing page pra imobiliária: lista de imóveis com filtro por tipo (apartamento, casa, terreno), bairro e faixa de preço. A imobiliária "Morada Certa" e os 8 imóveis são inventados — bairros, preços e contato não correspondem a nada real. É modelo de layout e de lógica de filtro, não anúncio.

Abre o `index.html` no navegador e mexe nos filtros; a lista atualiza na hora, sem botão de "buscar". Decidi filtrar a cada mudança porque com poucos itens a resposta imediata é mais agradável do que preencher tudo e clicar. Se a lista fosse grande e viesse de um servidor, aí sim faria sentido um botão (ou um debounce).

Detalhes que cuidei:

- o select de bairros é gerado a partir dos próprios imóveis no `app.js`. Se eu escrevesse os bairros no HTML e depois adicionasse um imóvel de bairro novo, ia esquecer de atualizar o select — já aconteceu comigo em outro projeto;
- preço formatado com `Intl.NumberFormat` sem centavos, porque imóvel não se anuncia com centavo;
- contador de resultados com `aria-live`, pra leitor de tela anunciar quantos imóveis sobraram depois do filtro;
- quando o filtro não acha nada, aparece uma mensagem sugerindo afrouxar o preço em vez de uma tela em branco.

Falta foto dos imóveis, eu sei. Não usei imagem de banco nem link externo pra manter o projeto autocontido e sem depender de site de terceiro; num trabalho real, as fotos viriam do cliente. TODO se eu retomar: página de detalhe ao clicar num imóvel.
