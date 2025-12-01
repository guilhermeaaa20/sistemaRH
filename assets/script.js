let funcionarios = JSON.parse(localStorage.getItem('funcionarios')) || [];

document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('.formulario');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const senha = document.getElementById('password').value;
            
            if (email === 'gerencia@gmail.com' && senha === '123') {
                window.location.href = 'gerente.html';
                return;
            }
            
            if (email === 'funcionario@gmail.com' && senha === '456') {
                window.location.href = 'funcionario.html';
                return;
            }
            
            alert('Email ou senha incorretos!');
            document.getElementById('email').value = '';
            document.getElementById('password').value = '';
            document.getElementById('email').focus();
        });
    }

    // Gerência - Abas
    const abaBtns = document.querySelectorAll('.aba-btn');
    if (abaBtns.length > 0) {
        abaBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const abaAtiva = document.querySelector('.aba-conteudo.ativa');
                const btnAtivo = document.querySelector('.aba-btn.ativa');
                
                abaAtiva.classList.remove('ativa');
                btnAtivo.classList.remove('ativa');
                
                const abaId = this.getAttribute('data-aba');
                document.getElementById(abaId).classList.add('ativa');
                this.classList.add('ativa');
            });
        });
    }

    // Gerência - Cadastro de Funcionário
    const formCadastro = document.getElementById('formCadastro');
    if (formCadastro) {
        formCadastro.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const funcionario = {
                codigo: document.getElementById('codigo').value,
                nome: document.getElementById('nome').value,
                nascimento: document.getElementById('nascimento').value,
                telefone: document.getElementById('telefone').value,
                endereco: document.getElementById('endereco').value,
                cargo: document.getElementById('cargo').value,
                salario: parseFloat(document.getElementById('salario').value)
            };

            funcionarios.push(funcionario);
            localStorage.setItem('funcionarios', JSON.stringify(funcionarios));
            
            alert('Funcionário cadastrado com sucesso!');
            formCadastro.reset();
            atualizarTabela();
            atualizarSelectFuncionarios();
        });
    }

    // Funcionário - Consultar Dados
    const selectConsulta = document.getElementById('funcionarioConsulta');
    if (selectConsulta) {
        selectConsulta.addEventListener('change', function() {
            if (this.value !== '') {
                const func = funcionarios[this.value];
                document.getElementById('consultaCodigo').textContent = func.codigo;
                document.getElementById('consultaNome').textContent = func.nome;
                document.getElementById('consultaNascimento').textContent = formatarData(func.nascimento);
                document.getElementById('consultaTelefone').textContent = func.telefone;
                document.getElementById('consultaEndereco').textContent = func.endereco;
                document.getElementById('consultaCargo').textContent = func.cargo;
                document.getElementById('consultaSalario').textContent = `R$ ${func.salario.toFixed(2).replace('.', ',')}`;
                document.getElementById('dadosConsulta').style.display = 'block';
            } else {
                document.getElementById('dadosConsulta').style.display = 'none';
            }
        });
    }

    // Funcionário - Atualizar Dados
    const selectAtualizacao = document.getElementById('funcionarioAtualizacao');
    if (selectAtualizacao) {
        selectAtualizacao.addEventListener('change', function() {
            if (this.value !== '') {
                const func = funcionarios[this.value];
                document.getElementById('atualizaCodigo').value = func.codigo;
                document.getElementById('atualizaNome').value = func.nome;
                document.getElementById('atualizaNascimento').value = func.nascimento;
                document.getElementById('atualizaTelefone').value = func.telefone;
                document.getElementById('atualizaEndereco').value = func.endereco;
                document.getElementById('atualizaCargo').value = func.cargo;
                document.getElementById('atualizaSalario').value = func.salario;
                document.getElementById('formAtualizacao').style.display = 'block';
                document.getElementById('formAtualizacao').dataset.index = this.value;
            } else {
                document.getElementById('formAtualizacao').style.display = 'none';
            }
        });
    }

    const formAtualizacao = document.getElementById('formAtualizacao');
    if (formAtualizacao) {
        formAtualizacao.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const index = this.dataset.index;
            funcionarios[index].nome = document.getElementById('atualizaNome').value;
            funcionarios[index].nascimento = document.getElementById('atualizaNascimento').value;
            funcionarios[index].telefone = document.getElementById('atualizaTelefone').value;
            funcionarios[index].endereco = document.getElementById('atualizaEndereco').value;
            
            localStorage.setItem('funcionarios', JSON.stringify(funcionarios));
            alert('Dados atualizados com sucesso!');
            atualizarTabela();
        });
    }

    // Funcionário - Consultar Holerite
    const selectHolerite = document.getElementById('funcionarioHolerite');
    if (selectHolerite) {
        atualizarSelectsFuncionario();
    }

    atualizarTabela();
    atualizarSelectFuncionarios();
});

function atualizarSelectsFuncionario() {
    const selects = [
        document.getElementById('funcionarioConsulta'),
        document.getElementById('funcionarioAtualizacao'),
        document.getElementById('funcionarioHolerite')
    ];

    selects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">-- Escolha sua opção --</option>';
            funcionarios.forEach((func, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = func.nome;
                select.appendChild(option);
            });
        }
    });
}

