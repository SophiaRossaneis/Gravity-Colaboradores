// Selecionar os links do menu
/* VERIFICAR PERMISSÃO DO RH */

const usuarioRH = GravityAuth.proteger("rh");
const linksMenu = document.querySelectorAll(".menu-links a");


// Efeito permanente após o clique

linksMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        linksMenu.forEach(function (item) {

            item.classList.remove("ativo");

        });

        link.classList.add("ativo");

    });

});

// ======================================
// MENU DE NAVEGAÇÃO
// ======================================

const botoesMenu = document.querySelectorAll(".menu nav a");

botoesMenu.forEach(function (botao) {

    botao.addEventListener("click", function () {

        // Remove a seleção dos outros botões

        botoesMenu.forEach(function (item) {

            item.classList.remove("click");

        });

        // Mantém o botão selecionado

        botao.classList.add("click");

    });

});


// ======================================
// MISSÃO, VISÃO E VALORES
// ======================================

const cardsCultura = document.querySelectorAll(".cultura-card");

cardsCultura.forEach(function (card) {

    card.addEventListener("click", function () {

        // Verifica se o card já está fixado

        const estavaFixado = card.classList.contains("fixado");


        // Libera os outros cards

        cardsCultura.forEach(function (item) {

            item.classList.remove("fixado");

            item.setAttribute("aria-pressed", "false");

        });


        // Fixa o card selecionado

        if (!estavaFixado) {

            card.classList.add("fixado");

            card.setAttribute("aria-pressed", "true");

        }

    });

});

/* ====================================== */
/* DEPOIMENTO SEMANAL */
/* ====================================== */

const cardDepoimento = document.querySelector(".depoimento-card");

if (cardDepoimento) {

    cardDepoimento.addEventListener("click", function () {

        const fixado = cardDepoimento.classList.toggle("fixado");

        cardDepoimento.setAttribute("aria-pressed", String(fixado));

    });

}

/* ====================================== */
/* BOTÕES DE QUESTIONÁRIOS E SUGESTÕES */
/* ====================================== */

const botoesSugestoes = document.querySelectorAll(".sugestoes-btn");

botoesSugestoes.forEach(function (botao) {

    botao.addEventListener("click", function (event) {

        botoesSugestoes.forEach(function (item) {

            item.classList.remove("click");

        });

        botao.classList.add("click");


        /* IMPEDIR ABERTURA SEM LINK */

        const link = botao.getAttribute("href");

        if (!link || link.trim() === "" || link === "#") {

            event.preventDefault();

        }

    });

});

/* ====================================== */
/* GERENCIAR PARTICIPANTES - RH */
/* ====================================== */

