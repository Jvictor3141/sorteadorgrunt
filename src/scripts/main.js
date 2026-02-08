document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form-sorteio').addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio do formulário

        let numeroMaximo = document.getElementById('numero-maximo').value;
        numeroMaximo = parseInt(numeroMaximo);

        let numeroSorteado = Math.floor(Math.random() * numeroMaximo) + 1;
        
        document.getElementById('numero-sorteado').innerText = numeroSorteado;
        document.querySelector('.resultado').style.display = 'block';
    });
});