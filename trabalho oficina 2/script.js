  let contatoEditando = null;

function adicionar(){

  document.getElementById("adicionar").classList.remove("off");
  document.getElementById("fundo").classList.remove("off");
}

function sumir(){
   
   document.getElementById("adicionar").classList.add("off");
 document.getElementById("fundo").classList.add("off");
}


function add() {

      

    let contato = document.createElement("div");
    contato.classList.add("cont");

    let foto = document.createElement("img");
    foto.src = "pngegg.png";
    foto.classList.add("foto-contato");


    let nome = document.getElementById("nome").value;

            let nomeContato = document.createElement("h4")

                 nomeContato.textContent = nome;

                    let linhaNome = document.createElement("p");
                    linhaNome.innerHTML = `<strong>Nome:</strong> <span>${nome}</span>`;

        let numero = document.getElementById("numero").value;

                 let numeroContato = document.createElement("h4")

                     let linhaNumero = document.createElement("p");
                    linhaNumero.innerHTML = `<strong>Número:</strong> <span>${numero}</span>`;



                    numeroContato.textContent = numero;

         let apelido = document.getElementById("apelido").value;

                 let apelidoContato = document.createElement("h4")

                    let linhaApelido = document.createElement("p");
                    linhaApelido.innerHTML = `<strong>Apelido:</strong> <span>${apelido}</span>`;

                    apelidoContato.textContent = apelido;


                                  if (contatoEditando) {

    contatoEditando.nome.innerHTML =
        `<strong>Nome:</strong> <span>${nome}</span>`;

    contatoEditando.apelido.innerHTML =
        `<strong>Apelido:</strong> <span>${apelido}</span>`;

    contatoEditando.numero.innerHTML =
        `<strong>Número:</strong> <span>${numero}</span>`;

    contatoEditando = null;

    sumir();
    return;
}


               let dado = document.createElement("div");
  
      

            dado.appendChild(linhaNome);
            dado.appendChild(linhaApelido);
            dado.appendChild(linhaNumero);
           

                let botoes = document.createElement("div");

                        let btnEditar = document.createElement("button");

                                let btnExcluir = document.createElement("button");

        botoes.appendChild(btnEditar);

             botoes.appendChild(btnExcluir);




                contato.appendChild(foto);
                 contato.appendChild(dado);
                contato.appendChild(botoes);


    document.getElementById("listaContatos").appendChild(contato);

    btnEditar.textContent = "Editar";
    btnExcluir.textContent = "Excluir";

            btnEditar.classList.add("btn-editar");
            btnExcluir.classList.add("btn-excluir");

            btnExcluir.textContent = "Excluir";

        btnExcluir.onclick = function() {
         contato.remove();
        };



                btnEditar.onclick = function() {

    contatoEditando = {
        nome: linhaNome,
        apelido: linhaApelido,
        numero: linhaNumero
    };

    document.getElementById("nome").value = nome;
    document.getElementById("apelido").value = apelido;
    document.getElementById("numero").value = numero;

    adicionar(); 
};

ordenarContatos();

}


function ordenarContatos() {

    let lista = document.getElementById("listaContatos");

    let contatos = Array.from(lista.children);

    contatos.sort((a, b) => {

        let nomeA = a.querySelector("p").textContent.toLowerCase();
        let nomeB = b.querySelector("p").textContent.toLowerCase();

        return nomeA.localeCompare(nomeB);
    });

    lista.innerHTML = "";

    contatos.forEach(contato => {
        lista.appendChild(contato);
    });
}


function pesquisarContato() {

    let pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    let contatos = document.querySelectorAll(".cont");

    contatos.forEach(contato => {

        let texto = contato.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {
            contato.style.display = "flex";
        } else {
            contato.style.display = "none";
        }
    });
}



