const botao = document.getElementById('calcularBtn');

botao.addEventListener('click', function() {
    
    // PASSO 1: Pega os valores dos inputs
    const precoInput = document.getElementById('precoOriginal').value;
    const descontoInput = document.getElementById('percentualDesconto').value;
    
    // PASSO 2: Valida se estão preenchidos
    if (precoInput === "" || descontoInput === "") {
        alert('⚠️ Por favor, preencha todos os campos!');
        return;
    }
    
    // PASSO 3: Converte pra número
    const preco = Number(precoInput);
    const desconto = Number(descontoInput);
    
    // PASSO 4: Valida se preço é maior que zero
    if (preco <= 0) {
        alert('⚠️ O preço deve ser maior que zero!');
        return;
    }
    
    // PASSO 5: Valida se desconto está entre 0 e 100
    if (desconto < 0 || desconto > 100) {
        alert('⚠️ O desconto deve estar entre 0% e 100%!');
        return;
    }
    
    // PASSO 6: Calcula o valor do desconto em reais
    // Fórmula: valorDesconto = preco * (desconto / 100)
    // Exemplo: R$ 100 com 20% = 100 * (20/100) = 100 * 0.20 = 20
    const valorDesconto = preco * (desconto / 100);
    
    // PASSO 7: Calcula o preço final
    // Fórmula: precoFinal = preco - valorDesconto
    const precoFinal = preco - valorDesconto;
    
    // PASSO 8: Formata pra moeda brasileira (R$ 80,00)
    const precoFormatado = precoFinal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
    
    // PASSO 9: Exibe o resultado na tela
    document.getElementById('precoComDesconto').textContent = precoFormatado;
    
    // PASSO 10: Log no console (para debug)
    console.log('📊 Cálculo realizado:', {
        precoOriginal: preco,
        descontoPercentual: desconto + '%',
        valorDescontoReais: valorDesconto,
        precoFinal: precoFinal
    });
});

const limpar = document.getElementById('limparBtn');

limpar.addEventListener('click', function() {
    document.getElementById('precoOriginal').value = '';
    document.getElementById('percentualDesconto').value = '';
    document.getElementById('precoComDesconto').textContent = '0.00';
});