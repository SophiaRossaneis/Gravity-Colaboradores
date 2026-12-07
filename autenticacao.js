/* ====================================== */
/* GRAVITY - SISTEMA DE AUTENTICAÇÃO */
/* ====================================== */

const GravityAuth = (() => {

    const CHAVE = "gravity_usuario_logado";


    /* REALIZAR LOGIN */

    function entrar(email, senha, lembrar = false) {

        const usuario = GravityUsuarios.validar(
            email,
            senha
        );

        if (!usuario) return false;


        const sessao = {

            id: usuario.id,

            nome: usuario.nome,

            email: usuario.email,

            cargo: usuario.cargo,

            permissao: usuario.permissao,

            foto: usuario.foto

        };


        localStorage.removeItem(CHAVE);

        sessionStorage.removeItem(CHAVE);


        const armazenamento = lembrar

            ? localStorage

            : sessionStorage;


        armazenamento.setItem(

            CHAVE,

            JSON.stringify(sessao)

        );


        redirecionar(sessao);

        return true;

    }


    /* RECUPERAR USUÁRIO CONECTADO */

    function usuarioAtual() {

        const dados =

            sessionStorage.getItem(CHAVE) ||

            localStorage.getItem(CHAVE);


        if (!dados) return null;

        try {

            return JSON.parse(dados);

        } catch {

            return null;

        }

    }


    /* REDIRECIONAR CONFORME PERMISSÃO */

    function redirecionar(usuario) {

        if (usuario.permissao === "rh") {

            window.location.replace("rh.html");

        } else {

            window.location.replace("colaboradores.html");

        }

    }


    /* VERIFICAR ACESSO À PÁGINA */

    function proteger(permissaoNecessaria) {

        const usuario = usuarioAtual();


        if (!usuario) {

            window.location.replace("login.html");

            return null;

        }


        if (usuario.permissao !== permissaoNecessaria) {

            redirecionar(usuario);

            return null;

        }


        return usuario;

    }


    /* ENCERRAR SESSÃO */

    function sair() {

        sessionStorage.removeItem(CHAVE);

        localStorage.removeItem(CHAVE);

        window.location.replace("login.html");

    }


    /* DISPONIBILIZAR FUNÇÕES */

    return {

        entrar,

        usuarioAtual,

        redirecionar,

        proteger,

        sair

    };

})();