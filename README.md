# Microinterface para visualização de gráficos em uma aplicação de otimização de créditos

## 1. Introdução a proposta

Em um processo de análise de resultados de prescrição de crédito, é necessário visualizar os limites recomendados de modo que seja possível relacionar a quantidade de aprovados com o limite ofertado, além de observar informações complementares como _Quantidade de aprovados_ e _PD media_ do público. A microinterface proposta busca organizar esses dados em um gráfico simples e direto, permitindo uma leitura rápida e comparativa entre faixas.

Para adicionar interatividade ao estudo, a interface inclui um controle de entrada que permite alterar a quantidade de intervalos utilizados na distribuição das faixas. Essa escolha favorece a exploração dos dados, pois o usuário pode analisar a sensibilidade do gráfico com diferentes níveis de granularidade.

## 2. Rascunhos iniciais

As artes iniciais do protótipo foram feitas no Figma para indicar as informações principais da microinterface, incluindo como seria o input de divisão de intervalos da quantidade de aprovados e limites de crédito ofertado, alem das informações que seriam visualizadas com a passagem do mouse por cima da barra do gráfico indicado.

<div align="center">

<sup>Figura 1: Representação inicial da visualização em gráfico</sup>

<img src="./assets/image.png">

<sup>Fonte: Material feito pelo autor (2026)</sup>

</div>

## 3. Implementação da microinterface

A implementação foi realizada com p5.js para manter a programação acessível e permitir uma prototipação rápida. O gráfico é composto por barras que representam o limite ofertado por intervalo, enquanto o valor de _PD media_ e destacado com um marcador visual na parte superior de cada barra. O eixo inferior apresenta a quantidade de aprovados, permitindo a leitura conjunta das duas variáveis.

O resultado final preserva a estrutura do protótipo e adiciona interatividade. A interface apresenta:

- Cabeçalho com título e breve contexto da análise.
- Gráfico de barras com limites ofertados por intervalo.
- Marcadores para visualizar a _PD media_ de cada faixa.
- Modal que aparece com a passagem do mouse, exibindo aprovados, limite e PD media.
- Input para ajuste da quantidade de intervalos.

<div align="center">

<sup>Figura 2: Implementação da microinterface em gráfico de aprovados e limite ofertado</sup>

<img src="./assets/image1.png">

<sup>Fonte: Material produzido pelo autor (2026)</sup>

</div>

## 4. Considerações finais

Este estudo mostra como uma microinterface simples pode apoiar a leitura de dados em um processo de prescrição de crédito. A escolha pelo p5.js contribui para a clareza do código e para a possibilidade de ajustes rápidos durante o processo de aprendizagem. A interatividade, mesmo básica, amplia a compreensão do gráfico e favorece a análise comparativa entre as faixas de aprovação.
