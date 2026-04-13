function calcular() {

    const preco = parseFloat(document.getElementById('preco').value) || 0;
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value) || 0;
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;

    const valorTaxa = preco * (taxaPorcentagem / 100);
    const lucroFinal = (preco - desconto) - valorTaxa;

    const lucroArredondado = Math.ceil(lucroFinal);
    
    const elementoLucro = document.getElementById('res-lucro');
    document.getElementById('res-taxa').innerText = `R$ ${valorTaxa.toFixed(2)}`;
    elementoLucro.innerText = `R$ ${lucroArredondado}`;

    if (lucroArredondado < 50) {
        elementoLucro.classList.add('lucro-baixo');
        elementoLucro.classList.remove('lucro-alto');
    } else {
        elementoLucro.classList.add('lucro-alto');
        elementoLucro.classList.remove('lucro-baixo');
    }
    document.getElementById('resultado').classList.remove('hidden');
}