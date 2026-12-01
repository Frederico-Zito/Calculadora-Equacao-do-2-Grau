// Referências aos elementos. O script está no fim do <body>,
// por isso estes elementos já existem quando esta linha corre.
const formulario = document.getElementById("formulario");
const resultadod = document.getElementById("resultadod");
const resultadox = document.getElementById("resultadox");

// Mostra negativos entre parênteses: 3 -> "3" | -3 -> "(-3)"
function par(numero) {
    return numero < 0 ? `(${numero})` : `${numero}`;
}

// Arredonda a 4 casas e tira zeros à direita: 2.2360679775 -> 2.2361
function arredondar(numero) {
    return Number(numero.toFixed(4));
}

function limparResultados() {
    resultadod.innerHTML = "";
    resultadox.innerHTML = "";
}

function calcular() {
    // Começa sempre do zero, para nunca sobrar resultado do cálculo anterior
    limparResultados();

    // 1) Lê o texto ANTES de converter (Number("") dá 0 e esconderia o campo vazio)
    const textoA = document.getElementById("a").value;
    const textoB = document.getElementById("b").value;
    const textoC = document.getElementById("c").value;

    if (textoA === "" || textoB === "" || textoC === "") {
        window.alert("[ERRO] Os campos A, B e C devem estar preenchidos.");
        return;
    }

    // 2) Só depois converte para número
    const a = Number(textoA);
    const b = Number(textoB);
    const c = Number(textoC);

    if (a === 0) {
        window.alert("[ERRO] O valor de A deve ser diferente de zero.");
        return;
    }

    // toFixed(10) evita que erros da vírgula flutuante (0.1 + 0.2 !== 0.3)
    // transformem um Delta que devia ser 0 num número minúsculo.
    const delta = Number(((b * b) - 4 * a * c).toFixed(10));

    // Os valores abaixo são sempre números (por causa do Number()),
    // por isso é seguro usá-los dentro do innerHTML.
    resultadod.innerHTML = `
        <p><strong>&Delta; = (${b})<sup>2</sup> - 4 • ${par(a)} • ${par(c)}</strong></p>
        <p><strong>&Delta; = ${b * b} - 4 • ${par(a * c)}</strong></p>
        <p><strong>&Delta; = ${b * b} - ${par(4 * a * c)}</strong></p>
        <p><strong>&Delta; = ${delta}</strong></p>
    `;

    if (delta < 0) {
        window.alert("Delta negativo: não existem raízes no conjunto dos números reais.");
        return;
    }

    if (delta === 0) {
        const x = -b / (2 * a);

        resultadox.innerHTML = `
            <div class="coluna">
                <h3>Calculando a Raiz X<sub>1/2</sub></h3>
                <p><strong>X<sub>1/2</sub> = ${par(-b)} / (2 • ${par(a)})</strong></p>
                <p><strong>X<sub>1/2</sub> = ${par(-b)} / ${par(2 * a)}</strong></p>
                <p><strong>X<sub>1/2</sub> = ${arredondar(x)}</strong></p>
            </div>
        `;
        return;
    }

    // Delta > 0: duas raízes
    const raiz = Math.sqrt(delta);
    const x1 = (-b + raiz) / (2 * a);
    const x2 = (-b - raiz) / (2 * a);

    resultadox.innerHTML = `
        <div class="coluna">
            <h3>Calculando a Raiz X<sub>1</sub></h3>
            <p><strong>X<sub>1</sub> = (${par(-b)} + &radic;${delta}) / (2 • ${par(a)})</strong></p>
            <p><strong>X<sub>1</sub> = (${par(-b)} + ${arredondar(raiz)}) / ${par(2 * a)}</strong></p>
            <p><strong>X<sub>1</sub> = ${arredondar(-b + raiz)} / ${par(2 * a)}</strong></p>
            <p><strong>X<sub>1</sub> = ${arredondar(x1)}</strong></p>
        </div>

        <div class="coluna">
            <h3>Calculando a Raiz X<sub>2</sub></h3>
            <p><strong>X<sub>2</sub> = (${par(-b)} - &radic;${delta}) / (2 • ${par(a)})</strong></p>
            <p><strong>X<sub>2</sub> = (${par(-b)} - ${arredondar(raiz)}) / ${par(2 * a)}</strong></p>
            <p><strong>X<sub>2</sub> = ${arredondar(-b - raiz)} / ${par(2 * a)}</strong></p>
            <p><strong>X<sub>2</sub> = ${arredondar(x2)}</strong></p>
        </div>
    `;
}

// Botão Calcular (type="submit"): corre quando o formulário é submetido,
// mas só depois da validação nativa (required) passar.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio/recarregamento da página
    calcular();
});

// Botão Limpar (type="reset"): o navegador repõe os campos sozinho;
// nós só precisamos de limpar os blocos de resultado.
formulario.addEventListener("reset", limparResultados);