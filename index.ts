/**
 * SISTEMA DE GERENCIAMENTO DE FUNCIONÁRIOS
 * Arquivo: index.ts
 */

// 1. Classe Funcionario
class Funcionario {
    // Propriedades com modificadores de acesso explícitos
    public matricula: number;
    public nome: string;
    public cargo: string;
    public salario: number;

    // Construtor para inicializar as propriedades
    constructor(matricula: number, nome: string, cargo: string, salario: number) {
        this.matricula = matricula;
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }
}

// 2. Classe Empresa
class Empresa {
    // Propriedade privada para encapsular a lista de funcionários
    private funcionarios: Funcionario[];

    constructor() {
        // Inicializa a lista de funcionários como um array vazio
        this.funcionarios = [];
    }

    // Método para adicionar um novo funcionário à empresa
    public adicionarFuncionario(funcionario: Funcionario): void {
        this.funcionarios.push(funcionario);
        console.log(`[SUCESSO] Funcionário(a) "${funcionario.nome}" adicionado(a).`);
    }

    // Método para atualizar o salário do funcionário
    public atualizarSalario(matricula: number, novoSalario: number): void {
        const funcionarioEncontrado = this.funcionarios.find((f) => f.matricula === matricula);

        // Tratamento de erro: Funcionário não existe
        if (!funcionarioEncontrado) {
            console.error(`[ERRO] Falha ao atualizar salário. Funcionário com matrícula ${matricula} não encontrado.`);
            return;
        }

        // Atualiza o salário se passar pela validação
        funcionarioEncontrado.salario = novoSalario;
        console.log(`[SUCESSO] Salário de "${funcionarioEncontrado.nome}" atualizado para R$ ${novoSalario.toFixed(2)}.`);
    }

    // Método para consultar as informações de um funcionário
    public consultarFuncionario(matricula: number): Funcionario | undefined {
        const funcionarioEncontrado = this.funcionarios.find((f) => f.matricula === matricula);

        // Tratamento de erro: Funcionário não existe
        if (!funcionarioEncontrado) {
            console.error(`[ERRO] Consulta falhou. Funcionário com matrícula ${matricula} não encontrado.`);
            return undefined; // Retorna undefined conforme solicitado
        }

        return funcionarioEncontrado;
    }
}

// 3. Funções para testar o sistema
function testarSistema(): void {
    console.log("=== INICIANDO SISTEMA DE RH ===\n");
    
    const empresa = new Empresa();

    // a) Função/Passo para cadastrar funcionários (pelo menos 3 instâncias)
    const func1 = new Funcionario(1001, "Ana Silva", "Desenvolvedora Frontend", 4500);
    const func2 = new Funcionario(1002, "Carlos Mendes", "Analista de Sistemas", 5200);
    const func3 = new Funcionario(1003, "Beatriz Souza", "Gerente de Projetos", 8500);

    console.log("--- Cadastrando Funcionários ---");
    empresa.adicionarFuncionario(func1);
    empresa.adicionarFuncionario(func2);
    empresa.adicionarFuncionario(func3);

    // b) Função/Passo para atualizar o salário
    console.log("\n--- Atualizando Salários ---");
    empresa.atualizarSalario(1001, 5000); // Promovendo a Ana!
    
    // Testando o tratamento de erros em atualizações inválidas
    console.log("\n--- Testando Tratamento de Erros ---");
    empresa.atualizarSalario(9999, 3000); // Deve dar erro (não existe)
    empresa.consultarFuncionario(9999);   // Deve dar erro (não existe)

    // c) Função/Passo para consultar funcionário e imprimir os dados
    console.log("\n--- Consultando Funcionário Específico ---");
    const funcionarioConsultado = empresa.consultarFuncionario(1001);
    
    if (funcionarioConsultado) {
        console.log("Dados do funcionário:");
        console.log(`- Matrícula: ${funcionarioConsultado.matricula}`);
        console.log(`- Nome: ${funcionarioConsultado.nome}`);
        console.log(`- Cargo: ${funcionarioConsultado.cargo}`);
        console.log(`- Salário: R$ ${funcionarioConsultado.salario.toFixed(2)}`);
    }
}

// Executando os testes
testarSistema();