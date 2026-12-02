

/* ======================================
   FUNCIONALIDADES DE ACESSIBILIDADE
   MPX BRASIL
====================================== */

$(document).ready(function () {

    const $html = $("html");
    const $body = $("body");

    const $botaoFonte = $("#aumentar-fonte");
    const $botaoContraste = $("#alto-contraste");

    /* ==================================
       AUMENTAR FONTE
    ================================== */

    let tamanhoFonte = 100;

    $botaoFonte.on("click", function () {

        tamanhoFonte += 10;

        // Retorna ao tamanho original
        // depois de atingir 200%.

        if (tamanhoFonte > 200) {

            tamanhoFonte = 100;

        }

        // Altera o tamanho da fonte raiz.

        $html.css("font-size", tamanhoFonte + "%");

        // Identifica quando a fonte está ampliada.

        $body.toggleClass(
            "fonte-ampliada",
            tamanhoFonte > 100
        );

        // Atualiza a descrição de acessibilidade.

        $botaoFonte.attr(
            "aria-label",
            tamanhoFonte === 200
                ? "Restaurar tamanho original da fonte"
                : "Aumentar fonte. Tamanho atual: "
                  + tamanhoFonte + "%"
        );

    });


    /* ==================================
       ALTO CONTRASTE
    ================================== */

    $botaoContraste.on("click", function () {

        // Adiciona ou remove a classe do body.

        $body.toggleClass("alto-contraste");

        // Verifica se o contraste está ativado.

        const contrasteAtivo =
            $body.hasClass("alto-contraste");

        // Atualiza o estado de acessibilidade.

        $botaoContraste.attr(
            "aria-pressed",
            contrasteAtivo ? "true" : "false"
        );

    });

});
