    let movimentacoes =

        JSON.parse(
            localStorage.getItem("movimentacoes")
        ) || [];



    function formatarMoeda(valor) {

        return valor.toLocaleString(

            "pt-BR",

            {
                style: "currency",
                currency: "BRL"
            }

        );

    }



    function atualizarTela() {

        let entradas = 0;

        let saidas = 0;


        movimentacoes.forEach(

            function(movimento) {

                if (
                    movimento.tipo === "entrada"
                ) {

                    entradas += movimento.valor;

                } else {

                    saidas += movimento.valor;

                }

            }

        );


        let saldoAtual =
            entradas - saidas;


        document.getElementById(
            "totalEntradas"
        ).textContent =
            formatarMoeda(entradas);


        document.getElementById(
            "totalSaidas"
        ).textContent =
            formatarMoeda(saidas);


        document.getElementById(
            "saldo"
        ).textContent =
            formatarMoeda(saldoAtual);


        mostrarMovimentacoes();

        mostrarCategorias();

    }



    function mostrarMovimentacoes() {

        const lista =
            document.getElementById(
                "listaMovimentacoes"
            );


        lista.innerHTML = "";


        if (
            movimentacoes.length === 0
        ) {

            lista.innerHTML =
                '<div class="vazio">' +
                'Nenhuma movimentação cadastrada.' +
                '</div>';

            return;

        }


        const listaInvertida =
            [...movimentacoes].reverse();


        listaInvertida.forEach(

            function(movimento) {


                const div =
                    document.createElement("div");


                div.className =
                    "movimentacao";


                const sinal =
                    movimento.tipo === "entrada"
                        ? "+"
                        : "-";


                const classe =
                    movimento.tipo === "entrada"
                        ? "entrada"
                        : "saida";


                div.innerHTML = `

                    <div>

                        <div class="descricao">

                            ${movimento.descricao}

                        </div>

                        <div class="categoria">

                            ${movimento.categoria}

                        </div>

                    </div>


                    <div>

                        <span
                            class="valor-movimento ${classe}"
                        >

                            ${sinal}
                            ${formatarMoeda(movimento.valor)}

                        </span>


                        <button
                            class="btn-excluir"
                            onclick="excluirMovimentacao(${movimento.id})"
                        >

                            Excluir

                        </button>

                    </div>

                `;


                lista.appendChild(div);

            }

        );

    }



    function mostrarCategorias() {

        const container =
            document.getElementById(
                "categorias"
            );


        container.innerHTML = "";


        const gastos = {};


        movimentacoes.forEach(

            function(movimento) {

                if (
                    movimento.tipo === "saida"
                ) {

                    if (
                        !gastos[movimento.categoria]
                    ) {

                        gastos[movimento.categoria] =
                            0;

                    }


                    gastos[movimento.categoria] +=
                        movimento.valor;

                }

            }

        );


        const categorias =
            Object.keys(gastos);


        if (
            categorias.length === 0
        ) {

            container.innerHTML =
                '<div class="vazio">' +
                'Ainda não existem gastos.' +
                '</div>';

            return;

        }


        const totalGastos =
            Object.values(gastos)
                .reduce(

                    (total, valor) =>
                        total + valor,

                    0

                );


        categorias.forEach(

            function(categoria) {


                const valor =
                    gastos[categoria];


                const percentual =
                    (valor / totalGastos) * 100;


                const div =
                    document.createElement("div");


                div.className =
                    "barra-container";


                div.innerHTML = `

                    <div class="barra-info">

                        <span>
                            ${categoria}
                        </span>

                        <strong>
                            ${formatarMoeda(valor)}
                        </strong>

                    </div>


                    <div class="barra">

                        <div
                            class="barra-preenchida"
                            style="width: ${percentual}%"
                        ></div>

                    </div>

                `;


                container.appendChild(div);

            }

        );

    }



    function excluirMovimentacao(id) {

        movimentacoes =
            movimentacoes.filter(

                function(movimento) {

                    return movimento.id !== id;

                }

            );


        salvarDados();

        atualizarTela();

    }



    function salvarDados() {

        localStorage.setItem(

            "movimentacoes",

            JSON.stringify(
                movimentacoes
            )

        );

    }



    document
        .getElementById("formulario")
        .addEventListener(

            "submit",

            function(event) {


                event.preventDefault();


                const tipo =
                    document.getElementById(
                        "tipo"
                    ).value;


                const categoria =
                    document.getElementById(
                        "categoria"
                    ).value;


                const descricao =
                    document.getElementById(
                        "descricao"
                    ).value;


                const valor =
                    parseFloat(

                        document.getElementById(
                            "valor"
                        ).value

                    );


                if (
                    !descricao ||
                    valor <= 0
                ) {

                    alert(
                        "Preencha os dados corretamente."
                    );

                    return;

                }


                const novaMovimentacao = {

                    id: Date.now(),

                    tipo: tipo,

                    categoria: categoria,

                    descricao: descricao,

                    valor: valor

                };


                movimentacoes.push(
                    novaMovimentacao
                );


                salvarDados();

                atualizarTela();


                document.getElementById(
                    "descricao"
                ).value = "";


                document.getElementById(
                    "valor"
                ).value = "";

            }

        );

// Abre a janela de dicas
function abrirDicas() {

    document.getElementById("modalDicas").style.display = "block";

}


// Fecha a janela de dicas
function fecharDicas() {

    document.getElementById("modalDicas").style.display = "none";

}


    atualizarTela();
