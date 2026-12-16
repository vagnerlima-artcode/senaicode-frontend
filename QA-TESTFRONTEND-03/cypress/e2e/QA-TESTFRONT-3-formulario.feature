# language: pt
Característica: Interação com Formulário e Botões de Exemplo
    Como um estudante de QA
    Quero preencher campos, clicar em botões e marcar checkboxes na página de exemplos
    Para validar o funcionamento básico do Cypress com Cucumber

Exemplo: 1.Preencher e-mail válido com sucesso
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "type"
    E digito o e-mail "aluno@senaibahia.com.br"
    Então o campo de e-mail deve conter o valor "aluno@senaibahia.com.br"

Cenário: 2.Clicar no botão com sucesso
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "Querying"
    E clico no botão com id "query-btn"
    Então o botão deve exibir o texto "Button"

Cenário: 3.Marcar o checkbox
    Dado que acesso a página inicial do Cypress
    Quando acesso o caminho "/commands/actions"
    E desço a tela até a seção de checkboxes ".action-checkboxes"
    E marco o checkbox com valor "checkbox1"
    Então o checkbox com valor "checkbox1" deve estar marcado
    E desmarco o checkbox com valor "checkbox1"
    Então o checkbox com valor "checkbox1" deve estar desmarcado

Cenário: 4.Select
    #Dado que acesso a página inicial do Cypress
    #Quando acesso o caminho "/commands/actions"
    #E desço a tela até a seção de Select ".action-select"
    #E verifico não deve ter opção para selecionar "--Select a fruit--"



