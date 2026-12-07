/* ====================================== */
/* GRAVITY - SISTEMA DE PARTICIPAÇÃO */
/* ====================================== */

const GravityParticipacao = (() => {

    const CHAVE = "gravity_participacao_v1";


    /* ====================================== */
    /* LISTA DE COLABORADORES */
    /* ====================================== */

    const colaboradores = [
        { id: 1, nome: "Adriana Lopes" },
        { id: 2, nome: "Alexandre Teixeira" },
        { id: 3, nome: "Aline Peixoto" },
        { id: 4, nome: "Amanda Torres" },
        { id: 5, nome: "André Vasconcelos" },
        { id: 6, nome: "Antônio Figueiredo" },
        { id: 7, nome: "Beatriz Campos" },
        { id: 8, nome: "Bruno Siqueira" },
        { id: 9, nome: "Camila Rodrigues" },
        { id: 10, nome: "Carlos Magalhães" },
        { id: 11, nome: "Cláudio Barbosa" },
        { id: 12, nome: "Daniel Moura" },
        { id: 13, nome: "Denise Castro" },
        { id: 14, nome: "Eduardo Carvalho" },
        { id: 15, nome: "Fábio Correia" },
        { id: 16, nome: "Felipe Andrade" },
        { id: 17, nome: "Fernando Guimarães" },
        { id: 18, nome: "Gabriel Nogueira" },
        { id: 19, nome: "Gustavo Amaral" },
        { id: 20, nome: "Helena Pacheco" },
        { id: 21, nome: "Henrique Melo" },
        { id: 22, nome: "Isabela Duarte" },
        { id: 23, nome: "João Vitor Santana" },
        { id: 24, nome: "José Augusto Pinto" },
        { id: 25, nome: "Juliana Martins" },
        { id: 26, nome: "Larissa Borges" },
        { id: 27, nome: "Leonardo Cunha" },
        { id: 28, nome: "Letícia Gomes" },
        { id: 29, nome: "Lucas Moreira" },
        { id: 30, nome: "Marcelo Azevedo" },
        { id: 31, nome: "Márcia Almeida" },
        { id: 32, nome: "Mariana Dias" },
        { id: 33, nome: "Matheus Rezende" },
        { id: 34, nome: "Mônica Vieira" },
        { id: 35, nome: "Natália Reis" },
        { id: 36, nome: "Patrícia Ribeiro" },
        { id: 37, nome: "Paulo Tavares" },
        { id: 38, nome: "Pedro Henrique Lima" },
        { id: 39, nome: "Priscila Neves" },
        { id: 40, nome: "Rafael Mendes" },
        { id: 41, nome: "Regina Albuquerque" },
        { id: 42, nome: "Renata Cardoso" },
        { id: 43, nome: "Ricardo Cavalcante" },
        { id: 44, nome: "Ricardo Monteiro" },
        { id: 45, nome: "Roberto Fernandes" },
        { id: 46, nome: "Rodrigo Costa" },
        { id: 47, nome: "Sandra Moraes" },
        { id: 48, nome: "Sérgio Machado" },
        { id: 49, nome: "Tatiane Oliveira" },
        { id: 50, nome: "Thiago Batista" },
        { id: 51, nome: "Vanessa Freitas" },
        { id: 52, nome: "Vera Lúcia Ramos" },
        { id: 53, nome: "Vinícius Rocha" }
    ];


   /* ====================================== */
/* INICIATIVAS INTERNAS */
/* ====================================== */

const iniciativas = [
    "Participação em eventos",
    "Participou de reuniões estratégicas",
    "Apoio na organização de eventos",
    "Envio de sugestões pelo portal",
    "Respondeu ao questionário interno",
    "Participou de treinamentos",
    "Participou de workshops",
    "Contribuiu com ideias inovadoras",
    "Participou de campanhas internas",
    "Apoiou a integração de novos colaboradores",
    "Contribuiu com melhorias internas",
    "Participou de dinâmicas em equipe",
    "Enviou feedbacks construtivos",
    "Participou de projetos internos"
];


    /* ====================================== */
    /* PARTICIPAÇÕES INICIAIS */
    /* ====================================== */

    function criarDadosIniciais() {

        return colaboradores.slice(0, 36).map(colaborador => ({

            colaboradorId: colaborador.id,

            iniciativa: "Participação inicial",

            data: null

        }));

    }


    /* ====================================== */
    /* CARREGAR DADOS */
    /* ====================================== */

    function carregar() {

        const dados = localStorage.getItem(CHAVE);

        if (dados === null) {

            const iniciais = criarDadosIniciais();

            localStorage.setItem(
                CHAVE,
                JSON.stringify(iniciais)
            );

            return iniciais;

        }

        return JSON.parse(dados);

    }


    /* ====================================== */
    /* CALCULAR INDICADORES */
    /* ====================================== */

    function indicadores() {

        const registros = carregar();

        const idsValidos = new Set(
            colaboradores.map(item => item.id)
        );

        const participantes = new Set(

            registros
                .map(item => item.colaboradorId)
                .filter(id => idsValidos.has(id))

        );

        const total = colaboradores.length;

        const quantidade = participantes.size;

        return {

            total: total,

            participaram: quantidade,

            pendentes: total - quantidade,

            porcentagem: Math.round(
                quantidade / total * 100
            ),

            concluido: quantidade === total,

            participantes: participantes

        };

    }


    /* ====================================== */
    /* REGISTRAR PARTICIPANTES */
    /* ====================================== */

    function registrar(ids, iniciativa) {

        if (!iniciativas.includes(iniciativa)) {

            return 0;

        }

        const registros = carregar();

        let adicionados = 0;

        ids.forEach(id => {

            const existe = colaboradores.some(
                colaborador => colaborador.id === id
            );

            const duplicado = registros.some(item =>

                item.colaboradorId === id &&
                item.iniciativa === iniciativa

            );

            if (existe && !duplicado) {

                registros.push({

                    colaboradorId: id,

                    iniciativa: iniciativa,

                    data: new Date().toISOString()

                });

                adicionados++;

            }

        });

        localStorage.setItem(
            CHAVE,
            JSON.stringify(registros)
        );

        window.dispatchEvent(
            new Event("gravity-participacao-atualizada")
        );

        return adicionados;

    }


    /* ====================================== */
    /* SINCRONIZAR ENTRE AS ABAS */
    /* ====================================== */

    window.addEventListener("storage", event => {

        if (event.key === CHAVE || event.key === null) {

            window.dispatchEvent(
                new Event("gravity-participacao-atualizada")
            );

        }

    });


 

    /* ====================================== */
/* ZERAR PARTICIPAÇÕES */
/* ====================================== */

function zerar() {

    localStorage.setItem(
        CHAVE,
        JSON.stringify([])
    );

    window.dispatchEvent(
        new Event("gravity-participacao-atualizada")
    );

}
   /* ====================================== */
/* DISPONIBILIZAR INFORMAÇÕES */
/* ====================================== */

return {

    colaboradores,

    iniciativas,

    carregar,

    indicadores,

    registrar,

    zerar

};

})();
