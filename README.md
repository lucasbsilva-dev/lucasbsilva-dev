# Lucas Barbosa

Desenvolvedor back-end, focado em Java e Spring Boot. Estudante de ADS em Recife-PE.

## De onde venho

Dois anos como estagiário de suporte de TI na Secretaria de Educação de Pernambuco, atendendo chamados do dia a dia: configuração de rede e IP, impressoras, manutenção das máquinas dos usuários.

Foi ali que decidi ir para o desenvolvimento. Hoje estudo Análise e Desenvolvimento de Sistemas na UniFBV, com conclusão em 2027.

## No que estou trabalhando

**ASCEN Painel** — CRM multi-cliente que estou construindo para a ASCEN, agência de crescimento de Recife da qual sou sócio e responsável pela tecnologia. Cada cliente tem sua própria conta, e a agência acompanha todas pelo mesmo painel.

- Atendimento de WhatsApp e Instagram dentro do Painel, integrado às APIs oficiais da Meta (WhatsApp Cloud API e Instagram API)
- Comentários em publicações viram leads automaticamente
- Automações de atendimento
- API de Conversões da Meta, devolvendo as vendas do CRM para otimizar as campanhas de anúncio
- Deploy em VM na Oracle Cloud, com backup no Object Storage

Stack: Java 21, Spring Boot, BFF, Angular e PostgreSQL. Repositório privado.

**Sovarais** — ERP para uma empresa que vende e instala varais: gerencia clientes, produtos, serviços, pedidos e usuários. Projeto em trio, estruturado em microserviços com arquitetura hexagonal. Sou responsável pelo back-end em Java 21 e Spring Boot, na camada BFF.

Trabalho na camada BFF (Backend for Frontend), que adapta o formato das telas para o formato dos serviços. Antes de codar, escrevo o contrato da API em Markdown e valido com quem implementa o domínio. Foi assim que encontrei uma divergência entre o CPF gravado sem máscara no banco e a tela enviando com máscara, que quebraria todos os cadastros em produção.

Stack do projeto: Java 21, Spring Boot 3.4.5, Angular, PostgreSQL, Docker, Kubernetes e CI/CD no GitHub Actions.

## Desenvolvimento com IA

Uso agentes de IA no dia a dia, mas com o controle do lado de cá:

- Escrevo as regras do projeto (arquitetura, padrões, o que pode e o que não pode) num arquivo de instruções que o agente segue
- O trabalho é dividido em etapas: uma branch e um pull request por etapa
- Leio o relatório de cada etapa, reviso o código e só então faço o merge
- Escrevo prompts completos e específicos, com contexto e critério de pronto, em vez de pedidos vagos

Também estou começando a estudar segurança aplicada a IA: as falhas que surgem quando sistemas passam a depender de modelos de linguagem.

## Conquistas

**1º lugar no Hackathon Inova.aê 2026** (Recife, novembro de 2026) com o Veri+, app de combate à desinformação para pessoas com deficiência visual em Pernambuco. Fiz o MVP e participei do teste de usabilidade com um usuário cego de leitor de tela (TalkBack).

## Contato

- [LinkedIn](https://www.linkedin.com/in/lucas-barbosa-0115ba234/)
- Email: barbosalucas84@gmail.com
