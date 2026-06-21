document.addEventListener("DOMContentLoaded", () => {

    const cardapio = document.getElementById("drawerCardapio");
    const carrinhoBox = document.getElementById("drawerCarrinho");
    const modalDetalhes = document.getElementById("modalDetalhes");
    const conteudoDetalhes = document.getElementById("conteudoDetalhes");
    const overlay = document.getElementById("overlay");
    const lista = document.getElementById("listaProdutos");
    const itens = document.getElementById("itensCarrinho");
    const totalEl = document.getElementById("totalCarrinho");
    const count = document.getElementById("contadorCarrinho");

    let carrinho = {};
    let tagsSelecionadas = [];

    const produtos = [
        {
            id: 1, 
            nome: "Cupcake de Beterraba", 
            desc: "Bolinho fofinho com tintura natural de beterraba.", 
            preco: 12.90, 
            tags: ["Sem Açúcar", "Vegetariano"],
            ingredientes: "Farinha de aveia integral, beterraba fresca batida, ovos orgânicos e extrato de maçã para adoçar.",
            nutricional: "Calorias: 115 kcal | Carboidratos: 18g | Proteínas: 4g | Gorduras: 2.5g",
            img: "cupcake.jpeg"
        },
        {
            id: 2, 
            nome: "Bolacha de Aveia Crocante", 
            desc: "Biscoito integral perfeito para o lanchinho.", 
            preco: 8.50, 
            tags: ["Sem Glúten", "Sem Lactose", "Vegano", "Vegetariano"],
            ingredientes: "Aveia em flocos finos sem glúten, óleo de coco extra virgem e banana madura amassada.",
            nutricional: "Calorias: 94 kcal | Carboidratos: 14g | Proteínas: 2.2g | Gorduras: 3g",
            img: "bolacha.jpeg"
        },
        {
            id: 3, 
            nome: "Mini Pizza Divertida", 
            desc: "Massa fininha 100% integral com queijo leve.", 
            preco: 14.90, 
            tags: ["Sem Lactose", "Vegetariano"],
            ingredientes: "Farinha de trigo integral, molho de tomate artesanal da casa, queijo muçarela zero lactose e orégano.",
            nutricional: "Calorias: 185 kcal | Carboidratos: 22g | Proteínas: 9g | Gorduras: 5.5g",
            img: "pizza.jpeg"
        },
        {
            id: 4, 
            nome: "Pastelzinho de Abóbora", 
            desc: "Pastel de forno dourado recheado com creme de abóbora.", 
            preco: 11.00, 
            tags: ["Sem Glúten", "Vegano", "Vegetariano"],
            ingredientes: "Massa leve de mandioca com farinha de arroz e recheio de abóbora cabotiá temperada com ervas.",
            nutricional: "Calorias: 102 kcal | Carboidratos: 19g | Proteínas: 1.8g | Gorduras: 1.5g",
            img: "pastel.jpeg"
        },
        {
            id: 5, 
            nome: "Sanduíche Saudável Colorido", 
            desc: "Pão de forma integral com recheio nutritivo e fresco.", 
            preco: 13.90, 
            tags: ["Vegetariano"],
            ingredientes: "Pão integral artesanal, patê de ricota leve, cenoura ralada e fatias de tomate cereja.",
            nutricional: "Calorias: 152 kcal | Carboidratos: 20g | Proteínas: 6.5g | Gorduras: 3.2g",
            img: "sanduiche.jpeg"
        },
        {
            id: 6, 
            nome: "Pãozinho de Mandioquinha", 
            desc: "Pão super macio feito com massa de mandioquinha.", 
            preco: 9.50, 
            tags: ["Sem Glúten", "Sem Lactose", "Vegano", "Vegetariano"],
            ingredientes: "Polvilho doce, polvilho azedo, purê de mandioquinha cozida, azeite de oliva e sal marinho.",
            nutricional: "Calorias: 110 kcal | Carboidratos: 22g | Proteínas: 0.8g | Gorduras: 2.1g",
            img: "pão.jpeg"
        },
        {
            id: 7, 
            nome: "Sanduíche Tartaruga", 
            desc: "Sanduíche lúdico modelado em formato de tartaruga.", 
            preco: 15.50, 
            tags: ["Vegetariano"],
            ingredientes: "Pão integral modelado, recheio cremoso de vegetais e queijo minas frescal.",
            nutricional: "Calorias: 145 kcal | Carboidratos: 18g | Proteínas: 7g | Gorduras: 3.8g",
            img: "tartaruga.jpeg"
        },
        {
            id: 8, 
            nome: "Pãozinho Porquinho", 
            desc: "Pão modelado de porquinho que as crianças adoram.", 
            preco: 10.90, 
            tags: ["Sem Lactose"],
            ingredientes: "Massa leve semi-integral com toque de suco de beterraba para a cor rosa e recheio de frango desfiado.",
            nutricional: "Calorias: 138 kcal | Carboidratos: 17g | Proteínas: 8.2g | Gorduras: 2.5g",
            img: "porquinho.jpeg"
        },
        {
            id: 9, 
            nome: "Lanchinho do Morcego", 
            desc: "Pão escuro natural em formato divertido de morcego.", 
            preco: 12.00, 
            tags: ["Sem Açúcar", "Vegetariano"],
            ingredientes: "Pão integral com cacau 100% (sem açúcar) para escurecer a massa e recheio de creme de queijo.",
            nutricional: "Calorias: 128 kcal | Carboidratos: 16g | Proteínas: 5.5g | Gorduras: 3g",
            img: "morcego.jpeg"
        },
        {
            id: 10, 
            nome: "Pedaços de Manga Fresca", 
            desc: "Porção de fruta fresquinha, doce e cortada em cubos.", 
            preco: 7.00, 
            tags: ["Sem Glúten", "Sem Açúcar", "Sem Lactose", "Vegano", "Vegetariano"],
            ingredientes: "Manga selecionada madura cortada em cubinhos práticos para a criança comer.",
            nutricional: "Calorias: 65 kcal | Carboidratos: 15g | Proteínas: 0.5g | Gorduras: 0.1g",
            img: "manga.jpeg"
        },
        {
            id: 11, 
            nome: "Combo Kids Premium - Kit 3", 
            desc: "O combo completo ideal para a lancheira da escola.", 
            preco: 29.90, 
            tags: ["Sem Açúcar", "Vegetariano"],
            ingredientes: "Um lanchinho modelado, uma porção de frutas da estação e um suco natural integrado.",
            nutricional: "Calorias: 280 kcal | Carboidratos: 42g | Proteínas: 11g | Gorduras: 6.2g",
            img: "kit3.jpeg"
        },
        {
            id: 12, 
            nome: "Mini Hambúrguer Saudável", 
            desc: "Hambúrguer de frango caseiro com pão artesanal fofinho.", 
            preco: 14.00, 
            tags: ["Sem Lactose"],
            ingredientes: "Pão integral especial, blend de frango grelhado e folhas de alface orgânica.",
            nutricional: "Calorias: 198 kcal | Carboidratos: 19g | Proteínas: 14g | Gorduras: 4.5g", 
            img: "hamburger.jpeg"
        },
        {
            id: 13, 
            nome: "Cookie Integral de Gotas", 
            desc: "Cookie crocante com gotas de chocolate amargo.", 
            preco: 9.00, 
            tags: ["Vegetariano"],
            ingredientes: "Farinha de aveia, açúcar demerara orgânico, óleo de coco e gotas de chocolate 70%.",
            nutricional: "Calorias: 112 kcal | Carboidratos: 15g | Proteínas: 2g | Gorduras: 4g", 
            img: "cookie.jpeg"
        },
        {
            id: 14, 
            nome: "Torradinha com Geleia Artesanal", 
            desc: "Torradas integrais acompanhadas de geleia pura de morango.", 
            preco: 10.50, 
            tags: ["Sem Açúcar", "Sem Lactose", "Vegano", "Vegetariano"],
            ingredientes: "Pão integral assado e geleia artesanal feita apenas com morangos e suco de maçã.",
            nutricional: "Calorias: 88 kcal | Carboidratos: 19g | Proteínas: 1.5g | Gorduras: 0.5g", 
            img: "geleia.jpeg"
        },
        {
            id: 15, 
            nome: "Brigadeiro Fit de Biomassa", 
            desc: "O docinho favorito das crianças em versão super saudável.", 
            preco: 6.50, 
            tags: ["Sem Lactose", "Sem Açúcar", "Vegetariano"],
            ingredientes: "Biomassa de banana verde, cacau em pó 100% e adoçado levemente com stévia natural.",
            nutricional: "Calorias: 45 kcal | Carboidratos: 8g | Proteínas: 1g | Gorduras: 0.8g", 
            img: "brigadeiro.jpeg"
        },
        {
            id: 16, 
            nome: "Biscoito Caseiro Amanteigado", 
            desc: "Derrete na boca, feito com ingredientes selecionados.", 
            preco: 8.00, 
            tags: ["Vegetariano"],
            ingredientes: "Farinha de arroz, manteiga ghee purificada e raspas naturais de limão.",
            nutricional: "Calorias: 95 kcal | Carboidratos: 12g | Proteínas: 1.1g | Gorduras: 3.5g", 
            img: "biscoito.jpeg"
        },
        {
            id: 17, 
            nome: "Kit Lancheira Prática - Kit 1", 
            desc: "Combinação equilibrada para um dia active na escola.", 
            preco: 24.00, 
            tags: ["Vegetariano"],
            ingredientes: "Mini lanche artesanal, cookies de aveia e uma porção de uvas.",
            nutricional: "Calorias: 210 kcal | Carboidratos: 34g | Proteínas: 7g | Gorduras: 4.5g", 
            img: "kit.jpeg"
        },
        {
            id: 18, 
            nome: "Kit Lancheira Escolar - Kit 2", 
            desc: "Lanchinho completo com mini pizza e frutas variadas.", 
            preco: 26.50, 
            tags: ["Vegetariano"],
            ingredientes: "Mini pizza integral, espetinho de frutas decorado e um bolinho funcional.",
            nutricional: "Calorias: 240 kcal | Carboidratos: 38g | Proteínas: 9g | Gorduras: 5g", 
            img: "kit2.jpeg"
        },
        {
            id: 19, 
            nome: "Mix de Alimentos Nutritivos", 
            desc: "Porção balanceada de snacks naturais sortidos.", 
            preco: 12.00, 
            tags: ["Sem Glúten", "Vegetariano"],
            ingredientes: "Cubos de queijo branco, cenourinhas baby orgânicas e chips de maçã desidratada.",
            nutricional: "Calorias: 130 kcal | Carboidratos: 14g | Proteínas: 6g | Gorduras: 3.8g", 
            img: "alimentos.jpeg"
        }
    ];

    window.abrirCardapio = () => {
        cardapio.classList.add("active");
        carrinhoBox.classList.remove("active");
        modalDetalhes.classList.remove("active");
        overlay.classList.add("active");
    };

    window.abrirCarrinho = () => {
        carrinhoBox.classList.add("active");
        cardapio.classList.remove("active");
        modalDetalhes.classList.remove("active");
        overlay.classList.add("active");
    };

    window.fecharTudo = () => {
        cardapio.classList.remove("active");
        carrinhoBox.classList.remove("active");
        modalDetalhes.classList.remove("active");
        overlay.classList.remove("active");
    };

    window.fecharCardapio = () => {
        cardapio.classList.remove("active");
        if (!modalDetalhes.classList.contains("active") && !carrinhoBox.classList.contains("active")) {
            overlay.classList.remove("active");
        }
    };

    window.fecharCarrinho = () => {
        carrinhoBox.classList.remove("active");
        if (!cardapio.classList.contains("active") && !modalDetalhes.classList.contains("active")) {
            overlay.classList.remove("active");
        }
    };

    window.fecharDetalhes = () => {
        modalDetalhes.classList.remove("active");
        cardapio.classList.add("active");
    };

    window.toggleFiltroTag = (botao) => {
        const tag = botao.getAttribute("data-tag");
        if (botao.classList.contains("selected")) {
            botao.classList.remove("selected");
            tagsSelecionadas = tagsSelecionadas.filter(t => t !== tag);
        } else {
            botao.classList.add("selected");
            tagsSelecionadas.push(tag);
        }
        renderCardapio();
    };

    window.addMenuQtd = (id) => {
        carrinho[id] = (carrinho[id] || 0) + 1;
        updateInterface();
    };

    window.removeMenuQtd = (id) => {
        if (carrinho[id] && carrinho[id] > 0) {
            carrinho[id] -= 1;
            if (carrinho[id] === 0) delete carrinho[id];
        }
        updateInterface();
    };

    // ABRE ESPECIFICAÇÕES NO FLUXO DA DIREITA
    window.abrirDrawerDetalhes = (id) => {
        const p = produtos.find(x => x.id === id);
        if (!p) return;

        cardapio.classList.remove("active");
        const qtdAtual = carrinho[p.id] || 0;

        conteudoDetalhes.innerHTML = `
            <div class="detalhes-conteudo-box">
                <img class="img-detalhe-grande" src="${p.img}" alt="${p.nome}">
                <div class="corpo-detalhe-grande">
                    <h2 style="color:var(--roxo); font-family:var(--fonte-titulo); margin-bottom:10px;">${p.nome}</h2>
                    
                    <div class="detalhes-tags-container" style="margin-bottom: 15px;">
                        ${p.tags.map(t => `<span class="tag-detalhe-badge" style="background:var(--verde-claro); color:var(--verde); padding:5px 12px; border-radius:50px; margin-right:5px; font-size:1rem; font-weight:600;">🌿 ${t}</span>`).join("")}
                    </div>

                    <p style="line-height:1.5; margin-bottom:15px;">
                        <strong>Ingredientes Selecionados:</strong><br>
                        ${p.ingredientes}
                    </p>
                    
                    <p style="background:#fff7f2; padding:15px; border-radius:12px; border:1px dashed var(--laranja-claro); line-height:1.4;">
                        <strong>Tabela Nutricional (Porção):</strong><br>
                        <span style="color:#444;">${p.nutricional}</span>
                    </p>
                    
                    <h2 style="color:var(--verde); margin-top:20px; font-weight:700;">R$ ${p.preco.toFixed(2)}</h2>
                </div>
                
                <div style="margin-top:30px; border-top:1px solid #eee; padding-top:15px;">
                    <p style="text-align:center; font-size:1rem; margin-bottom:10px; font-weight:600; color:#555;">Quantidade no pedido:</p>
                    <div class="controle-carrinho-btn" style="max-width:180px; margin:0 auto; justify-content:space-between;">
                        <button class="btn-ctrl-menos" style="width:32px; height:32px; font-size:1.2rem;" onclick="removeMenuQtd(${p.id}); atualizarContadorInternoDetalhe(${p.id})">-</button>
                        <div class="qtd-contador-menu" id="detalhe-qtd-${p.id}" style="font-size:1.3rem; font-weight:700;">${qtdAtual}</div>
                        <button class="btn-ctrl-mais" style="width:32px; height:32px; font-size:1.2rem;" onclick="addMenuQtd(${p.id}); atualizarContadorInternoDetalhe(${p.id})">+</button>
                    </div>
                </div>
            </div>
        `;

        modalDetalhes.classList.remove("drawer-left");
        modalDetalhes.classList.add("drawer-right");
        modalDetalhes.classList.add("active");
        overlay.classList.add("active");
    };

    window.atualizarContadorInternoDetalhe = (id) => {
        const el = document.getElementById(`detalhe-qtd-${id}`);
        if (el) el.textContent = carrinho[id] || 0;
    };

    function renderCardapio() {
        let produtosFiltrados = produtos;
        if (tagsSelecionadas.length > 0) {
            produtosFiltrados = produtos.filter(p => 
                tagsSelecionadas.every(tag => p.tags.includes(tag))
            );
        }

        if (produtosFiltrados.length === 0) {
            lista.innerHTML = `<p style="text-align:center; padding:30px; color:#999;">Nenhum lanchinho encontrado.</p>`;
            return;
        }

        lista.innerHTML = produtosFiltrados.map(p => {
            const quantidade = carrinho[p.id] || 0;
            return `
                <div class="item-menu-card">
                    <div class="item-menu-esq">
                        <div class="item-menu-nome">${p.nome}</div>
                        <div class="item-menu-ingredientes"><strong>Ingredientes:</strong> ${p.ingredientes}</div>
                        <div class="item-menu-nutricional">📊 ${p.nutricional}</div>
                        <div class="item-menu-preco">R$ ${p.preco.toFixed(2)}</div>
                    </div>
                    
                    <div class="item-menu-dir">
                        <img class="item-menu-placeholder-img" src="${p.img}" alt="${p.nome}" onclick="abrirDrawerDetalhes(${p.id})" title="Clique para ver detalhes">
                        <div class="controle-carrinho-btn">
                            <button class="btn-ctrl-menos" onclick="removeMenuQtd(${p.id})">-</button>
                            <div class="qtd-contador-menu">${quantidade}</div>
                            <button class="btn-ctrl-mais" onclick="addMenuQtd(${p.id})">+</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    function updateInterface() {
        renderCardapio();
        let totalAcumulado = 0;
        let totalItensContador = 0;
        let htmlCarrinho = "";

        produtos.forEach(p => {
            const qtd = carrinho[p.id] || 0;
            if (qtd > 0) {
                const subtotalItem = p.preco * qtd;
                totalAcumulado += subtotalItem;
                totalItensContador += qtd;
                
                htmlCarrinho += `
                    <div class="item-carrinho">
                        <div>
                            <strong>${p.nome}</strong><br>
                            <span style="font-size:0.85rem; color:#666;">${qtd}x R$ ${p.preco.toFixed(2)}</span>
                        </div>
                        <div style="font-weight:600; font-size:0.95rem; margin-right:10px;">R$ ${subtotalItem.toFixed(2)}</div>
                        <button onclick="removerItemCompletoDoCarrinho(${p.id})">✖</button>
                    </div>
                `;
            }
        });

        itens.innerHTML = htmlCarrinho || `<p style="text-align:center; color:#999; padding:20px;">Seu carrinho ainda está vazio.</p>`;
        count.textContent = totalItensContador;
        totalEl.textContent = "Total: R$ " + totalAcumulado.toFixed(2);
    }

    window.removerItemCompletoDoCarrinho = (id) => {
        delete carrinho[id];
        updateInterface();
    };

    window.comprarWhatsapp = () => {
        let itensPedidos = [];
        let totalGeral = 0;

        produtos.forEach(p => {
            const qtd = carrinho[p.id] || 0;
            if (qtd > 0) {
                const sub = p.preco * qtd;
                totalGeral += sub;
                itensPedidos.push(`• ${qtd}x ${p.nome} - (R$ ${p.preco.toFixed(2)} un) -> Subtotal: R$ ${sub.toFixed(2)}`);
            }
        });

        if (itensPedidos.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        let mensagemPronta = "Olá Luciana! Gostaria de encomendar os seguintes lanches saudáveis na Nutri4Kids:%0A%0A";
        mensagemPronta += itensPedidos.join("%0A");
        mensagemPronta += `%0A%0A*Total Geral do Pedido: R$ ${totalGeral.toFixed(2)}*`;

        window.open("https://wa.me/5534993340676?text=" + mensagemPronta, "_blank");
    };

    setInterval(() => {
        const r = document.querySelectorAll(".review");
        if (!r.length) return;
        let i = [...r].findIndex(x => x.classList.contains("active"));
        r[i].classList.remove("active");
        r[(i + 1) % r.length].classList.add("active");
    }, 4000);

    renderCardapio();
    updateInterface();
});