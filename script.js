const input = document.getElementById("tarefa");
const addTarefa = document.getElementById("addTarefa");
const lista = document.getElementById("lista");

// 🔥 carregar do localStorage
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// salvar no localStorage
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// adicionar
function adicionarTarefa() {
    let texto = input.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push(texto);

    input.value = "";

    salvarTarefas();
    atualizarLista();
}

// remover
function removerTarefa(index) {
    tarefas.splice(index, 1);
    salvarTarefas();
    atualizarLista();
}

// atualizar lista
function atualizarLista() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa;

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "❌";

        btnRemover.addEventListener("click", () => {
            removerTarefa(index);
        });

        li.appendChild(texto);
        li.appendChild(btnRemover);

        lista.appendChild(li);
    });
}

// evento
addTarefa.addEventListener("click", adicionarTarefa);

// 🔥 carregar ao abrir página
atualizarLista();