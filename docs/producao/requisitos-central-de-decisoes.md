---
estado: primeira versão em desenvolvimento
---

# Requisitos da Central de decisões

A Central é a área de trabalho do autor para consultar, responder e editar as pendências do roadmap. Integra-se ao relatório visual existente. Detalhes de origem, deduplicação e arquitetura geral ficam no [plano de engenharia](plano-central-de-decisoes.md).

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Abrir uma página própria de Decisões a partir da árvore, com retorno à árvore. |
| RF-02 | Agrupar perguntas rastreáveis pelos sete pilares do roadmap e seus subtópicos. Mostrar a nota de origem e manter um ID por decisão. Consolidar repetições e excluir questões já resolvidas. |
| RF-03 | Buscar por pergunta, área e subtópico. Filtrar pendentes e respondidas, exibir o progresso persistido e navegar para a próxima pendente. |
| RF-04 | Abrir uma pergunta em um editor de texto multilinha e permitir alterar respostas já salvas. |
| RF-05 | Salvar automaticamente após pausa na digitação e ao concluir o ditado. Confirmar gravação, manter rascunho em caso de erro e oferecer nova tentativa. |
| RF-06 | Gravar a resposta na nota Markdown responsável e reabri-la após recarregar ou reiniciar o servidor. Agrupar respostas numa seção própria por nota. |
| RF-07 | Iniciar e parar o microfone por pergunta, mostrar a atividade e transcrever português em trechos enquanto o autor ainda está falando. O navegador só captura o áudio. A inferência roda na máquina, por meio de um modelo de fala. |
| RF-08 | Acrescentar cada trecho de ditado à pergunta que iniciou a escuta. Permitir corrigir o texto e preservar a edição digitada. Ao unir segmentos consecutivos do mesmo ditado, remover o ponto isolado quando uma conjunção indica continuação clara. |
| RF-09 | Explicar indisponibilidade do modelo, falha do serviço e permissão de microfone. Permitir continuar escrevendo em cada um desses casos. |
| RF-10 | Detectar respostas alteradas em outra sessão e preservar o texto local para conciliação antes de sobrescrever. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | Após preparar os arquivos do modelo, transcrever sem internet. O aplicativo usa loopback para a inferência e preserva apenas o texto da resposta em disco. |
| RNF-02 | Receber trechos à medida que há pausas ou o limite de um segmento é atingido. O alvo inicial é inserir texto em até 3 s após o fechamento de um trecho típico de 2–5 s, no equipamento alvo com o modelo aquecido. Medir o desempenho antes de declarar essa meta atingida. |
| RNF-03 | Manter o editor responsivo durante o reconhecimento. Enfileirar trechos em ordem, limitar a fila e sinalizar atraso ou falha. |
| RNF-04 | Usar tela clara, com hierarquia enxuta, painel de assuntos discreto e espaço de escrita dominante. Aplicar microanimações curtas e respeitar a preferência por movimento reduzido. |
| RNF-05 | Permitir operação por teclado, manter foco visível, descrever o estado do microfone e oferecer layout funcional em telas estreitas. |
| RNF-06 | Restringir o serviço à máquina local, aceitar alterações somente da origem local esperada, validar tamanho e formato das entradas e gravar somente destinos cadastrados dentro do projeto. |
| RNF-07 | Preservar outros trechos da nota, serializar gravações, detectar revisões divergentes e trocar o arquivo por meio de um temporário no mesmo diretório. |
| RNF-08 | Manter a árvore acessível por arquivo local. Documentar execução e instalação do modelo. Evitar dependências de interface e banco adicionais. |

## Escolha de transcrição

- **whisper.cpp com Whisper Small multilíngue Q5_1** é a primeira configuração. O peso ocupa cerca de 181 MiB. A aplicação envia blocos WAV curtos ao serviço residente via loopback, com o idioma fixado em português. O carregamento é feito uma vez. Em áudio contínuo, isso produz texto incremental por segmentos. [Modelos quantizados](https://huggingface.co/ggerganov/whisper.cpp) · [Servidor local](https://github.com/ggml-org/whisper.cpp/blob/v1.8.3/examples/server/README.md)
- **Whisper Base multilíngue Q5_1** é o perfil a comparar se a CPU ficar atrás da fala. O peso ocupa cerca de 57 MiB. Em hardware com GPU compatível, o perfil **Large V3 Turbo Q5_0**, de cerca de 547 MiB em disco, é candidato a comparação de qualidade e latência. Desempenho e qualidade dependem do hardware e do áudio real. [Pesos oficiais convertidos](https://huggingface.co/ggerganov/whisper.cpp)
- **Faster Whisper** é alternativa com runtime Python e CTranslate2. **Nemotron Streaming via sherpa-onnx** é candidato se o projeto precisar de streaming nativo com suporte a pt-BR. O primeiro recorte usa um único motor para manter instalação, teste e manutenção pequenos. [Faster Whisper](https://github.com/SYSTRAN/faster-whisper) · [Sherpa e Nemotron Streaming](https://k2-fsa.github.io/sherpa/onnx/nemo/nemotron-streaming.html)

## Primeira medição

No Windows x64 com Ryzen 5 3500X de seis núcleos, 16 GB e Node.js 24, o Whisper Small Q5_1 processou três recortes de 5,4 s em **1,14 s**, **1,23 s** e **1,15 s** pela API local. A transcrição retornou texto em português para os três recortes. O teste usa gravações públicas e mede a API com o motor carregado. A precisão com termos do Jurtl3, o microfone real e o comportamento durante ditado prolongado ainda precisam de teste de uso. [Amostras do CML-TTS](https://github.com/freds0/CML-TTS-Dataset/blob/main/index.html)

A versão inicial tem 53 perguntas nos sete pilares, com links para as notas responsáveis. O inventário pode ser ampliado conforme as rodadas de design avançarem.

## Aceite da primeira versão

- Abrir cada pilar com suas subdivisões, localizar uma pergunta pelo texto e seguir o link até a nota correta.
- Digitar, aguardar confirmação, recarregar, editar e conferir o mesmo bloco da nota. Ensaiar falha sem perder o rascunho e conflito entre duas revisões.
- Falar em português, observar a inserção durante uma fala longa, parar e conferir a resposta persistida. Repetir com silêncio, mudança de pergunta, microfone negado e internet desligada.
- Medir o intervalo entre o fechamento de um trecho e sua inserção, além da qualidade percebida em termos do projeto como Mago, Cavaleiro, bioma e saque.

[Plano da Central](plano-central-de-decisoes.md) · [Produção](producao.md)
