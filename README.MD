````md
# DuPass
https://i.ibb.co/V0dLy6T6/imagem-2026-04-14-205620050.png
Gerador de senhas profissional e avançado, desenvolvido com **HTML, CSS e JavaScript puro**, com interface moderna, geração local no navegador e suporte a múltiplos idiomas.

## Recursos

- Geração de senhas seguras no navegador
- Interface moderna e responsiva
- Suporte a múltiplos idiomas:
  - Português
  - Inglês
  - Espanhol
  - Francês
  - Italiano
  - Japonês
  - Russo
  - Alemão
- Controle de tamanho da senha
- Inclusão opcional de:
  - letras maiúsculas
  - letras minúsculas
  - números
  - símbolos
- Opção para excluir caracteres semelhantes
- Opção para excluir caracteres ambíguos
- Opção para exigir todos os tipos de caracteres ativos
- Medidor de força da senha
- Histórico local das últimas senhas geradas
- Presets rápidos:
  - Equilibrada
  - Forte
  - Memorável
  - PIN

## Estrutura do projeto

```text
dupass/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── app.js
    ├── i18n.js
    ├── password.js
    └── ui.js
````

## Tecnologias usadas

* HTML5
* CSS3
* JavaScript ES Modules

## Como executar

### Opção 1: abrir diretamente

Você pode abrir o arquivo `index.html` no navegador.

### Opção 2: usar um servidor local

Recomendado para evitar problemas com módulos JavaScript.

#### Com Live Server no VS Code

1. Abra a pasta do projeto no VS Code
2. Instale a extensão **Live Server**
3. Clique com o botão direito em `index.html`
4. Escolha **Open with Live Server**

#### Com Node.js

No terminal, dentro da pasta do projeto:

```bash
npx serve .
```

Depois abra no navegador o endereço exibido no terminal.

## Como usar

1. Abra a aplicação no navegador
2. Escolha o idioma desejado
3. Defina o tamanho da senha
4. Ative ou desative os tipos de caracteres
5. Clique em **Gerar**
6. Use o botão **Copiar** para copiar a senha gerada

## Configurações disponíveis

### Tipos de caracteres

* Letras maiúsculas
* Letras minúsculas
* Números
* Símbolos

### Opções extras

* Excluir caracteres semelhantes
  Exemplo: `O`, `0`, `I`, `l`, `1`

* Excluir caracteres ambíguos
  Exemplo: `{ } [ ] ( ) / \ ' " \` , ; : .`

* Exigir todos os tipos
  Garante pelo menos um caractere de cada grupo ativo

## Presets rápidos

### Equilibrada

Senha com configuração padrão equilibrada para uso geral.

### Forte

Senha mais longa e mais robusta para contas importantes.

### Memorável

Senha sem símbolos, pensada para facilitar leitura e digitação.

### PIN

Senha numérica curta para uso como PIN.

## Segurança

* As senhas são geradas localmente no navegador
* Nenhum dado é enviado para servidores
* O histórico é salvo apenas no armazenamento local do navegador
* A geração usa `crypto.getRandomValues()` para aleatoriedade segura

## Arquivos principais

### `index.html`

Estrutura principal da interface.

### `css/styles.css`

Estilos visuais da aplicação.

### `js/i18n.js`

Textos e traduções da interface.

### `js/password.js`

Lógica de geração de senha, embaralhamento e cálculo de força.

### `js/ui.js`

Funções auxiliares de interface e renderização.

### `js/app.js`

Inicialização da aplicação, eventos, integração entre UI, traduções e geração de senha.

## Como testar

Verifique se:

* a interface carrega corretamente
* uma senha é gerada ao abrir a página
* o botão de copiar funciona
* a troca de idioma funciona
* o medidor de força reage às alterações
* os presets aplicam novas configurações
* o histórico é salvo localmente
* o histórico permanece após recarregar a página

## Possíveis melhorias futuras

* botão para mostrar ou ocultar senha
* exportação de configurações
* tema claro e escuro
* geração de passphrases
* indicador visual mais detalhado de entropia
* botão para remover item individual do histórico
* modo acessível com maior contraste
* suporte a mais idiomas

## Licença

Este projeto pode ser usado como base para estudos, personalização e evolução do sistema.

```
```