(() => {

    const formulario = document.getElementById(
        "form-participacao"
    );

    if (!formulario) return;


    /* ELEMENTOS */

    const abrirIniciativas = document.getElementById(
        "abrir-iniciativas"
    );

    const listaIniciativas = document.getElementById(
        "lista-iniciativas"
    );

    const textoIniciativa = document.getElementById(
        "iniciativa-selecionada"
    );

    const campoBusca = document.getElementById(
        "buscar-colaborador"
    );

    const resultados = document.getElementById(
        "resultado-colaboradores"
    );

    const listaSelecionados = document.getElementById(
        "colaboradores-selecionados"
    );

    const contador = document.getElementById(
        "total-selecionados"
    );

    const feedback = document.getElementById(
        "gerenciar-feedback"
    );


    /* VARIÁVEIS */

    let iniciativaSelecionada = "";

    const selecionados = new Set();


    /* ====================================== */
    /* ATUALIZAR INDICADORES */
    /* ====================================== */

    function atualizarIndicadores() {

        const dados = GravityParticipacao.indicadores();

        document.getElementById(
            "rh-total"
        ).textContent = dados.total;

        document.getElementById(
            "rh-participaram"
        ).textContent = dados.participaram;

        document.getElementById(
            "rh-pendentes"
        ).textContent = dados.pendentes;

    }


    /* ====================================== */
    /* MENU DE INICIATIVAS */
    /* ====================================== */

    function fecharIniciativas() {

        listaIniciativas.hidden = true;

        abrirIniciativas.classList.remove("aberto");

        abrirIniciativas.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    GravityParticipacao.iniciativas.forEach(iniciativa => {

        const opcao = document.createElement("button");

        opcao.type = "button";

        opcao.className = "gerenciar-opcao";

        opcao.textContent = iniciativa;

        opcao.setAttribute("aria-pressed", "false");


        opcao.addEventListener("click", () => {

            iniciativaSelecionada = iniciativa;

            textoIniciativa.textContent = iniciativa;

            listaIniciativas
                .querySelectorAll(".gerenciar-opcao")
                .forEach(item => {

                    item.classList.remove("selecionada");

                    item.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });

            opcao.classList.add("selecionada");

            opcao.setAttribute("aria-pressed", "true");

            fecharIniciativas();

            abrirIniciativas.focus();

        });

        listaIniciativas.appendChild(opcao);

    });


    abrirIniciativas.addEventListener("click", () => {

        const abrir = listaIniciativas.hidden;

        listaIniciativas.hidden = !abrir;

        abrirIniciativas.classList.toggle(
            "aberto",
            abrir
        );

        abrirIniciativas.setAttribute(
            "aria-expanded",
            String(abrir)
        );

        resultados.hidden = true;

    });


    /* ====================================== */
    /* PESQUISAR COLABORADORES */
    /* ====================================== */

    function normalizar(texto) {

        return texto
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

    }


    function pesquisarColaboradores() {

        const busca = normalizar(campoBusca.value);

        const dados = GravityParticipacao.indicadores();

        resultados.replaceChildren();

        const encontrados =
            GravityParticipacao.colaboradores.filter(

                colaborador =>

                    normalizar(colaborador.nome)
                        .includes(busca)

            );


        /* NENHUM RESULTADO */

        if (encontrados.length === 0) {

            const aviso = document.createElement("p");

            aviso.className = "gerenciar-sem-resultados";

            aviso.textContent =
                "Nenhum colaborador encontrado.";

            resultados.appendChild(aviso);

            resultados.hidden = false;

            return;

        }


        /* MOSTRAR COLABORADORES */

        encontrados.forEach(colaborador => {

            const pessoa = document.createElement("label");

            pessoa.className = "gerenciar-pessoa";


            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.checked = selecionados.has(
                colaborador.id
            );


            const info = document.createElement("span");

            info.className = "gerenciar-pessoa-info";


            const nome = document.createElement("strong");

            nome.textContent = colaborador.nome;


            const status = document.createElement("small");

            const participou = dados.participantes.has(
                colaborador.id
            );

            status.textContent = participou

                ? "Já participou"

                : "Participação pendente";

            if (participou) {

                status.classList.add("ja-participou");

            }


            /* SELECIONAR */

            checkbox.addEventListener("change", () => {

                if (checkbox.checked) {

                    selecionados.add(colaborador.id);

                } else {

                    selecionados.delete(colaborador.id);

                }

                atualizarSelecionados();

            });


            info.append(nome, status);

            pessoa.append(checkbox, info);

            resultados.appendChild(pessoa);

        });

        resultados.hidden = false;

    }


    campoBusca.addEventListener(
        "input",
        pesquisarColaboradores
    );

    campoBusca.addEventListener("focus", () => {

        fecharIniciativas();

        pesquisarColaboradores();

    });


    /* ====================================== */
    /* MOSTRAR NOMES SELECIONADOS */
    /* ====================================== */

    function atualizarSelecionados() {

        contador.textContent =

            `${selecionados.size} colaborador(es) selecionado(s)`;

        listaSelecionados.replaceChildren();

        selecionados.forEach(id => {

            const colaborador =
                GravityParticipacao.colaboradores.find(

                    item => item.id === id

                );

            if (!colaborador) return;


            const chip = document.createElement("span");

            chip.className = "gerenciar-chip";


            const nome = document.createElement("span");

            nome.textContent = colaborador.nome;


            const remover = document.createElement("button");

            remover.type = "button";

            remover.textContent = "×";

            remover.setAttribute(

                "aria-label",

                `Remover ${colaborador.nome}`

            );


            remover.addEventListener("click", () => {

                selecionados.delete(id);

                atualizarSelecionados();

                if (!resultados.hidden) {

                    pesquisarColaboradores();

                }

            });

            chip.append(nome, remover);

            listaSelecionados.appendChild(chip);

        });

    }


    /* ====================================== */
    /* FECHAR MENUS */
    /* ====================================== */

    document.addEventListener("click", event => {

        if (!event.target.closest(".gerenciar-dropdown")) {

            fecharIniciativas();

        }

        if (!event.target.closest(".gerenciar-busca")) {

            resultados.hidden = true;

        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (!listaIniciativas.hidden) {

                fecharIniciativas();

                abrirIniciativas.focus();

            }

            if (!resultados.hidden) {

                resultados.hidden = true;

                campoBusca.focus();

                resultados.hidden = true;

            }

        }

    });


    /* ====================================== */
    /* MENSAGENS */
    /* ====================================== */

    function mostrarFeedback(mensagem, erro = false) {

        feedback.textContent = mensagem;

        feedback.classList.toggle("erro", erro);

    }


    /* ====================================== */
    /* REGISTRAR PARTICIPANTES */
    /* ====================================== */

    formulario.addEventListener("submit", event => {

        event.preventDefault();


        /* VALIDAR INICIATIVA */

        if (!iniciativaSelecionada) {

            mostrarFeedback(
                "Selecione uma iniciativa.",
                true
            );

            return;

        }


        /* VALIDAR COLABORADORES */

        if (selecionados.size === 0) {

            mostrarFeedback(
                "Selecione pelo menos um colaborador.",
                true
            );

            return;

        }


        /* REGISTRAR */

        const antes =
            GravityParticipacao.indicadores().participaram;

        const quantidade = GravityParticipacao.registrar(

            Array.from(selecionados),

            iniciativaSelecionada

        );

        const depois =
            GravityParticipacao.indicadores().participaram;


        if (quantidade === 0) {

            mostrarFeedback(

                "Essas participações já foram registradas.",

                true

            );

            return;

        }


        const novosParticipantes = depois - antes;

        mostrarFeedback(

            `${quantidade} registro(s) realizado(s). ` +

            `${novosParticipantes} novo(s) participante(s) na meta coletiva.`

        );


        /* LIMPAR FORMULÁRIO */

        selecionados.clear();

        iniciativaSelecionada = "";

        textoIniciativa.textContent =
            "Selecione a iniciativa...";

        campoBusca.value = "";

        resultados.hidden = true;

        listaIniciativas
            .querySelectorAll(".gerenciar-opcao")
            .forEach(item => {

                item.classList.remove("selecionada");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });


        atualizarSelecionados();

        atualizarIndicadores();

    });


    /* ====================================== */
    /* SINCRONIZAR INDICADORES */
    /* ====================================== */

    window.addEventListener(

        "gravity-participacao-atualizada",

        () => {

            atualizarIndicadores();

            if (!resultados.hidden) {

                pesquisarColaboradores();

            }

        }

    );


    atualizarIndicadores();

})();

/* ====================================== */
/* FOOTER GRAVITY */
/* ====================================== */

(() => {

    const linksFooter = document.querySelectorAll(
        ".footer-links a"
    );

    const linksMenu = document.querySelectorAll(
        ".menu nav a"
    );

    const linksNavegacao = [
        ...linksFooter,
        ...linksMenu
    ];


    /* SINCRONIZAR MENU E FOOTER */

    linksNavegacao.forEach(link => {

        link.addEventListener("click", () => {

            const destino = link.getAttribute("href");

            linksNavegacao.forEach(item => {

                item.classList.toggle(

                    "ativo",

                    item.getAttribute("href") === destino

                );

            });

        });

    });


    /* REDES SOCIAIS */

    const redesFooter = document.querySelectorAll(
        ".footer-redes a"
    );

    redesFooter.forEach(link => {

        link.addEventListener("click", event => {

            const endereco = link.getAttribute("href");

            if (!endereco || endereco.trim() === "") {

                event.preventDefault();

            }

        });

    });

})();

/* ====================================== */
/* ZERAR PARTICIPAÇÃO COLETIVA */
/* ====================================== */

const botaoZerarParticipacao = document.getElementById(
    "zerar-participacao"
);

if (botaoZerarParticipacao) {

    botaoZerarParticipacao.addEventListener("click", () => {

        const confirmar = window.confirm(
            "Deseja realmente zerar todos os registros de participação?"
        );

        if (!confirmar) return;

        GravityParticipacao.zerar();

    });

}