function atualizarTabela() {
    const tbody = document.getElementById('corpoTabela');
    if (!tbody) return;

    if (funcionarios.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: #999;">Nenhum funcionário cadastrado</td></tr>';
        return;
    }

    tbody.innerHTML = funcionarios.map((func, index) => `
        <tr>
            <td>${func.codigo}</td>
            <td>${func.nome}</td>
            <td>${formatarData(func.nascimento)}</td>
            <td>${func.telefone}</td>
            <td>${func.endereco}</td>
            <td>${func.cargo}</td>
            <td>R$ ${func.salario.toFixed(2).replace('.', ',')}</td>
            <td>
                <button class="btn-excluir" onclick="excluirFuncionario(${index})">🗑️ Excluir</button>
            </td>
        </tr>
    `).join('');
}

function excluirFuncionario(index) {
    if (confirm('Tem certeza que deseja excluir este funcionário?')) {
        funcionarios.splice(index, 1);
        localStorage.setItem('funcionarios', JSON.stringify(funcionarios));
        atualizarTabela();
        atualizarSelectFuncionarios();
        atualizarSelectsFuncionario();
    }
}

function atualizarSelectFuncionarios() {
    const select = document.getElementById('funcionarioSelect');
    if (!select) return;

    select.innerHTML = '<option value="">-- Escolha um funcionário --</option>';
    funcionarios.forEach((func, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = func.nome;
        select.appendChild(option);
    });
}

function gerarHolerite() {
    const select = document.getElementById('funcionarioSelect');
    const mesHolerite = document.getElementById('mesHolerite');
    
    if (!select.value || !mesHolerite.value) {
        alert('Selecione um funcionário e um mês!');
        return;
    }

    const funcionario = funcionarios[select.value];
    const [ano, mes] = mesHolerite.value.split('-');
    
    const salario = funcionario.salario;
    const inss = salario * 0.08;
    const irrf = salario * 0.075;
    const liquido = salario - inss - irrf;

    document.getElementById('holeriteNome').textContent = funcionario.nome;
    document.getElementById('holerioCodigo').textContent = funcionario.codigo;
    document.getElementById('holerieCargo').textContent = funcionario.cargo;
    document.getElementById('holeriePeriodo').textContent = `${mes}/${ano}`;
    document.getElementById('holerieTelefone').textContent = funcionario.telefone;
    document.getElementById('holerieEndereco').textContent = funcionario.endereco;
    document.getElementById('salarioBase').textContent = `R$ ${salario.toFixed(2).replace('.', ',')}`;
    document.getElementById('descInss').textContent = `R$ ${inss.toFixed(2).replace('.', ',')}`;
    document.getElementById('descIrrf').textContent = `R$ ${irrf.toFixed(2).replace('.', ',')}`;
    document.getElementById('totalLiquido').textContent = `R$ ${liquido.toFixed(2).replace('.', ',')}`;

    document.getElementById('holeritePreview').style.display = 'block';
}

function consultarHolerite() {
    const select = document.getElementById('funcionarioHolerite');
    const mesHolerite = document.getElementById('mesConsultaHolerite');
    
    if (!select.value || !mesHolerite.value) {
        alert('Selecione seu nome e um mês!');
        return;
    }

    const funcionario = funcionarios[select.value];
    const [ano, mes] = mesHolerite.value.split('-');
    
    const salario = funcionario.salario;
    const inss = salario * 0.08;
    const irrf = salario * 0.075;
    const liquido = salario - inss - irrf;

    document.getElementById('holeriteConsultaNome').textContent = funcionario.nome;
    document.getElementById('holeriteConsultaCodigo').textContent = funcionario.codigo;
    document.getElementById('holeriteConsultaCargo').textContent = funcionario.cargo;
    document.getElementById('holeriteConsultaPeriodo').textContent = `${mes}/${ano}`;
    document.getElementById('holeriteConsultaTelefone').textContent = funcionario.telefone;
    document.getElementById('holeriteConsultaEndereco').textContent = funcionario.endereco;
    document.getElementById('holeriteConsultaSalario').textContent = `R$ ${salario.toFixed(2).replace('.', ',')}`;
    document.getElementById('holeriteConsultaInss').textContent = `R$ ${inss.toFixed(2).replace('.', ',')}`;
    document.getElementById('holeriteConsultaIrrf').textContent = `R$ ${irrf.toFixed(2).replace('.', ',')}`;
    document.getElementById('holeriteConsultaLiquido').textContent = `R$ ${liquido.toFixed(2).replace('.', ',')}`;

    document.getElementById('holeriteConsultaPreview').style.display = 'block';
}

function imprimirHolerite() {
    window.print();
}

function imprimirHoleriteFuncionario() {
    window.print();
}

function formatarData(data) {
    const date = new Date(data + 'T00:00:00');
    return date.toLocaleDateString('pt-BR');
}