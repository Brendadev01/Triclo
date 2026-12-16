# Triclo

Aplicativo mobile para quem usa **anticoncepcional** registrar a medicação, a dor e os efeitos colaterais de cada ciclo e **comparar qual medicação funcionou melhor**.

Projeto pessoal desenvolvido para a disciplina de Desenvolvimento Mobile.

## O problema

Quem usa um anticoncepcional trimestral passa meses entre uma aplicação e outra. Nesse tempo é fácil esquecer qual medicação causou mais dor ou mais efeitos colaterais. Na hora de trocar ou de voltar a uma medicação anterior, a decisão acaba sendo feita de memória.

O Triclo guarda esse histórico no celular e mostra, lado a lado, como cada medicação se comportou.

## Funcionalidades

- **Configuração inicial:** nome da medicação, tipo de uso (pílula todos os dias ou aplicação a cada 3 meses) e data de início, que já vem com a data de hoje sugerida. Na aplicação, mostra a data da próxima aplicação, que pode ser ajustada
- **Check-in diário (pílula):** registro de "tomei" ou "não tomei", com horário, confirmação ao desfazer e visão dos últimos dias
- **Acompanhamento do ciclo:** dia atual, progresso e datas previstas
- **Registro de fim de ciclo:** nível de dor, efeitos colaterais e observações
- **Histórico comparativo:** dor média, efeitos mais frequentes e tipo de uso de cada medicação, com destaque para o melhor resultado
- **Privacidade:** os dados ficam salvos apenas no aparelho, com botão para apagar tudo
- **Aviso de saúde:** o app não substitui orientação médica e, em caso de esquecimento da dose, orienta consultar a bula ou o médico

## Acessibilidade

- Níveis de dor identificados por **cor, rostinho, nome e medidor de bolinhas**, e não só pela cor
- Paleta pensada para pessoas com daltonismo (azul, amarelo, laranja e vermelho-escuro)
- Rótulos de acessibilidade nos botões e campos principais

## Tecnologias

- [React Native](https://reactnative.dev/) com [Expo](https://expo.dev/)
- JavaScript
- [React Navigation](https://reactnavigation.org/) (pilha e abas)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para salvar os dados localmente
- [@react-native-community/datetimepicker](https://github.com/react-native-datetimepicker/datetimepicker) para escolher datas
- [@expo/vector-icons](https://docs.expo.dev/guides/icons/) para os ícones

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- App **Expo Go** instalado no celular
- Conta gratuita no [Expo](https://expo.dev/), caso o terminal peça login

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Brendadev01/Triclo.git
cd triclo

# 2. Instale as dependências
npm install

# 3. (se pedir) faça login no Expo
npx expo login

# 4. Inicie o projeto
npx expo start --tunnel
```

Escaneie o QR code com o Expo Go.

> O Expo Go do celular precisa ser compatível com o SDK do projeto (veja a versão de `expo` no `package.json`). O modo `--tunnel` ajuda quando o celular e o computador estão em redes diferentes ou quando a rede bloqueia a conexão.

> No Windows, se o PowerShell reclamar de execução de scripts, use o Prompt de Comando (`cmd`).

## Estrutura do projeto

```
triclo/
├── App.js
└── src/
    ├── components/   # componentes reutilizáveis
    ├── constants/    # cores, níveis de dor, efeitos colaterais e tipos de uso
    ├── context/      # estado global (ciclo, registros e check-ins)
    ├── navigation/   # navegação (pilha e abas)
    ├── screens/      # telas do app
    ├── services/     # armazenamento local
    └── utils/        # funções de data e cálculos do histórico
```
## Telas

| Abertura | Início | Registrar | Histórico |
| --- | --- | --- | --- |
| <img src="docs/screenshots/abertura.jpeg" width="200" alt="Tela de abertura do Triclo"> | <img src="docs/screenshots/inicio.jpeg" width="200" alt="Tela inicial com o ciclo em andamento"> | <img src="docs/screenshots/registrar.jpeg" width="200" alt="Tela de registro de dor e efeitos colaterais"> | <img src="docs/screenshots/historico.jpeg" width="200" alt="Histórico comparando medicações"> |

## Próximos passos

- Calendário com os dias tomados, esquecidos e de menstruação
- Registro de menstruação (início e fluxo)
- Lembretes da próxima aplicação e do horário da pílula
- Gráficos de evolução da dor ao longo dos ciclos
- Relatório em PDF para levar ao médico
- Backup dos dados com login

## Aviso

O Triclo é um registro pessoal e **não substitui orientação médica**. Converse com seu médico antes de trocar de medicação.

## Autoria

Desenvolvido por Brendadev01.