// classificação de risco  //

function classificarRisco(media, frequencia, ocorrencias, baixa_renda, trabalha) {

    if (frequencia < 60) {
        return "VERMELHO"
    }

    if (media < 5 && (baixa_renda || trabalha)) {
        return "VERMELHO"
    }

    if (ocorrencias >= 3 && frequencia < 75) {
        return "VERMELHO"
    }

    if (frequencia < 75) {
        return "AMARELO"
    }

    if (media < 6) {
        return "AMARELO"
    }

    if (ocorrencias >= 1 && (baixa_renda || trabalha)) {
        return "AMARELO"
    }

    if (baixa_renda && trabalha) {
        return "AMARELO"
    }

    return "VERDE"
}

function mostrarTela(id) {
    const telas = document.querySelectorAll(".tela")
    for (let i = 0; i < telas.length; i++) {
        telas[i].classList.remove("ativa")
    }

    document.getElementById(id).classList.add("ativa")
}

function mostrarLista() {
    mostrarTela("tela-lista")

    const tabela = document.getElementById("corpo-tabela")
    tabela.innerHTML = ""

    if (alunos.length === 0) {
        tabela.innerHTML = "<tr><td colspan='4' style='text-align:center;color:#999'>Nenhum aluno cadastrado.</td></tr>"
        return
    }

    for (let i = 0; i < alunos.length; i++) {
        const a = alunos[i]
        const risco = classificarRisco(a.media, a.frequencia, a.ocorrencias, a.baixa_renda, a.trabalha)

        let emoji = ""
        if (risco === "VERDE")    { emoji = "🟢" }
        if (risco === "AMARELO")  { emoji = "🟡" }
        if (risco === "VERMELHO") { emoji = "🔴" }

        const linha = "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + a.nome + "</td>" +
            "<td class='" + risco + "'>" + emoji + " " + risco + "</td>" +
            "<td>" +
                "<button class='btn btn-azul' onclick='verAluno(" + i + ")'>Ver detalhes</button> " +
            "</td>" +
        "</tr>"

        tabela.innerHTML += linha
    }
}

function verAluno(indice) {
    mostrarTela("tela-detalhe")

    const a = alunos[indice]
    const risco = classificarRisco(a.media, a.frequencia, a.ocorrencias, a.baixa_renda, a.trabalha)

    let emoji = ""
    if (risco === "VERDE")    { emoji = "🟢" }
    if (risco === "AMARELO")  { emoji = "🟡" }
    if (risco === "VERMELHO") { emoji = "🔴" }

    let acao = ""
    if (risco === "VERDE") {
        acao = "✅ Manter acompanhamento padrão."
    } else if (risco === "AMARELO") {
        acao = "⚠️ Conversar com o aluno e contatar a família."
    } else {
        acao = "🚨 Busca ativa imediata e acionamento do Conselho Tutelar."
    }

    document.getElementById("detalhe-conteudo").innerHTML =
        "<h2>📋 " + a.nome + "</h2>" +
        "<div class='caixa'>" +
            "<p><b>Frequência:</b> " + a.frequencia + "%</p>" +
            "<p><b>Média:</b> " + a.media + "</p>" +
            "<p><b>Ocorrências:</b> " + a.ocorrencias + "</p>" +
            "<p><b>Baixa renda:</b> " + (a.baixa_renda ? "Sim" : "Não") + "</p>" +
            "<p><b>Trabalha:</b> "    + (a.trabalha    ? "Sim" : "Não") + "</p>" +
            "<p><b>Classificação:</b></p>" +
            "<div class='nivel-grande " + risco + "'>" + emoji + " " + risco + "</div>" +
            "<div class='acao'>" + acao + "</div>" +
        "</div>"
}

function cadastrarAluno() {
    const nome        = document.getElementById("form-nome").value
    const frequencia  = parseFloat(document.getElementById("form-frequencia").value)
    const media       = parseFloat(document.getElementById("form-media").value)
    const ocorrencias = parseInt(document.getElementById("form-ocorrencias").value)
    const baixa_renda = document.getElementById("form-baixa_renda").checked
    const trabalha    = document.getElementById("form-trabalha").checked

    if (nome === "" || isNaN(frequencia) || isNaN(media) || isNaN(ocorrencias)) {
        alert("Preencha todos os campos!")
        return
    }

    const novoAluno = {
        id          : alunos.length,
        nome        : nome,
        media       : media,
        frequencia  : frequencia,
        ocorrencias : ocorrencias,
        baixa_renda : baixa_renda,
        trabalha    : trabalha
    }

    alunos.push(novoAluno)

    document.getElementById("form-nome").value        = ""
    document.getElementById("form-frequencia").value  = ""
    document.getElementById("form-media").value       = ""
    document.getElementById("form-ocorrencias").value = "0"
    document.getElementById("form-baixa_renda").checked = false
    document.getElementById("form-trabalha").checked    = false

    alert("Aluno " + nome + " cadastrado!")
    mostrarLista()
}

mostrarLista()
