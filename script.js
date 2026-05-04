const input = document.getElementById("tarefa");
const addTarefa = document.getElementById("addTarefa");
const lista = document.getElementById("lista");

// carregar
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// salvar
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

    tarefas.push({
        texto: texto,
        concluida: false
    });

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

// alternar concluído
function toggleTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    salvarTarefas();
    atualizarLista();
}

// renderizar
function atualizarLista() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;

        // 🔥 marcar concluída
        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        // clicar no texto = concluir
        texto.addEventListener("click", () => {
            toggleTarefa(index);
        });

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

// iniciar
atualizarLista();