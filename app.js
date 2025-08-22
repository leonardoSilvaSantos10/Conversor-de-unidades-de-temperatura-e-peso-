function converteTemperatura() {
    if (!document.getElementById('inputTemperatura').value.trim()) { alert('Preencha o campo!'); return; } //essa linha de codigo eu fiz para nao deixar o usuario rodar o codigo se digitar nada 
    const c = Number(document.getElementById('inputTemperatura').value);
    const f = c * 9 / 5 + 32;
    document.getElementById('texto1').innerText = `Resultado: ${f.toFixed(2)} °F`;
}

function converteComprimento() {
    if (!document.getElementById('inputComprimento').value.trim()) { alert('Preencha o campo!'); return; }//essa linha de codigo eu fiz para nao deixar o usuario rodar o codigo se digitar nada 
    const metros = Number(document.getElementById('inputComprimento').value);
    const pes = metros * 3.28084;
    document.getElementById('texto2').innerText = `Resultado: ${pes.toFixed(2)} pés`; 
}

function convertePeso() {
    if (!document.getElementById('inputpeso').value.trim()) { alert('Preencha o campo!'); return; }//essa linha de codigo eu fiz para nao deixar o usuario rodar o codigo se digitar nada 
    const kg = Number(document.getElementById('inputpeso').value);
    const lb = kg * 2.20462;
    document.getElementById('texto3').innerText = `Resultado: ${lb.toFixed(2)} libras`;
}

// funcões que fazem o calculo reverso estao abaixo

function converteTemperatura2() {
    if (!document.getElementById('inputTemperatura2').value.trim()) { alert('Preencha o campo!'); return; } 
    const f = Number(document.getElementById('inputTemperatura2').value);
    const c = (f - 32) * 5 / 9;
    document.getElementById('texto4').innerText = `Resultado: ${c.toFixed(2)} °C`;
}

function convertePesParaMetros() {
    if (!document.getElementById('inputComprimento2').value.trim()) { alert('Preencha o campo!'); return; }
    const pes = Number(document.getElementById('inputComprimento2').value);
    const metros = pes * 0.3048;
    document.getElementById('texto5').innerText = `Resultado: ${metros.toFixed(2)} Mts`;
}

function convertePesoInvertido() {
    if (!document.getElementById('inputpeso2').value.trim()) { alert('Preencha o campo!'); return; }
    const lb = Number(document.getElementById('inputpeso2').value);
    const kg = lb / 2.20462;
    document.getElementById('texto6').innerText = `Resultado: ${kg.toFixed(2)} kg`;
}




