// Exercício 1: Classe Funcionario com construtor e métodos
class Funcionario {
    constructor(nome, idade, cargo, salario) {
        this.nome = nome;
        this.idade = idade;
        this.cargo = cargo;
        this.salario = salario;
    }

    // Métodos de acesso (Getters e Setters)
    getSalario() {
        return this.salario;
    }

    setSalario(novoSalario) {
        if (novoSalario > 0) {
            this.salario = novoSalario;
        }
    }
    
    // Método toString para exibir os dados formatados
    toString() {
        return `Nome: ${this.nome}, Idade: ${this.idade}, Cargo: ${this.cargo}, Salário: R$ ${this.salario.toFixed(2)}`;
    }
}

// Array para armazenar os funcionários em memória [cite: 74]
let funcionarios = [];
let isEditing = false;
let currentEmployeeId = null;

// Função para renderizar a tabela de funcionários [cite: 77]
function renderTable() {
    const tableBody = document.getElementById('employee-table-body');
    tableBody.innerHTML = '';

    funcionarios.forEach((func, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${func.nome}</td>
            <td>${func.idade}</td>
            <td>${func.cargo}</td>
            <td>R$ ${func.salario.toFixed(2)}</td>
            <td>
                <button class="edit-btn" data-index="${index}">Editar</button>
                <button class="delete-btn" data-index="${index}">Excluir</button> </td>
        `;
        tableBody.appendChild(row);
    });

    addTableEvents();
}

// Exercício 3: Adicionar escutadores de eventos usando funções anônimas e arrow functions
function addTableEvents() {
    // Evento de Excluir usando Arrow Function [cite: 92, 94]
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const index = event.target.getAttribute('data-index');
            funcionarios.splice(index, 1);
            renderTable();
            alert('Funcionário excluído!');
        });
    });

    // Evento de Editar usando Função Anônima [cite: 86, 91]
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            const func = funcionarios[index];
            
            // Carrega os dados no formulário para edição [cite: 85]
            document.getElementById('employee-id').value = index;
            document.getElementById('nome').value = func.nome;
            document.getElementById('idade').value = func.idade;
            document.getElementById('cargo').value = func.cargo;
            document.getElementById('salario').value = func.salario;

            isEditing = true;
            currentEmployeeId = index;
            document.querySelector('#employee-form button').textContent = 'Atualizar';
        });
    });
}

// Evento de submit do formulário para Cadastrar e Atualizar [cite: 76]
document.getElementById('employee-form').addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const cargo = document.getElementById('cargo').value;
    const salario = parseFloat(document.getElementById('salario').value);

    if (isEditing) {
        // Atualiza o funcionário existente
        const func = funcionarios[currentEmployeeId];
        func.nome = nome;
        func.idade = idade;
        func.cargo = cargo;
        func.setSalario(salario); // Usando método da classe para atualizar [cite: 86]
        
        isEditing = false;
        currentEmployeeId = null;
        document.querySelector('#employee-form button').textContent = 'Cadastrar';
        alert('Funcionário atualizado com sucesso!');

    } else {
        // Adiciona um novo funcionário
        const novoFuncionario = new Funcionario(nome, idade, cargo, salario);
        funcionarios.push(novoFuncionario);
        alert('Funcionário cadastrado com sucesso!');
    }
    
    renderTable();
    event.target.reset();
    document.getElementById('employee-id').value = '';
});

// --- Exercício 4: Relatórios ---
const reportOutput = document.getElementById('report-output');

// 1. Listar funcionários com salário > 5000 (filter) [cite: 101, 106]
document.getElementById('report-salario-maior').addEventListener('click', () => {
    const filtrados = funcionarios.filter(func => func.salario > 5000);
    reportOutput.innerHTML = '<h3>Funcionários com Salário > R$5000</h3>';
    if (filtrados.length > 0) {
        filtrados.forEach(func => reportOutput.innerHTML += `<p>${func.toString()}</p>`);
    } else {
        reportOutput.innerHTML += '<p>Nenhum funcionário encontrado.</p>';
    }
});

// 2. Mostrar a média salarial (reduce) [cite: 102, 106]
document.getElementById('report-media-salarial').addEventListener('click', () => {
    if (funcionarios.length === 0) {
        reportOutput.innerHTML = '<h3>Média Salarial</h3><p>Nenhum funcionário cadastrado.</p>';
        return;
    }
    const totalSalarios = funcionarios.reduce((acc, func) => acc + func.salario, 0);
    const media = totalSalarios / funcionarios.length;
    reportOutput.innerHTML = `<h3>Média Salarial</h3><p>A média salarial da empresa é: R$ ${media.toFixed(2)}</p>`;
});

// 3. Listar cargos únicos (map + Set) [cite: 103, 106]
document.getElementById('report-cargos-unicos').addEventListener('click', () => {
    const cargos = funcionarios.map(func => func.cargo);
    const cargosUnicos = [...new Set(cargos)];
    reportOutput.innerHTML = '<h3>Cargos na Empresa</h3>';
    if (cargosUnicos.length > 0) {
        cargosUnicos.forEach(cargo => reportOutput.innerHTML += `<p>${cargo}</p>`);
    } else {
        reportOutput.innerHTML += '<p>Nenhum cargo cadastrado.</p>';
    }
});

// 4. Criar uma lista de nomes em maiúsculo (map) [cite: 104, 106]
document.getElementById('report-nomes-maiusculo').addEventListener('click', () => {
    const nomesMaiusculos = funcionarios.map(func => func.nome.toUpperCase());
    reportOutput.innerHTML = '<h3>Nomes dos Funcionários</h3>';
    if (nomesMaiusculos.length > 0) {
        nomesMaiusculos.forEach(nome => reportOutput.innerHTML += `<p>${nome}</p>`);
    } else {
        reportOutput.innerHTML += '<p>Nenhum funcionário cadastrado.</p>';
    }
});

// Renderização inicial para exibir a tabela vazia ao carregar a página
renderTable();