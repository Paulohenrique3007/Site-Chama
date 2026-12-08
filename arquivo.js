
let produtos = [
    {
        id: 1,
        nome: "Home spray",
        preco: 59.90,
        imagem: "img/homespray.jpg",
        imagens: ["img/homespray.jpg","img/homespray2.jpeg"],
        descricao:"Home Spray – 250 ml 🤍 Transforme seu ambiente em um espaço de aconchego, leveza e frescor! O Home Spray é perfeito para deixar sua casa perfumada e proporcionar aquela agradável sensação de ambiente limpo e acolhedor. Ideal para perfumar salas, quartos, banheiros e outros ambientes, trazendo um toque especial de bem-estar ao seu dia a dia. Um toque de cuidado e carinho em cada borrifada!",
        categoria: "home spray",
    },
    {
        id: 2,
        nome: "Vela aromática",
        preco: 56.90,
        imagem: "img/briaclara.jpg",
        imagens:["img/brisa.jpeg","img/brisa1.jpeg","img/brisa2.jpeg"],
        descricao:"Vela Brisa Clara 🤍 A Vela Brisa Clara é perfeita para criar uma atmosfera aconchegante e especial. Com um toque de delicadeza e sofisticação, perfuma o ambiente e transforma pequenos momentos em experiências de bem-estar. ✨ Um carinho em forma de aroma!",
        categoria: "vela"
    },
    {
        id: 3,
        nome: "Vela luxo",
        preco: 129.90,
        imagem: "img/vela luxo.jpg",
        imagens:["img/velalux.jpeg","img/velalux1.jpeg","img/velalux2.jpeg","img/velalux3.jpeg"],
        descricao:"Vela Luxo – Elegância e Sofisticação, Mais do que uma vela, um toque de charme para sua decoração! Produzida em um elegante recipiente de vidro trabalhado, com tampa decorativa e acabamento sofisticado. Perfeita para perfumar seu ambiente e transformar momentos especiais em experiências únicas. ✨ Beleza, aconchego e sofisticação em cada detalhe.",
        categoria: "vela"
    },
    {
        id: 4,
        nome: "Difusor de ambiente",
        preco: 79.90,
        imagem: "img/difuso.jpeg",
        descricao:"Difusor de Aromas 250ml, Perfume seu ambiente com elegância e delicadeza. Nosso difusor de aromas de 250ml proporciona uma fragrância agradável e aconchegante, deixando seu espaço mais acolhedor e especial. ✨",
        categoria: "difusor"
    },

    {
        id: 5,
        nome: "Cartão Natal",
        preco: 16.00,
        imagem: "img/latinha natal.jpeg",
        imagens:["img/latinha natal.jpeg","img/cardp.jpeg","img/cardper.jpeg","img/cardper2.jpeg"],
        categoria: "natal",
        destaque: "Especial de Natal"
    },
    {
        id: 6,
        nome: "Vela Rosa",
        preco: 39.90,
        imagem: "img/Vela rosa.jpeg",
        imagens:["img/velarosa6.jpeg","img/velarosa.jpeg","img/velarosa2.jpeg","img/velarosa3.jpeg"],
        descricao:"Uma lembrança que une beleza, delicadeza e significado. Vela artesanal em recipiente decorativo, com uma linda flor esculpida em cera e personalização com nomes, datas ou frases especiais. Uma peça encantadora para celebrar o amor e eternizar momentos únicos.",
        quantidadeMinima: 10,
        categoria: "personalizados"
    },
    {
        id: 7,
        nome: "Buquê Margaridas",
        preco: 14.00,
        imagem: "img/Buque margaridas.jpeg",
        imagens:["img/buque.jpeg","img/buque1.jpeg"],
        descricao:"Flores que não murcham e memórias que permanecem. Nosso buquê é composto por delicadas velas artesanais em formato de flores, cuidadosamente produzidas e embaladas para transformar um simples presente em um gesto cheio de carinho. Um buquê diferente, delicado e feito para surpreender.",
        quantidadeMinima: 10,
        categoria: "personalizados"
    },
    {
        id: 8,
        nome: "Vela Patê",
        preco: 29.90,
        imagem: "img/Vela pate.jpeg",
        descricao:"Vela Patê – 100g 🤍 Uma lembrança delicada e perfumada, perfeita para presentear em ocasiões especiais. Com acabamento artesanal e fragrância agradável, é ideal para perfumar pequenos ambientes e tornar qualquer momento ainda mais especial. Um mimo cheio de carinho para quem recebe!",
        categoria: "personalizados"
    },
    {
        id: 9,
        nome: "Mini Aromatizador",
        preco: 19.90,
        imagem: "img/mini aromatizador.jpeg",
        categoria: "natal",
        destaque: "Especial de Natal"
    },
    {
        id:10,
        nome:"Vela Latinha 20g",
        preco: 9.90,
        imagem: "img/vela latinha.jpeg",
        imagens:["img/lata1.jpeg","img/lata2.jpeg","img/lata3.jpeg"],
        descricao:"Vela Latinha 20g 🕯️, Uma pequena lembrança cheia de charme e delicadeza! Nossa vela aromática de 20g é perfeita para presentear em aniversários, eventos e datas especiais. Um mimo perfumado que transforma pequenos momentos em boas lembranças. ✨",
        quantidadeMinima: 10,
        categoria: "personalizados"
    },
    {
        id:11,
        nome:"Geleinha",
        preco: 12.90,
        imagem: "img/geleinha.jpeg",
        imagens:["img/geleinha3.jpeg","img/geleinha.jpeg","img/geleia1.jpeg","img/geleia2.jpeg"],
        descricao:"Vela Geleinha – 30g Delicada e charmosa, nossa vela geleinha é perfeita para perfumar pequenos momentos e tornar qualquer ocasião ainda mais especial. Uma lembrancinha cheia de carinho, ideal para presentear e celebrar momentos inesquecíveis. ✨ Pequenos detalhes que encantam! Pedido mínimo de 10 unidades. Para quantidades menores, consulte-nos pelo Whatsapp",
        quantidadeMinima: 10,
        categoria: "personalizados"
    },
    {
        id:12,
        nome:"Spray Card",
        preco: 19.90,
        imagem: "img/spraycard.jpeg",
        imagens:["img/mini aromatizador.jpeg","img/spraycard.jpeg"],
        descricao:"Spray Card – Aromatizador Pessoal ✨ Uma lembrança delicada e perfumada, perfeita para presentear em ocasiões especiais. Com embalagem elegante e fragrância agradável, é ideal para levar na bolsa e deixar seu dia a dia ainda mais especial. 🤍 Um mimo cheio de carinho para quem recebe!",
        quantidadeMinima: 10,
        categoria: "personalizados"
    },
    {
        id:13,
        nome:"Kit Harmonia",
        preco: 159.90,
        imagem: "img/difusorevela.jpeg",
        imagens:["img/harmonia.jpeg","img/harmonia1.jpeg","img/harmonia2.jpeg","img/harmonia3.jpeg","img/harmonia4.jpeg"],
        descricao:"Uma combinação de aromas e delicadeza para transformar a atmosfera do seu lar. O kit reúne uma vela aromática artesanal 260g e um difusor de varetas de 250ml, criando uma experiência de perfumação que une aconchego, elegância e bem-estar. ✨ Vela aromática em vidro.✨ Difusor de ambientes com varetas.✨ Design minimalista e sofisticado.✨ Disponível em diferentes fragrâncias. Uma escolha especial para presentear ou tornar seus momentos em casa ainda mais acolhedores.",
        categoria: ["vela", "difusor"]
    },
    {
        id:14,
        nome:"Vela Amore",
        preco: 32.90,
        imagem: "img/velaamore2.jpeg",
        imagens:["img/velaamore2.jpeg", "img/velaamore.jpeg"],
        descricao:"Vela Amore 100g 🤍 Um toque de amor e delicadeza para transformar qualquer ambiente. Nossa vela Amore possui acabamento artesanal em formato de flores, trazendo charme, aconchego e elegância para decorar ou presentear alguém especial. A Vela Amore é perfeita para casamentos, aniversários, batizados, chás especiais e outras comemorações. Um presente perfumado para eternizar momentos inesquecíveis.",
        categoria: "personalizados"
    },
    {
        id:15,
        nome:"Vela Peônia",
        preco:69.90,
        imagem:"img/peonia.jpeg",
        imagens:["img/peonia1.jpeg","img/peonia2.jpeg","img/peonia3.jpeg","img/peonia4.jpeg","img/peonia5.jpeg"],
        descricao:"Nossa Vela Peônia é produzida artesanalmente com cera de coco e essência premium. Seu grande destaque é a delicada flor esculpida em cera, que transforma a vela em uma verdadeira peça decorativa.",
        categoria: "vela"
    },
    {
        id:16,
        nome:"Kit Celebre",
        preco: 79.90,
        imagem:"img/kitcelebre.jpeg",
        imagens:["img/kitcelebre1.jpeg","img/kitcelebre2.jpeg","img/kitcelebre.jpeg"],
        descricao:"Um presente especial para celebrar a vida! Surpreenda alguém especial com um presente cheio de carinho e significado. O Kit Parabéns acompanha: * 🕯️ Vela aromática personalizada com a palavra “Parabéns”. * ✨ Aromatizador de ambiente com válvula dourada. * 🎁 Embalagem presenteável com alças douradas, tag e acabamento delicado. Um presente criativo, perfumado e cheio de afeto para tornar qualquer aniversário ainda mais especial.",
        categoria: "vela" 
            
    },
    {
        id: 17,
        nome: "Kit Natal",
        preco: 179.90,
        imagem: "img/kitnatal.jpeg",
        imagens:["img/kitnatal1.jpeg", "img/kitnatal2.jpeg","img/kitnatal.jpeg"],
        categoria: "natal",
        destaque: "Especial de Natal"
    },
    {
        id: 18,
        nome: "Vela Natal",
        preco: 129.90,
        imagem: "img/velanatal.jpeg",
        categoria: "natal",
        destaque: "Especial de Natal"
    }

];

