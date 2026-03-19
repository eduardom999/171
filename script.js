const canvas = document.querySelector("#grafico");
const graficoBox = document.querySelector("#grafico-box");
const ctx = canvas.getContext("2d");
let velocidade = 2000;
let animacao;

function ajustarCanvas() {
    canvas.width = graficoBox.clientWidth;
    canvas.height = graficoBox.clientHeight;
}

function gerarDados() {
    let dados = [];
    for(let i=0; i<6; i++) {
        dados.push(Math.random() * canvas.height);
    }
    return dados;
}

function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let dados = gerarDados();
    let espacamento = canvas.width / (dados.length - 1);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height);
    dados.forEach((valor, i) => {
        ctx.lineTo(i * espacamento, canvas.height - valor);
    });
    ctx.lineTo(canvas.width, canvas.height);
    ctx.fillStyle = "rgba(91,108,255,0.3)";
    ctx.fill();
    ctx.strokeStyle = "#5b6cff";
    ctx.lineWidth = 2;
    ctx.stroke();
}

function reiniciar() {
    clearInterval(animacao);
    ajustarCanvas();
    animacao = setInterval(desenhar, velocidade);
}

reiniciar();
window.addEventListener("resize", reiniciar);