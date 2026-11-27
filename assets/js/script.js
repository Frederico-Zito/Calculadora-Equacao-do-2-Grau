
function calcular() {
    let a = document.getElementById("a").value;
    let b = document.getElementById("b").value;
    let c = document.getElementById("c").value;
    let resultadod = document.getElementById("resultadod")
    let resultadox = document.getElementById("resultadox")
    let delta;

    if (a == "" || b == "" || c == "") {
        window.alert("[ERROR] - ! Todos os inputs devem estar preenchidos.");
        return;
    }

    //Calculando delta
    delta = (b * b) - 4 * a * c;

    resultadod.innerHTML = `
            <p> <strong>&Delta; = ( ${b} <sup>2</sup> ) - 4 • ${a} • ${c} </strong></p>
            <p> <strong>&Delta; = ${b * b} - 4 •  (${a} • ${c}) </strong></p>
            <p> <strong>&Delta; = ${b * b} - 4 • ${a * c} </strong> </p>
            <p> <strong>&Delta; = ${b * b} - (4 • ${a * c}) </strong> </p>
            <p> <strong>&Delta; = ${b * b}  ${- 4 * a * c} </strong> </p>
            <p> <strong>&Delta; = ${delta} </strong> </p>

            `
    if (delta < 0) {
        window.alert("Delta Negativo, impossível Calcular a Raiz no Conjunto dos reais.");

        return;
    }
    else if (delta === 0) {

        let x = -b / 2 * a;
        resultadox.innerHTML = `
                <h3>Cálculando Raiz de X1 e X2</h3>
            <p> <strong>X<sub>1/2</sub> = ${-b} / 2 • ${a} </strong></p>
            <p> <strong>X<sub>1/2</sub> = ${-b} / ${2 * a}</strong></p>
            <p> <strong>X<sub>1/2</sub> = ${x} </strong> </p>
                `
        return;
    }
    else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        resultadox.innerHTML = `
            <div class="coluna">
                <h3>Cálculando Raiz de X1</h3>
            <p> <strong>X<sub>1</sub> = ${-b} + &radic; ${delta} / 2 • ${a} </strong></p>
            <p> <strong>X<sub>1</sub> = ${-b} + ${Math.sqrt(delta)} / ${2 * a} </strong></p>
            <p> <strong>X<sub>1</sub> = ${-b + Math.sqrt(delta)} / ${2 * a} </strong></p>
            <p> <strong>X<sub>1</sub> = ${x1} </strong></p>
            </div>

            <div class="coluna">
                <h3>Cálculando Raiz de X2</h3>
            <p> <strong>X<sub>2</sub> = ${-b} - &radic; ${delta} / 2 • ${a} </strong></p>
            <p> <strong>X<sub>2</sub> = ${-b} - ${Math.sqrt(delta)} / ${2 * a} </strong></p>
            <p> <strong>X<sub>2</sub> = ${-b - Math.sqrt(delta)} / ${2 * a} </strong></p>
            <p> <strong>X<sub>2</sub> = ${x2} </strong></p>
            </div>
                `
    }
    return;

}
function limpar() {
    window.location.reload();
}