produtos.forEach(function (produto) {
    console.log(produto.nome + ": R$" + produto.preco.toFixed(2));
});

let carrinho = [];
let listaProdutos = document.getElementById("listaprodutos");

produtos.forEach(function (produto, indice) {
    if (produto.destaque) return;
    listaProdutos.innerHTML += `
    <div class="produto">
    <img src="${produto.imagem}" alt="${produto.nome}">
    ${produto.destaque ? `<span class="selo-produto">${produto.destaque}</span>` : ""}
    <h2>${produto.nome}</h2>
    <p> R$ ${produto.preco.toFixed(2)}</p>
    <button onclick="adicionarCarrinho(${indice})">
    Comprar
    </button>
    </div>
    `;
});

function adicionarCarrinho(indice) {
    let produto = produtos[indice];
    let produtoExistente = carrinho.find(function (item) {
        return item.nome === produto.nome;
    });

    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else { carrinho.push({ ...produto, quantidade: 1 }); }
    mostrarCarrinho();
    document.getElementById("carrinho").classList.add("aberto");
}

function mostrarCarrinho() {
    document.getElementById("carrinho").style.display = "block";
    let itensCarrinho = document.getElementById("itensCarrinho");

    let totalCarrinho = document.getElementById("totalCarrinho");

    let total = 0;
    let contador = document.getElementById("contadorCarrinho");
    contador.textContent = carrinho.reduce(function (total, produto) {
        return total + produto.quantidade;
    }, 0);

    itensCarrinho.innerHTML = "";
    carrinho.forEach(function (produto, indice) {
        let subtotal = produto.preco * produto.quantidade;
        total += subtotal;
        itensCarrinho.innerHTML += `
        <div class="item-carrinho">
        <p> <strong>${produto.nome}</strong></p>
        <button onclick="diminuirQuantidade(${indice})"> - </button>
        <span> ${produto.quantidade} </span>
        <button onclick="aumentarQuantidade(${indice})"> + </button>
        <button onclick="removerProduto(${indice})">Remover</button>
        <p> Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}</p>
        </div>
        `;
    });
    totalCarrinho.innerHTML = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
    let quantidadeTotal = carrinho.reduce(function(total, produto) {
    return total + produto.quantidade;
}, 0);

document.getElementById("quantidadeCarrinho").textContent = quantidadeTotal;
}

