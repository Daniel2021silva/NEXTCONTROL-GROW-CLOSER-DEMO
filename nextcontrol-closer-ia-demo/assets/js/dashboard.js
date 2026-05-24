document.addEventListener("DOMContentLoaded", function () {
  carregarLeadsNoDashboard();
  calcularResumoDashboard();
});

function carregarLeadsNoDashboard() {
  const tabela = document.querySelector("tbody");

  if (!tabela || typeof demoData === "undefined") {
    return;
  }

  const paginaAtual = window.location.pathname.split("/").pop();

  if (paginaAtual !== "dashboard.html") {
    return;
  }

  tabela.innerHTML = "";

  demoData.leads.forEach(function (lead) {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${lead.nome}</td>
      <td>${lead.origem}</td>
      <td>${lead.dor}</td>
      <td>${lead.loja}</td>
      <td>
        <span class="status ${classeStatus(lead.status)}">
          ${lead.status}
        </span>
      </td>
    `;

    tabela.appendChild(linha);
  });
}

function calcularResumoDashboard() {
  if (typeof demoData === "undefined") {
    return;
  }

  const totalLeads = demoData.leads.length;
  const qualificados = demoData.leads.filter(function (lead) {
    return lead.status === "SDR" || lead.status === "Closer" || lead.status === "Fechado";
  }).length;

  const negociacoes = demoData.leads.filter(function (lead) {
    return lead.status === "Closer" || lead.status === "Follow-up";
  }).length;

  const fechados = demoData.leads.filter(function (lead) {
    return lead.status === "Fechado";
  }).length;

  console.log("Resumo da demo:");
  console.log("Leads:", totalLeads);
  console.log("Qualificados:", qualificados);
  console.log("Negociações:", negociacoes);
  console.log("Fechados:", fechados);
}

function classeStatus(status) {
  const statusNormalizado = status.toLowerCase();

  if (statusNormalizado.includes("sdr")) {
    return "sdr";
  }

  if (statusNormalizado.includes("closer")) {
    return "closer";
  }

  if (statusNormalizado.includes("fechado")) {
    return "closed";
  }

  if (statusNormalizado.includes("follow")) {
    return "follow";
  }

  return "sdr";
}