let lancamentos = JSON.parse(localStorage.getItem("lancamentos")) || [];

const form = document.getElementById("form");
const lista = document.getElementById("lista");
const filtroMes = document.getElementById("filtroMes");

let grafico;

function salvar() {
  localStorage.setItem("lancamentos", JSON.stringify(lancamentos));
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const data = document.getElementById("data").value;
  const descricao = document.getElementById("descricao").value;
  const tipo = document.getElementById("tipo").value;
  const valor = parseFloat(document.getElementById("valor").value);

  lancamentos.push({ data, descricao, tipo, valor });

  salvar();
  atualizar();
  form.reset();
});

filtroMes.addEventListener("change", atualizar);

function filtrar(lista) {
  if (!filtroMes.value) return lista;
  return lista.filter(l => l.data.startsWith(filtroMes.value));
}

function atualizar() {
  lista.innerHTML = "";

  let receita = 0;
  let despesa = 0;

  const dados = filtrar(lancamentos);

  dados.forEach(l => {
    const li = document.createElement("li");
    li.textContent = `${l.data} - ${l.descricao} - R$ ${l.valor}`;
    lista.appendChild(li);

    if (l.tipo === "entrada") receita += l.valor;
    else despesa += l.valor;
  });

  const lucro = receita - despesa;

  document.getElementById("receita").textContent = "R$ " + receita;
  document.getElementById("despesa").textContent = "R$ " + despesa;
  document.getElementById("lucro").textContent = "R$ " + lucro;

  desenharGrafico(receita, despesa);
}

function desenharGrafico(receita, despesa) {
  const ctx = document.getElementById("grafico");

  if (grafico) grafico.destroy();

  grafico = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Receita", "Despesa"],
      datasets: [{
        data: [receita, despesa]
      }]
    }
  });
}

atualizar();