function aumentarQuantidade(indice) {
    carrinho[indice].quantidade++;
    mostrarCarrinho();
}

function diminuirQuantidade(indice) {
    carrinho[indice].quantidade--; {
        if (carrinho[indice].quantidade <= 0) {
            carrinho.splice(indice, 1);
        }
    }
    mostrarCarrinho();
}

let abrirCarrinho = document.getElementById("abrirCarrinho");
let fecharCarrinho = document.getElementById("fecharCarrinho");
let carrinhoElemento = document.getElementById("carrinho");

abrirCarrinho.addEventListener("click", function () {
    carrinhoElemento.classList.add("aberto");
});

fecharCarrinho.addEventListener("click", function () {
    carrinhoElemento.style.display = "none";
    carrinhoElemento.classList.remove("aberto");
});

// Minimizar o carrinho
document.getElementById("minimizarCarrinho").addEventListener("click", function() {
    document.getElementById("carrinho").style.display = "none";
    document.getElementById("abrirCarrinho").style.display = "block";
});

// Reabrir o carrinho
document.getElementById("abrirCarrinho").addEventListener("click", function() {
    document.getElementById("carrinho").style.display = "block";
    document.getElementById("abrirCarrinho").style.display = "none";
});

function removerProduto(indice) {
    carrinho.splice(indice, 1);
    mostrarCarrinho();
}

