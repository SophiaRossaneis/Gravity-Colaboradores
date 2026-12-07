/* ====================================== */
/* CONQUISTA COLETIVA */
/* ====================================== */

(() => {

    const circulo = document.getElementById(
        "conquista-bolinhas"
    );

    if (!circulo) return;


    /* CRIAR AS BOLINHAS */

    function criarBolinhas() {

        const dados = GravityParticipacao.indicadores();

        circulo.replaceChildren();

        for (let i = 0; i < dados.total; i++) {

            const angulo =
                (i / dados.total) * Math.PI * 2
                - Math.PI / 2;

            const x = 50 + 47 * Math.cos(angulo);

            const y = 50 + 47 * Math.sin(angulo);

            const bolinha = document.createElement("span");

            bolinha.classList.add("conquista-bolinha");

            bolinha.style.left = `${x}%`;

            bolinha.style.top = `${y}%`;

            circulo.appendChild(bolinha);

        }

    }


    /* ATUALIZAR A CONQUISTA */

    function atualizarConquista() {

        const dados = GravityParticipacao.indicadores();

        const bolinhas = circulo.querySelectorAll(
            ".conquista-bolinha"
        );

        bolinhas.forEach((bolinha, index) => {

            bolinha.classList.toggle(

                "preenchida",

                index < dados.participaram

            );

        });


        /* PORCENTAGEM */

        document.getElementById(
            "conquista-percentual"
        ).textContent = dados.porcentagem;


        /* CONTADOR */

        document.getElementById(
            "conquista-contador"
        ).textContent =

            `${dados.participaram}/${dados.total}`;


        /* MENSAGEM */

        const mensagem = document.getElementById(
            "conquista-mensagem"
        );

        mensagem.replaceChildren();

        if (dados.concluido) {

            mensagem.textContent =
                "Alcançamos nossa conquista coletiva!";

        } else {

            const destaque = document.createElement("span");

            destaque.id = "conquista-pendentes";

            destaque.textContent = dados.pendentes === 1

                ? "1 colaborador"

                : `${dados.pendentes} colaboradores`;

            mensagem.append(

                dados.pendentes === 1 ? "Falta " : "Faltam ",

                destaque,

                " para alcançarmos nossa conquista coletiva."

            );

        }


        /* RECOMPENSA */

        const recompensa = document.getElementById(
            "conquista-recompensa"
        );

        const status = document.getElementById(
            "recompensa-status"
        );

        const cadeado = document.getElementById(
            "recompensa-cadeado"
        );

        recompensa.classList.toggle(
            "desbloqueada",
            dados.concluido
        );

        if (dados.concluido) {

            status.textContent =
                "Recompensa desbloqueada!";

            cadeado.src =
                "./imagens/svgs/cadeado-aberto.svg";

            cadeado.alt = "Desbloqueada";

        } else {

            status.textContent =
                "Recompensa bloqueada";

            cadeado.src =
                "./imagens/svgs/cadeado.svg";

            cadeado.alt = "Bloqueada";

        }

    }


    /* INICIAR */

    criarBolinhas();

    atualizarConquista();


    /* RECEBER ATUALIZAÇÕES DO RH */

    window.addEventListener(

        "gravity-participacao-atualizada",

        atualizarConquista

    );

})();