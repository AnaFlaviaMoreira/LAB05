# LAB05 - Sistema de Gerenciamento de Funcionários

Esta aplicação em TypeScript simula um sistema para o departamento de Recursos Humanos de uma empresa, gerenciando o cadastro, a atualização salarial e a consulta de funcionários.

## Requisitos Técnicos Aplicados
- Criação das classes `Funcionario` e `Empresa`.
- Uso de modificadores de acesso: propriedades do funcionário como `public` e a lista de funcionários da empresa como `private`.
- Tipagem estática rigorosa para variáveis, parâmetros de métodos e retornos de funções (incluindo o uso de união de tipos `Funcionario | undefined`).
- Validação e tratamento de erros utilizando métodos de array (`find`) para lidar com tentativas de alterar ou buscar matrículas não cadastradas.

## Como executar o programa

1. Abra o terminal na pasta raiz do projeto (`LAB05`).
2. Caso ainda não tenha as dependências instaladas, execute:
   ```bash
   npm init -y
   npm install -D typescript ts-node @types/node
   npx tsc --init