document.getElementById("finalizarCompra").addEventListener("click", function () {
    let mensagem = "Olá! Gostaria de fazer um pedido:%0A%0A";
    carrinho.forEach(function (produto) {
        let subtotal = produto.preco * produto.quantidade;
        mensagem += `- ${produto.nome} (Quantidade: ${produto.quantidade}) - Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}%0A`;
    });
    let total = carrinho.reduce(function (total, produto) {
        return total + (produto.preco * produto.quantidade);
    }, 0);
    mensagem += `%0ATotal: R$ ${total.toFixed(2)}`;
    let telefone = "5511986930565"; // Substitua pelo número de telefone desejado
    let url = `https://wa.me/${telefone}?text=${mensagem}`;
    window.open(url, "_blank");
});

function filtrarProdutos(categoria) {
    let produtosFiltrados = produtos.filter(function(produto) {
        return !produto.destaque &&
(
    categoria === "todos" ||
    (Array.isArray(produto.categoria)
        ? produto.categoria.includes(categoria)
        : produto.categoria === categoria)
);
    });

    mostrarProdutos(produtosFiltrados);
}

function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";

    lista.forEach(function (produto, indice) {
        listaProdutos.innerHTML += `
        <div class="produto">

        ${produto.destaque ? `
          <span class="selo-produto">
            ${produto.destaque}
          </span>` : ""}

     <div class="imagem-produto">
    <img
        src="${produto.imagem}"
        alt="${produto.nome}"
        onclick="proximaImagemProduto(${produto.id}, this)"
    >

    ${produto.imagens && produto.imagens.length > 1 ? `
        <span class="seta-imagem">❯</span>
    ` : ""}
</div>

        <h2>${produto.nome}</h2>

        <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>

        ${produto.quantidadeMinima ? `
    <p class="quantidade-minima">
        Pedido mínimo: ${produto.quantidadeMinima} unidades
    </p>
` : ""}

        <button onclick="adicionarCarrinhoPorId(${produto.id})">
          Comprar
        </button>

        <button class="botao-detalhes"
          onclick="verDetalhes(${produto.id})">
          Ver detalhes
        </button>

        ${produto.categoria === "personalizados" ? `
          <button class="botao-personalizar"
            onclick="personalizarWhatsapp(${produto.id})">
            Personalizar
          </button>` : ""}

        </div>
        `;
    });
}
function proximaImagemProduto(id, elemento) {
    let produto = produtos.find(p => p.id === id);

    if (!produto || !produto.imagens || produto.imagens.length <= 1) {
        return;
    }

    let imagemAtual = Number(elemento.dataset.indiceImagem || 0);

    imagemAtual = (imagemAtual + 1) % produto.imagens.length;

    elemento.src = produto.imagens[imagemAtual];
    elemento.dataset.indiceImagem = imagemAtual;
}

mostrarProdutos(produtos.filter(produto =>
    produto.categoria !== "natal" && !produto.destaque
));

function adicionarCarrinhoPorId(id) {
    let produto = produtos.find(function (produto) {
        return produto.id === id;
    });

    adicionarCarrinho(produtos.indexOf(produto));
}

