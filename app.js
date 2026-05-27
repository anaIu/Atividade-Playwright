const produtos = [
  { id: 1, nome: "Livro de Testes", categoria: "livro", preco: 79.9 },
  { id: 2, nome: "Caneca QA", categoria: "brinde", preco: 34.9 },
  { id: 3, nome: "Mouse Sem Fio", categoria: "tecnologia", preco: 59.9 },
  { id: 4, nome: "Caderno de Bugs", categoria: "papelaria", preco: 24.9 }
];

let carrinho = [];
let desconto = 0;

const listaProdutos = document.querySelector("#produtos");
const campoBusca = document.querySelector("#busca");
const resultadoBusca = document.querySelector("#resultado-busca");
const itensCarrinho = document.querySelector("#itens-carrinho");
const subtotalEl = document.querySelector("#subtotal");
const totalEl = document.querySelector("#total");
const campoCupom = document.querySelector("#cupom");
const botaoCupom = document.querySelector("#aplicar-cupom");
const mensagemCupom = document.querySelector("#mensagem-cupom");
const formCheckout = document.querySelector("#form-checkout");
const mensagemCheckout = document.querySelector("#mensagem-checkout");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarProdutos(lista) {
  listaProdutos.innerHTML = "";

  lista.forEach((produto) => {
    const article = document.createElement("article");
    article.className = "produto";
    article.setAttribute("data-testid", `produto-${produto.id}`);
    article.innerHTML = `
      <h3>${produto.nome}</h3>
      <p class="categoria">Categoria: ${produto.categoria}</p>
      <p class="preco">${formatarMoeda(produto.preco)}</p>
      <button type="button" data-testid="adicionar-${produto.id}">Adicionar ao carrinho</button>
    `;

    article.querySelector("button").addEventListener("click", () => adicionarAoCarrinho(produto.id));
    listaProdutos.appendChild(article);
  });
}

function filtrarProdutos() {
  const termo = campoBusca.value.toLowerCase().trim();
  const filtrados = produtos.filter((produto) => {
    return produto.nome.toLowerCase().includes(termo) || produto.categoria.toLowerCase().includes(termo);
  });

  renderizarProdutos(filtrados);
  resultadoBusca.textContent = termo === ""
    ? "Mostrando todos os produtos."
    : `${filtrados.length} produto(s) encontrado(s).`;
}

function adicionarAoCarrinho(id) {
  const item = carrinho.find((produto) => produto.id === id);
  const produto = produtos.find((produto) => produto.id === id);

  if (item) {
    item.quantidade += 1;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  renderizarCarrinho();
}

function alterarQuantidade(id, delta) {
  const item = carrinho.find((produto) => produto.id === id);
  if (!item) return;

  item.quantidade += delta;
  if (item.quantidade <= 0) {
    carrinho = carrinho.filter((produto) => produto.id !== id);
  }

  renderizarCarrinho();
}

function removerItem(id) {
  carrinho = carrinho.filter((produto) => produto.id !== id);
  renderizarCarrinho();
}

function calcularSubtotal() {
  return carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function renderizarCarrinho() {
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = `<li data-testid="carrinho-vazio">Carrinho vazio.</li>`;
  }

  carrinho.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-carrinho";
    li.setAttribute("data-testid", `item-carrinho-${item.id}`);
    li.innerHTML = `
      <div>
        <strong>${item.nome}</strong><br />
        <span>${formatarMoeda(item.preco)} x <span data-testid="quantidade-${item.id}">${item.quantidade}</span></span>
      </div>
      <div class="quantidade">
        <button type="button" aria-label="Diminuir ${item.nome}" data-testid="diminuir-${item.id}">-</button>
        <button type="button" aria-label="Aumentar ${item.nome}" data-testid="aumentar-${item.id}">+</button>
        <button type="button" class="remover" aria-label="Remover ${item.nome}" data-testid="remover-${item.id}">x</button>
      </div>
    `;

    li.querySelector(`[data-testid="diminuir-${item.id}"]`).addEventListener("click", () => alterarQuantidade(item.id, -1));
    li.querySelector(`[data-testid="aumentar-${item.id}"]`).addEventListener("click", () => alterarQuantidade(item.id, 1));
    li.querySelector(`[data-testid="remover-${item.id}"]`).addEventListener("click", () => removerItem(item.id));

    itensCarrinho.appendChild(li);
  });

  const subtotal = calcularSubtotal();
  const total = subtotal * (1 - desconto);
  subtotalEl.textContent = formatarMoeda(subtotal);
  totalEl.textContent = formatarMoeda(total);
}

function aplicarCupom() {
  const cupom = campoCupom.value.trim().toUpperCase();

  if (cupom === "FAG10") {
    desconto = 0.05; // BUG PROPOSITAL: o correto seria 0.10
    mensagemCupom.textContent = "Cupom FAG10 aplicado.";
    mensagemCupom.className = "sucesso";
  } else if (cupom === "") {
    desconto = 0;
    mensagemCupom.textContent = "Digite um cupom antes de aplicar.";
    mensagemCupom.className = "erro";
  } else {
    desconto = 0;
    mensagemCupom.textContent = "Cupom invalido.";
    mensagemCupom.className = "erro";
  }

  renderizarCarrinho();
}

function validarCheckout(event) {
  event.preventDefault();

  const nome = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim();
  const entrega = document.querySelector("#entrega").value;

  if (carrinho.length === 0) {
    mensagemCheckout.textContent = "Adicione pelo menos um produto ao carrinho.";
    mensagemCheckout.className = "erro";
    return;
  }

  if (nome.length < 3) {
    mensagemCheckout.textContent = "Informe um nome valido.";
    mensagemCheckout.className = "erro";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    mensagemCheckout.textContent = "Informe um e-mail valido.";
    mensagemCheckout.className = "erro";
    return;
  }

  if (entrega === "") {
    mensagemCheckout.textContent = "Selecione a forma de entrega.";
    mensagemCheckout.className = "erro";
    return;
  }

  mensagemCheckout.textContent = "Pedido finalizado com sucesso.";
  mensagemCheckout.className = "sucesso";
}

campoBusca.addEventListener("input", filtrarProdutos);
botaoCupom.addEventListener("click", aplicarCupom);
formCheckout.addEventListener("submit", validarCheckout);

renderizarProdutos(produtos);
renderizarCarrinho();
