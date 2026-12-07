/* ====================================== */
/* GRAVITY - PORTAL DOS COLABORADORES */
/* ====================================== */
/* VERIFICAR PERMISSÃO DO COLABORADOR */

const usuarioColaborador = GravityAuth.proteger("colaborador");

(() => {

    /* ====================================== */
    /* MENU E LINKS DO FOOTER */
    /* ====================================== */

    const linksMenu = document.querySelectorAll(
        ".menu nav a"
    );

    const linksFooter = document.querySelectorAll(
        ".footer-links a"
    );

    const linksNavegacao = [
        ...linksMenu,
        ...linksFooter
    ];


    /* ATIVAR LINK SELECIONADO */

    function ativarLink(destino) {

        linksNavegacao.forEach(link => {

            const ativo =
                link.getAttribute("href") === destino;

            link.classList.toggle(
                "ativo",
                ativo
            );

            if (ativo) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    /* SINCRONIZAR MENU E FOOTER */

    linksNavegacao.forEach(link => {

        link.addEventListener("click", () => {

            const destino = link.getAttribute("href");

            ativarLink(destino);

        });

    });


    /* MANTER SELEÇÃO AO ATUALIZAR */

    if (window.location.hash) {

        ativarLink(window.location.hash);

    }


    /* ATUALIZAR QUANDO O HASH MUDAR */

    window.addEventListener("hashchange", () => {

        ativarLink(window.location.hash);

    });


    /* BOTÃO DO BANNER */

    const botaoHero = document.querySelector(
        ".btn-hero"
    );

    if (botaoHero) {

        botaoHero.addEventListener("click", () => {

            ativarLink("#novidades");

        });

    }


    /* ====================================== */
    /* MISSÃO, VISÃO E VALORES */
    /* ====================================== */

    const cardsCultura = document.querySelectorAll(
        ".cultura-card"
    );


    cardsCultura.forEach(card => {

        card.addEventListener("click", () => {

            const estavaFixado =
                card.classList.contains("fixado");


            /* REMOVER SELEÇÃO ANTERIOR */

            cardsCultura.forEach(item => {

                item.classList.remove("fixado");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });


            /* FIXAR CARD SELECIONADO */

            if (!estavaFixado) {

                card.classList.add("fixado");

                card.setAttribute(
                    "aria-pressed",
                    "true"
                );

            }

        });

    });


    /* ====================================== */
    /* DEPOIMENTO SEMANAL */
    /* ====================================== */

    const cardDepoimento = document.querySelector(
        ".depoimento-card"
    );

    if (cardDepoimento) {

        cardDepoimento.addEventListener("click", () => {

            const fixado =
                cardDepoimento.classList.toggle(
                    "fixado"
                );

            cardDepoimento.setAttribute(
                "aria-pressed",
                String(fixado)
            );

        });

    }


    /* ====================================== */
    /* QUESTIONÁRIOS E SUGESTÕES */
    /* ====================================== */

    const botoesSugestoes = document.querySelectorAll(
        ".sugestoes-btn"
    );


    botoesSugestoes.forEach(botao => {

        botao.addEventListener("click", event => {


            /* REMOVER CLIQUE ANTERIOR */

            botoesSugestoes.forEach(item => {

                item.classList.remove("click");

            });


            /* ATIVAR EFEITO DE CLIQUE */

            botao.classList.add("click");


            /* VERIFICAR LINK */

            const link = botao.getAttribute("href");

            if (

                !link ||

                link.trim() === "" ||

                link === "#"

            ) {

                event.preventDefault();

            }

        });

    });


    /* ====================================== */
    /* CONQUISTA COLETIVA */
    /* ====================================== */

    const circulo = document.getElementById(
        "conquista-bolinhas"
    );

    const percentual = document.getElementById(
        "conquista-percentual"
    );

    const contador = document.getElementById(
        "conquista-contador"
    );

    const mensagem = document.getElementById(
        "conquista-mensagem"
    );

    const recompensa = document.getElementById(
        "conquista-recompensa"
    );

    const recompensaStatus = document.getElementById(
        "recompensa-status"
    );

    const cadeado = document.getElementById(
        "recompensa-cadeado"
    );


    /* ====================================== */
    /* CRIAR BOLINHAS */
    /* ====================================== */

    function criarBolinhas(total) {

        if (!circulo) return;

        circulo.replaceChildren();


        for (let i = 0; i < total; i++) {

            const angulo =

                (i / total) * Math.PI * 2

                - Math.PI / 2;


            /* POSIÇÃO DE CADA BOLINHA */

            const x = 50 + 47 * Math.cos(angulo);

            const y = 50 + 47 * Math.sin(angulo);


            /* CRIAR ELEMENTO */

            const bolinha = document.createElement(
                "span"
            );

            bolinha.classList.add(
                "conquista-bolinha"
            );

            bolinha.style.left = `${x}%`;

            bolinha.style.top = `${y}%`;

            circulo.appendChild(bolinha);

        }

    }


    /* ====================================== */
    /* ATUALIZAR CONQUISTA COLETIVA */
    /* ====================================== */

    function atualizarConquista() {

        if (!circulo) return;


        /* VERIFICAR ARQUIVO COMPARTILHADO */

        if (typeof GravityParticipacao === "undefined") {

            console.error(
                "O arquivo participacao.js não foi carregado."
            );

            if (mensagem) {

                mensagem.textContent =
                    "Não foi possível carregar a participação.";

            }

            return;

        }


        /* BUSCAR DADOS REGISTRADOS PELO RH */

        const dados =
            GravityParticipacao.indicadores();


        /* CRIAR OU ATUALIZAR BOLINHAS */

        if (circulo.children.length !== dados.total) {

            criarBolinhas(dados.total);

        }


        const bolinhas = circulo.querySelectorAll(
            ".conquista-bolinha"
        );


        bolinhas.forEach((bolinha, index) => {

            bolinha.classList.toggle(

                "preenchida",

                index < dados.participaram

            );

        });


        /* ====================================== */
        /* ATUALIZAR PORCENTAGEM */
        /* ====================================== */

        if (percentual) {

            percentual.textContent =
                dados.porcentagem;

        }


        /* ====================================== */
        /* ATUALIZAR CONTADOR */
        /* ====================================== */

        if (contador) {

            contador.textContent =

                `${dados.participaram}/${dados.total}`;

        }


        /* ====================================== */
        /* ATUALIZAR MENSAGEM */
        /* ====================================== */

        if (mensagem) {

            mensagem.replaceChildren();


            if (dados.concluido) {

                mensagem.textContent =

                    "Alcançamos nossa conquista coletiva!";

            } else {

                const destaque = document.createElement(
                    "span"
                );

                destaque.id = "conquista-pendentes";

                destaque.textContent =

                    dados.pendentes === 1

                        ? "1 colaborador"

                        : `${dados.pendentes} colaboradores`;


                mensagem.append(

                    dados.pendentes === 1
                        ? "Falta "
                        : "Faltam ",

                    destaque,

                    " para alcançarmos nossa conquista coletiva."

                );

            }

        }


        /* ====================================== */
        /* ATUALIZAR RECOMPENSA */
        /* ====================================== */

        if (recompensa) {

            recompensa.classList.toggle(

                "desbloqueada",

                dados.concluido

            );

        }


        /* RECOMPENSA DESBLOQUEADA */

        if (dados.concluido) {

            if (recompensaStatus) {

                recompensaStatus.textContent =

                    "Recompensa desbloqueada!";

            }

            if (cadeado) {

                cadeado.src =

                    "./imagens/svgs/cadeado-aberto.svg";

                cadeado.alt = "Desbloqueada";

            }


        /* RECOMPENSA BLOQUEADA */

        } else {

            if (recompensaStatus) {

                recompensaStatus.textContent =

                    "Recompensa bloqueada";

            }

            if (cadeado) {

                cadeado.src =

                    "./imagens/svgs/cadeado.svg";

                cadeado.alt = "Bloqueada";

            }

        }

    }


    /* ====================================== */
    /* CARREGAR CONQUISTA AO ABRIR A PÁGINA */
    /* ====================================== */

    atualizarConquista();


    /* ====================================== */
    /* RECEBER ATUALIZAÇÕES DO RH */
    /* ====================================== */

    window.addEventListener(

        "gravity-participacao-atualizada",

        atualizarConquista

    );


    /* ATUALIZAR AO VOLTAR PARA A PÁGINA */

    window.addEventListener(

        "focus",

        atualizarConquista

    );


    window.addEventListener(

        "pageshow",

        atualizarConquista

    );


    document.addEventListener(

        "visibilitychange",

        () => {

            if (!document.hidden) {

                atualizarConquista();

            }

        }

    );


    /* ====================================== */
    /* REDES SOCIAIS DO FOOTER */
    /* ====================================== */

    const redesFooter = document.querySelectorAll(
        ".footer-redes a"
    );


    redesFooter.forEach(link => {

        link.addEventListener("click", event => {

            const endereco = link.getAttribute(
                "href"
            );


            /* EVITAR ABRIR LINKS VAZIOS */

            if (

                !endereco ||

                endereco.trim() === "" ||

                endereco === "#"

            ) {

                event.preventDefault();

            }

        });

    });

})();