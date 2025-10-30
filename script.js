class Funcionario {
    constructor(nome, idade, cargo, salario) {
        this.nome = nome;
        this.idade = idade;
        this.cargo = cargo;
        this.salario = salario;
    }

    getSalario() {
        return this.salario;
    }

    setSalario(novoSalario) {
        if (novoSalario > 0) {
            this.salario = novoSalario;
        }
    }
    
    toString() {
        return `Nome: ${this.nome}, Idade: ${this.idade}, Cargo: ${this.cargo}, Salário: R$ ${this.salario.toFixed(2)}`;
    }
}

let funcionarios = [];
let isEditing = false;
let currentEmployeeId = null;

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

function addTableEvents() {
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const index = event.target.getAttribute('data-index');
            funcionarios.splice(index, 1);
            renderTable();
            alert('Funcionário excluído!');
        });
    });

    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            const func = funcionarios[index];
            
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

document.getElementById('employee-form').addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const cargo = document.getElementById('cargo').value;
    const salario = parseFloat(document.getElementById('salario').value);

    if (isEditing) {
        const func = funcionarios[currentEmployeeId];
        func.nome = nome;
        func.idade = idade;
        func.cargo = cargo;
        func.setSalario(salario);
        
        isEditing = false;
        currentEmployeeId = null;
        document.querySelector('#employee-form button').textContent = 'Cadastrar';
        alert('Funcionário atualizado com sucesso!');

    } else {
        const novoFuncionario = new Funcionario(nome, idade, cargo, salario);
        funcionarios.push(novoFuncionario);
        alert('Funcionário cadastrado com sucesso!');
    }
    
    renderTable();
    event.target.reset();
    document.getElementById('employee-id').value = '';
});

const reportOutput = document.getElementById('report-output');

document.getElementById('report-salario-maior').addEventListener('click', () => {
    const filtrados = funcionarios.filter(func => func.salario > 5000);
    reportOutput.innerHTML = '<h3>Funcionários com Salário > R$5000</h3>';
    if (filtrados.length > 0) {
        filtrados.forEach(func => reportOutput.innerHTML += `<p>${func.toString()}</p>`);
    } else {
        reportOutput.innerHTML += '<p>Nenhum funcionário encontrado.</p>';
    }
});

document.getElementById('report-media-salarial').addEventListener('click', () => {
    if (funcionarios.length === 0) {
        reportOutput.innerHTML = '<h3>Média Salarial</h3><p>Nenhum funcionário cadastrado.</p>';
        return;
    }
    const totalSalarios = funcionarios.reduce((acc, func) => acc + func.salario, 0);
    const media = totalSalarios / funcionarios.length;
    reportOutput.innerHTML = `<h3>Média Salarial</h3><p>A média salarial da empresa é: R$ ${media.toFixed(2)}</p>`;
});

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

document.getElementById('report-nomes-maiusculo').addEventListener('click', () => {
    const nomesMaiusculos = funcionarios.map(func => func.nome.toUpperCase());
    reportOutput.innerHTML = '<h3>Nomes dos Funcionários</h3>';
    if (nomesMaiusculos.length > 0) {
        nomesMaiusculos.forEach(nome => reportOutput.innerHTML += `<p>${nome}</p>`);
    } else {
        reportOutput.innerHTML += '<p>Nenhum funcionário cadastrado.</p>';
    }
});

renderTable();