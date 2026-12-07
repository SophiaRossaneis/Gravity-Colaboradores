/* ====================================== */
/* GRAVITY - CADASTRO DE USUÁRIOS */
/* ====================================== */

const GravityUsuarios = (() => {

    /* GERAR E-MAIL CORPORATIVO */

    function gerarEmail(nome) {

        return nome
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, ".") + "@gravity.com";

    }


    /* ACESSO DO RH E GESTÃO */

    const rh = {

        id: "rh",

        nome: "RH e Gestão",

        email: "rh@gravity.com",

        senha: "123456",

        cargo: "RH / Gestão",

        permissao: "rh",

        foto: "./imagens/outros/gravity_perfil.png"

    };


    /* ACESSO DOS 53 COLABORADORES */

    const colaboradores = GravityParticipacao.colaboradores.map(
        colaborador => ({

            id: colaborador.id,

            nome: colaborador.nome,

            email: gerarEmail(colaborador.nome),

            senha: "123456",

            cargo: "Colaborador",

            permissao: "colaborador",

            foto: "./imagens/outros/gravity_perfil.png"

        })
    );


    /* LISTA COMPLETA DE USUÁRIOS */

    const usuarios = [

        rh,

        ...colaboradores

    ];


    /* VALIDAR LOGIN */

    function validar(email, senha) {

        return usuarios.find(usuario =>

            usuario.email === email.trim().toLowerCase() &&

            usuario.senha === senha

        ) || null;

    }


    return {

        usuarios,

        validar

    };

})();