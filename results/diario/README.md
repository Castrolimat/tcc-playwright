# Dados do Diário do Experimento

Exportação dos registros feitos no Diário do Experimento, a ferramenta de anotação usada durante a pesquisa. Os arquivos estão em CSV (UTF-8, separador vírgula, decimal com ponto). Os horários estão no fuso de Brasília (UTC−03:00).

| Arquivo | Conteúdo |
|---|---|
| `execucoes.csv` | Uma linha por execução de caso de teste: validação dos scripts (automatizada), familiarização (manual, fase `preliminar`) e execuções oficiais (manual e automatizada, rodadas 1 a 10). |
| `sessoes.csv` | Sessões cronometradas do investimento inicial: configuração, implementação (uma por caso) e estabilização. |
| `ocorrencias.csv` | As 37 ocorrências registradas, com categoria, caso e quem corrigiu. |

## Colunas principais

- `duracao_ms`: duração em milissegundos. Nas execuções manuais, é o intervalo entre o início e o fim marcados no cronômetro do Diário. Nas automatizadas, é a duração informada pelo relatório JSON do Playwright (coluna `arquivo_playwright`, pasta `results/`).
- `rodada`: na fase oficial, o número do par de rodadas (1 a 10).
- `erro_procedimento`: nas execuções manuais, indica se houve erro de procedimento.

As rodadas automatizadas descartadas não foram importadas no Diário; seus relatórios estão em `results/descartada-*.json` e `results/validacao-*.json`.
