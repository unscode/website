---
name: github-issue-template
description: Gera descrições padronizadas em Markdown para issues do GitHub contendo resumo do que foi feito, protótipo, User Story e casos de teste. Use sempre que o usuário pedir para criar, escrever ou formatar uma descrição de task ou issue.
---

# Gerador de Descrição de Issue (GitHub)

Sempre que for solicitado a criar a descrição de uma task ou issue para o GitHub, responda exclusivamente com um bloco de código Markdown copiável seguindo rigorosamente a estrutura abaixo:

## 📋 Resumo / O que foi feito
[Descrição objetiva e técnica do que foi implementado ou precisa ser desenvolvido]

## 🎨 Protótipo / Design
- **Link do Figma/Protótipo:** [Inserir link ou "Não aplicável"]
- **Observações visuais:** [Detalhes importantes de UI/UX]

## 📖 User Story
**Como** [tipo de usuário/persona]  
**Quero** [ação ou funcionalidade]  
**Para que** [benefício ou valor de negócio]  

### Critérios de Aceite
- [ ] Critério 1
- [ ] Critério 2

## 🧪 Casos de Teste

### Cenário 1: [Nome do cenário principal - Caminho Feliz]
- **Dado que** [contexto inicial]
- **Quando** [ação executada]
- **Então** [resultado esperado]

### Cenário 2: [Nome do cenário de exceção/borda]
- **Dado que** [contexto inicial]
- **Quando** [ação inválida ou erro]
- **Então** [tratamento esperado]