function mostrarProdutosNatal() {
    let listaNatal = document.getElementById("listaNatal");
    let produtosNatal = produtos.filter(function (produto) {
        return produto.destaque;
    });

    listaNatal.innerHTML = "";
    produtosNatal.forEach(function (produto) {
        listaNatal.innerHTML += `
        <div class="produto">
        <span class="selo-produto">${produto.destaque}</span>
        <div class="imagem-produto">
    <img src="${produto.imagem}" alt="${produto.nome}"
         onclick="proximaImagemProduto(${produto.id}, this.parentElement.querySelector('img'))">

    ${produto.imagens && produto.imagens.length > 1 ? `
        <span class="seta-imagem"
              onclick="proximaImagemProduto(${produto.id}, this.previousElementSibling)">❯</span>
    ` : ""}
</div>
        <h2>${produto.nome}</h2>
        <p> R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
        <button onclick="adicionarCarrinhoPorId(${produto.id})">Comprar</button>
        ${produto.categoria === "personalizados" ? `<button class="botao-personalizar" onclick="personalizarWhatsapp(${produto.id})">Personalizar Pelo WhatsApp</button>` : ""}
        </div>
        `;
    });
}

mostrarProdutosNatal();

let produtoPersonalizado = null;

function personalizarWhatsapp(id) {
    produtoPersonalizado = produtos.find(function(item) {
        return item.id === id;
    });

    if (!produtoPersonalizado) return;

    document.getElementById("nomeProdutoPersonalizar").textContent =
        produtoPersonalizado.nome;

    document.getElementById("fragranciaEscolhida").value = "";

    document.getElementById("janelaPersonalizacao")
        .classList.add("aberta");
}

function fecharPersonalizacao() {
    document.getElementById("janelaPersonalizacao")
        .classList.remove("aberta");
}

function verDetalhes(id) {
    let produto = produtos.find(function (item) {
        return item.id === id;
    });
    if (!produto) return;

    document.getElementById("imagemDetalhes").src = produto.imagem;
    document.getElementById("imagemDetalhes").alt = produto.nome;

    document.getElementById("nomeDetalhes").textContent = produto.nome;

    document.getElementById("descricaoDetalhes").textContent = produto.descricao || "Um Produto especial preparado com carinho para você.";
    document.getElementById("precoDetalhes").textContent = `R$ ${produto.preco.toFixed(2).replace(".", ",")}`;
    document.getElementById("comprarDetalhes").onclick = function () {
        adicionarCarrinhoPorId(produto.id);};
    document.getElementById("janelaDetalhes").classList.add("aberta");
}

function fecharDetalhes() {
    document.getElementById("janelaDetalhes").classList.remove("aberta");
}

function mostrarFragrancia(nome, descricao) {
    document.getElementById("tituloFragrancia").textContent = nome;

    document.getElementById("descricaoFragrancia").textContent = descricao;

    document.getElementById("janelaFragrancia")
        .classList.add("aberta");
}

function fecharFragrancia() {
    document.getElementById("janelaFragrancia")
        .classList.remove("aberta");
}

function enviarPersonalizacao() {

    let fragrancia = document.getElementById("fragranciaEscolhida").value;

    if (!fragrancia) {
        alert("Por favor, escolha uma fragrância antes de continuar.");
        return;
    }

    if (!produtoPersonalizado) {
        alert("Não foi possível identificar o produto.");
        return;
    }

    let telefone = "5511986930565";

    let mensagem = `Olá! Gostaria de personalizar meu pedido.

Produto: ${produtoPersonalizado.nome}

Fragrância escolhida: ${fragrancia}

Gostaria de receber mais informações sobre a personalização.`;

    let url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

    fecharPersonalizacao();
}

// CARROSSEL AUTOMÁTICO COM INDICADORES

let bannerAtual = 0;

const banners = document.querySelectorAll(".carrossel-banners .slide");
const pontos = document.querySelectorAll(".indicadores-banners .ponto");

function mostrarBanner(indice) {
    banners.forEach(banner => banner.classList.remove("ativo"));
    pontos.forEach(ponto => ponto.classList.remove("ativo"));

    bannerAtual = indice;

    banners[bannerAtual].classList.add("ativo");
    pontos[bannerAtual].classList.add("ativo");
}

function trocarBanner() {
    let proximo = (bannerAtual + 1) % banners.length;
    mostrarBanner(proximo);
}

setInterval(trocarBanner, 5000);
