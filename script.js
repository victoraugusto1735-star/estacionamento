//CLASSE VEÍCULO
class Veiculo {
    constructor(tipo) {
        this.tipo = tipo;
    }
}

//CLASSE VAGA
class Vaga {
    constructor(numero) {
        this.numero = numero;
        this.ocupada = true;
    }

    liberar() {
        this.ocupada = false;
    }
}

// CLASSE ESTACIONAMENTO
class Estacionamento {
    constructor(valorHora) {
        this.valorHora = valorHora;
    }

    calcularTempo(valorInserido) {
        let tempo = 0;
        let valorCobrado = 0;

        if (valorInserido >= 3.00) {
            tempo = 120;
            valorCobrado = 3.00;
        } else if (valorInserido >= 1.75) {
            tempo = 60;
            valorCobrado = 1.75;
        } else if (valorInserido >= 1.00) {
            tempo = 30;
            valorCobrado = 1.00;
        }

        return {
            tempo,
            troco: valorInserido - valorCobrado
        };
    }
}

// SISTEMA
const estacionamento = new Estacionamento(1.00);
const vaga = new Vaga(1);

// FUNÇÃO
function calcularEstacionamento() {

    const tipoVeiculo = document.getElementById('tipo').value.trim();
    const valorInserido = parseFloat(document.getElementById('valor').value);
    const resultado = document.getElementById('resultado');

    if (!tipoVeiculo || isNaN(valorInserido) || valorInserido <= 0) {
        resultado.innerHTML = "<p>Preencha as informações corretamente.</p>";
        return;
    }

    if (valorInserido < 1.00) {
        resultado.innerHTML = "<p>Valor insuficiente. Mínimo R$1,00.</p>";
        return;
    }

    const veiculo = new Veiculo(tipoVeiculo);
    const dados = estacionamento.calcularTempo(valorInserido);

    vaga.liberar();

    // MOSTRA O RESULTADO NA TELA
    resultado.innerHTML = `
        <p> Tipo de veículo: ${veiculo.tipo}</p>
        <p> Vaga: ${vaga.numero}</p>
        <p> Tempo: ${dados.tempo} minutos</p>
        <p> Valor pago: R$ ${valorInserido.toFixed(2)}</p>
        <p> Troco: R$ ${dados.troco.toFixed(2)}</p>
        <p> Status da vaga: Livre</p>
    `;
}