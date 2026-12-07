const formulario = document.getElementById("formCadastro");

if (formulario) {
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const organizador = {
        nome: nome,
        email: email,
        telefone: telefone
    };
    const organizadores = JSON.parse(localStorage.getItem("organizadores")) || [];

    organizadores.push(organizador);
    
    localStorage.setItem("organizadores", JSON.stringify(organizadores));
    alert("Organizador Cadastrado com Sucesso!");
    formulario.reset();
});
}
const formularioEvento = document.getElementById("formEvento");

if (formularioEvento) {
    formularioEvento.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const nomeEvento = document.getElementById("nome-evento").value;
        const data = document.getElementById("data").value;
        const hora = document.getElementById("hora").value;
        const local = document.getElementById("local").value;
        const descricao = document.getElementById("descricao").value;
        const organizadorSelecionado = document.getElementById("organizador").value;

        const novoEvento = {
            nome: nomeEvento,
            data: data,
            hora: hora,
            local: local,
            descricao: descricao,
            organizador: organizadorSelecionado
        };
        const eventos = JSON.parse(localStorage.getItem("eventos")) || [];
        eventos.push(novoEvento);
        localStorage.setItem("eventos",JSON.stringify(eventos));
        alert("Evento Cadastrado com Sucesso!");
        formularioEvento.reset();
    });
}
const listaEventos = document.getElementById("listaEventos");

if (listaEventos) {
    const eventos = JSON.parse(localStorage.getItem("eventos")) || [];

    eventos.forEach(function(evento) {
        const article = document.createElement("article");

        const imagem = document.createElement("img");

        if (evento.local === "Shopping Bororó"){
            imagem.src = "imagens/shopping.png";            
        } else if (evento.local === "Praça Central") {
            imagem.src = "imagens/praca.png";
        } else if (evento.local === "Parque Bororó") {
            imagem.src = "imagens/parque.png";
        } else if (evento.local === "Centro da Cidade") {
            imagem.src = "imagens/centro.png";
        }

        imagem.alt = evento.local;

        const titulo = document.createElement("h3");
        titulo.textContent = evento.nome;

        const dataEvento = document.createElement("p");
        dataEvento.textContent = "Data: " + evento.data.split("-").reverse().join("/");

        const horaEvento = document.createElement("p");
        horaEvento.textContent = "Horário: " + evento.hora;

        const localEvento = document.createElement("p");
        localEvento.textContent = "Localização: " + evento.local;

        const descEvento = document.createElement("p");
        descEvento.textContent = "Descrição: " + evento.descricao;

        if (imagem.hasAttribute("src")) {
            article.appendChild(imagem);
        }
        article.appendChild(titulo);
        article.appendChild(dataEvento);
        article.appendChild(horaEvento);
        article.appendChild(localEvento);
        article.appendChild(descEvento);
        

        listaEventos.appendChild(article);  
    });
}
const selectOrganizador = document.getElementById("organizador");

if (selectOrganizador) {
    const organizadores = JSON.parse(localStorage.getItem("organizadores")) || [];

    organizadores.forEach(function(organizador) {
        const option = document.createElement("option");

        option.textContent = organizador.nome;
        option.value = organizador.email;

        selectOrganizador.appendChild(option);
    });

}