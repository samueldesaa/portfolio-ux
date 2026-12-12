// Conteúdo dos 6 cases. Os itens "pending" precisam de confirmação do Samuel.
const CASES = [
{
  id:"greenhealth", cat:"iot", n:"01", title:"GreenHealth", sub:"Monitoramento de plantas com sensores e IA",
  cover:"img/DashboardWeb.png", tags:["Dashboard","IoT","IA"],
  card:"ESP32 com sensores em dois vasos, dashboard web e uma IA local que compara cada leitura com o perfil da espécie.",
  lede:"Sistema de IoT que mede umidade do solo, luz, temperatura e umidade do ar de cada vaso e avisa quando a planta precisa de água ou de mais luz, de acordo com a espécie.",
  meta:[["Papel","UX/UI, front-end e hardware"],["Tipo","Projeto acadêmico individual"],["Ferramentas","HTML, CSS, JS, Chart.js, Python, ESP32"],["Links",'<a href="https://github.com/samueldesaa/GreenHealth-IOT-Samuel-Chaves" target="_blank">Repositório ↗</a>']],
  problem:["O cuidado com plantas domésticas costuma ser manual e intuitivo. Espécies diferentes exigem quantidades distintas de água, luz, temperatura e umidade, e o usuário raramente sabe o momento certo de regar.","Pergunta norteadora: como avisar a pessoa na hora certa, levando em conta o que cada espécie precisa?"],
  users:[["Pessoa com rotina intensa","Possui plantas, mas esquece a rega e percebe o problema apenas quando a planta já está debilitada."],["Iniciante no cultivo","Desconhece que uma samambaia e uma jiboia demandam cuidados diferentes."]],
  research:["Levantamento em artigos, extensões universitárias e guias de cultivo, consolidado em uma base com mais de 60 perfis botânicos.","Valores brutos dos sensores, como “LDR 2200”, não têm significado para o usuário: a interface precisa dizer “luminosidade baixa”.","Uma regra única de irrigação atende mal a espécies com necessidades opostas."],
  pending:"Houve entrevista ou teste com usuários? Se houve, descreva em duas linhas para incluir aqui.",
  decisions:[["Valores atuais primeiro","Cartões com a leitura de cada sensor no topo; o histórico em gráficos fica abaixo, para quem deseja aprofundar."],["Alertas por planta","As recomendações da IA são agrupadas por vaso e identificadas pela espécie, evitando orientações misturadas."],["Status no próprio aparelho","LED colorido no protótipo: verde para operação normal, vermelho para desconexão e azul durante a rega."]],
  gallery:[["img/IndicacoesIA.png","Central da IA com indicações separadas por planta"],["img/CentralIA.png","Alertas, dicas e notificações"],["img/irrigacao_web.gif","Irrigação automática por servo (GIF)"],["img/DashboardMobile.jpg","Versão para celular",true]],
  result:"Protótipo funcional com dois vasos, acompanhamento em tempo real no computador e no celular e uma base com mais de 60 perfis botânicos. Próximas etapas: testes com usuários e simplificação da versão mobile."
},
{
  id:"aomeuredor", cat:"mobile", n:"02", title:"Ao Meu Redor", sub:"Jornada do participante em grandes eventos",
  cover:"img/aomeuredor.png", phone:true, tags:["Jornada do usuário","Mobile","MVP"],
  card:"MVP que organiza a chegada, a permanência e a saída do público no Multicenter Sebrae.",
  lede:"MVP mobile que organiza a experiência do participante em eventos de grande porte, da reserva de acesso à saída, no Multicenter Sebrae, em São Luís.",
  meta:[["Tipo","TXM Challenge · equipe Team Two"],["Ferramentas","HTML, CSS, JavaScript"],["Links",'<a href="https://txm-challenge-team-two.vercel.app" target="_blank">Protótipo ↗</a>']],
  problem:["Em eventos de grande porte, o participante enfrenta filas, atrasos, confusão no estacionamento e informações desencontradas. O complexo possui quatro entradas, e quem chega não sabe qual delas usar.","Os problemas aparecem antes de entrar (qual portão, onde estacionar), durante o evento e na saída, quando todo mundo vai embora ao mesmo tempo."],
  users:[["Participante","Precisa saber por onde entrar, onde estacionar e o que acontece em cada horário."],["Convidados, fornecedores e funcionários","Têm acessos e horários diferentes e não deveriam disputar a mesma fila."]],
  research:["Mapeamento da jornada em três momentos: pré-evento, durante o evento e pós-evento.","Os fluxos precisam ser separados por perfil e por meio de transporte, como aplicativo, carro próprio, moto, van ou carga.","No pós-evento, a maior dor é a saída simultânea de todo o público."],
  pending:"Qual foi o seu papel na equipe? Houve conversa com participantes ou com a organização do Multicenter?",
  decisions:[["Jornada em três telas","Cada momento do evento tem a sua tela, com uma única tarefa principal e linguagem direta."],["Recomendação, não escolha","Em vez de listar as quatro entradas, o app sugere a entrada, o setor e o horário de chegada ideais."],["Saída escalonada","O participante informa quando pretende sair e recebe o horário com menor espera."]],
  gallery:[["img/amr_preEvento.png","01 · Pré-evento: reserva e entrada recomendada",true],["img/amr_duranteEvento.png","02 · Durante: credenciamento por QR Code e mapa",true],["img/amr_posEvento.png","03 · Pós-evento: saída inteligente",true]],
  result:"Protótipo navegável das três etapas da jornada, apresentado no TXM Challenge. A próxima fase prevê validação com participantes reais em um evento no Multicenter Sebrae."
},
{
  id:"chaveiros", cat:"tool", n:"03", title:"Chaveiros Personalizados", sub:"Editor de chaveiros para impressão 3D",
  cover:"img/chaveiros.png", tags:["Configurador","3D","React"],
  card:"Editor que permite criar um chaveiro com nome e exportá-lo pronto para impressão 3D.",
  lede:"Editor web que permite a qualquer pessoa criar um chaveiro com nome e baixá-lo pronto para impressão 3D, sem conhecimento de modelagem.",
  meta:[["Papel","UX/UI e desenvolvimento"],["Tipo","Projeto pessoal"],["Ferramentas","React, Vite, Three.js"],["Links",'<a href="https://chaveiros-personalizados-iota.vercel.app" target="_blank">Aplicação ↗</a>']],
  problem:["Criar um chaveiro personalizado exige conhecimento de modelagem 3D. Erros comuns, como letras soltas ou furos pequenos demais, só aparecem depois da impressão, com perda de tempo e material."],
  users:[["Quem vende peças impressas","Precisa produzir variações rapidamente para cada cliente."],["Usuário leigo","Quer apenas digitar um nome e escolher um estilo."]],
  research:["Os erros que inviabilizam a peça precisam ser apontados antes da exportação.","Medidas reais em milímetros dão segurança sobre o tamanho final.","Poucas opções bem escolhidas funcionam melhor que um editor complexo."],
  decisions:[["Aviso preventivo","Mensagem clara quando há partes soltas, com a ação recomendada: unir letras, reduzir o espaçamento ou usar o pincel."],["Prévia em tempo real","Desenho 2D sempre visível e prévia 3D sob demanda, com as dimensões exibidas abaixo."],["Escolhas visuais","Fontes apresentadas como cartões com amostra e descrição curta, como “mais grossa” ou “cursiva”."]],
  gallery:[["img/chaveiros.png","Editor com aviso de partes soltas e medidas reais"]],
  result:"Ferramenta publicada e em uso, com exportação em STL (única ou separada por cor) e OBJ."
},
{
  id:"filamento", cat:"tool", n:"04", title:"Gerador de Filamento", sub:"Filamento no tamanho certo para cada mesa",
  cover:"img/filamento.png", tags:["Impressão 3D","Ferramenta","Acessibilidade"],
  card:"Calcula o trecho de filamento ideal para cada mesa: mais material por impressão, menos sobra e resultados repetíveis.",
  lede:"Ferramenta web livre que gera o caminho de um trecho de filamento impresso na própria mesa. Ela calcula o comprimento que cabe na área útil, compara formatos para render mais material por impressão e exporta o STL pronto para o fatiador. Serve para criar cores próprias, aproveitar sobras de rolos e testar materiais e texturas.",
  meta:[["Papel","UX/UI e desenvolvimento"],["Tipo","Projeto pessoal"],["Ferramentas","JavaScript, Three.js"],["Links",'<a href="https://gerador-filamento.vercel.app" target="_blank">Aplicação ↗</a>']],
  problem:["Produzir trechos de filamento na própria impressora exige calcular comprimento, folga entre voltas e área útil da mesa. Sem esse cálculo, o caminho não cabe, sobra material ou a impressão rende menos do que poderia.","O erro só aparece ao fatiar o arquivo, depois de tempo perdido.","Pergunta norteadora: como saber, antes de imprimir, o tamanho certo do trecho e o formato que rende mais filamento?"],
  users:[["Makers e laboratórios","Criam cores próprias, aproveitam sobras de rolos e testam materiais, sempre buscando menos desperdício."],["Pessoas com baixa visão","Precisam de contraste alto e de texto ampliável para operar a ferramenta."]],
  research:["O comprimento precisa ser exato para que a quantidade de material seja previsível e possa ser repetida em outra impressão.","Cada formato de caminho aproveita a mesa de um jeito: escolher bem rende mais filamento por impressão.","A validação deve acontecer enquanto o usuário ajusta os parâmetros, e unidades diferentes (metros e milímetros) precisam ficar sempre visíveis."],
  decisions:[["Máximo de filamento por impressão","Espiral redonda, quadrada e cobrinha: a prévia mostra qual formato cabe mais filamento na mesa antes de imprimir."],["Acessibilidade no topo","Tema claro ou escuro, alto contraste e ajuste do tamanho do texto ficam sempre à vista."],["Configuração repetível","Mesa, formato, comprimento e folga ficam à vista, fáceis de anotar e repetir em outra impressão."],["Unidade em cada campo","Cada campo exibe a sua unidade (m ou mm) dentro do próprio controle."],["Validação contínua","A ferramenta avisa quando o caminho não cabe na mesa e volta ao 2D quando um parâmetro muda."]],
  gallery:[["img/filamento.png","Formatos, parâmetros e prévia 2D com as medidas da mesa"]],
  result:"Ferramenta publicada, que calcula o trecho de filamento no tamanho certo para cada mesa, com três formatos de caminho, suporte a mesas retangulares e exportação em STL pronta para o fatiador."
},
{
  id:"creality", cat:"iot tool", n:"05", title:"Creality Monitor", sub:"Painel remoto das impressoras do laboratório",
  cover:"img/creality.png", tags:["Painel","Monitoramento","ESP32"],
  card:"Acompanhamento de todas as impressoras 3D do laboratório pelo celular, com status e câmera.",
  lede:"Painel que permite acompanhar, pelo celular ou pelo computador, todas as impressoras 3D do laboratório MARAMAKER, com status e imagem da câmera.",
  meta:[["Papel","UX/UI, front-end e firmware"],["Tipo","Projeto do laboratório MARAMAKER"],["Ferramentas","ESP32, C++, Vercel"],["Links",'<a href="https://github.com/samueldesaa/creality-monitor-esp32" target="_blank">Repositório ↗</a>']],
  problem:["Para saber se uma impressão terminou ou falhou, era preciso ir até o laboratório. As impressoras mudam de IP e a câmera só funciona dentro da rede local."],
  users:[["Equipe do laboratório","Acompanha várias impressões ao mesmo tempo e precisa agir rápido diante de uma falha."]],
  research:["As informações mais consultadas são o estado, o percentual, o tempo restante e a imagem atual.","O acesso precisa ser simples, mas protegido por senha."],
  decisions:[["Uma tela, todas as impressoras","As impressoras aparecem lado a lado, cada uma com estado, temperaturas, camada e tempo restante."],["Imagem a cada 5 segundos","Um quadro atualizado em vez de vídeo contínuo: suficiente para conferir a peça e leve no celular."],["Entrada com senha única","Acesso protegido com uma única senha de visualização, sem cadastro."]],
  gallery:[["img/creality.png","Tela de acesso do painel"]],
  result:"Painel em uso no laboratório, com descoberta automática das impressoras e imagem da câmera, usando apenas uma ESP32 ligada o tempo todo."
},
{
  id:"apriltag", cat:"tool", n:"06", title:"AprilTag Studio", sub:"Gerador de marcadores no navegador",
  cover:"img/apriltag.png", tags:["Ferramenta","Acessibilidade","Robótica"],
  card:"Geração de marcadores AprilTag em lote, com prévia paginada e uso completo pelo teclado.",
  lede:"Gerador gratuito de marcadores AprilTag, usados em robótica e visão computacional, que funciona inteiramente no navegador.",
  meta:[["Papel","UX/UI e desenvolvimento"],["Tipo","Projeto pessoal"],["Ferramentas","HTML, CSS, JavaScript"],["Links",'<a href="https://apriltaggenerator.vercel.app" target="_blank">Aplicação ↗</a>']],
  problem:["Equipes de robótica precisam de dezenas de marcadores AprilTag. As ferramentas existentes geram um por vez ou exigem instalação."],
  users:[["Equipes de robótica","Precisam de faixas inteiras de IDs, impressas no tamanho certo."]],
  research:["Faixas grandes de IDs travam a interface se forem exibidas de uma vez.","Cada família tem um limite de IDs, e o erro precisa ser explicado ao usuário."],
  decisions:[["Prévia paginada","Os marcadores aparecem em cartões, por páginas, mantendo a interface ágil."],["Erro explicado","Se a faixa ultrapassa o limite da família, a ferramenta informa qual ID é inválido."],["Teclado e privacidade","Todos os controles funcionam pelo teclado, e nenhum arquivo é enviado a servidores."]],
  gallery:[["img/apriltag.png","Seleção de família, faixa de IDs e prévia"]],
  result:"Ferramenta publicada, com três famílias, quatro resoluções e download individual ou em ZIP."
}];

// ===== Roteiro de 9 partes: contexto, pesquisa, processo, prints explicativos e números =====
const P='img/prints/';
const EXTRA={
greenhealth:{
  cover:"img/irrigacao_web.gif", coverPhone:true,
  context:"Projeto de IoT desenvolvido no curso de Sistemas de Informação: unir sensores, automação e dados botânicos para apoiar quem cuida de plantas em casa.",
  study:["Revisão de artigos, extensões universitárias, sites técnicos e blogs especializados em plantas domésticas.","Consolidação em uma planilha com mais de 60 perfis botânicos: água, luz, temperatura e umidade ideais de cada espécie."],
  process:[["Pesquisa botânica","A revisão de fontes virou uma planilha com mais de 60 perfis de plantas."],["Arquitetura","Três partes ligadas por MQTT: ESP32 com sensores, dashboard web e central de IA local.","img/Diagrama.png"],["Hardware","ESP32 lê umidade do solo, luz, temperatura e umidade do ar; servos fazem a rega.","img/Estrutura.jpeg"],["Comunicação e dados","Um tópico MQTT por sensor e por comando. O Node-RED guarda o histórico."],["Interfaces","Dashboard web e mobile: valor atual primeiro, depois gráficos e controle manual.","img/DashboardMobile.jpg"],["Central da IA","Python compara cada leitura com o perfil da espécie e escreve alertas e dicas.","img/IndicacoesIA.png"],["Protótipo","Dois vasos com servo de irrigação e LED RGB de status.","img/irrigacao_web.gif"]],
  shots:[
   {t:'Irrigação automática',ph:1,src:'img/irrigacao_web.gif',pins:[[62,40,'Servo abre a água','Quando a umidade do solo cai abaixo do limite da espécie, o servo libera a água no vaso.']]},
   {t:'Dashboard em tempo real',url:'greenhealth · dashboard',src:'img/DashboardWeb.png',pins:[[15,58,'Um cartão por sensor','Umidade, luz, temperatura e ar, com o valor atual em destaque.'],[85,14,'Conexão sempre visível','O status do MQTT fica no topo: se cair, o usuário sabe na hora.']]},
   {t:'Central da IA',url:'greenhealth · central da IA',src:'img/IndicacoesIA.png',pins:[[17,22,'Uma coluna por planta','Cada vaso tem seu painel, com o nome da espécie no topo.'],[50,84,'Alertas separados das dicas','Avisos urgentes em amarelo; recomendações em texto neutro.']]}],
  metrics:[["2","vasos no protótipo"],["60+","perfis botânicos"],["4","tipos de leitura"]]},
aomeuredor:{
  context:"TXM Challenge: desafio para melhorar a experiência do público em eventos de grande porte no Multicenter Sebrae, em São Luís. Projeto da equipe Team Two.",
  study:["Mapeamento do local: quatro entradas, quatro estacionamentos, credenciamento, auditório e serviços.","Levantamento dos perfis de acesso (participante, convidado, fornecedor, funcionário) e dos meios de transporte."],
  process:[["Mapa da jornada","Antes, durante e depois do evento, com as dores de cada momento."],["Perfis e transportes","Cada combinação leva a uma entrada e a um setor diferentes."],["Pré-evento","Reserva em três campos e entrada recomendada.",P+"amr_pre_crop.webp"],["Durante","Credenciamento por QR Code e mapa com pontos tocáveis.",P+"amr_durante_crop.webp"],["Pós-evento","Horário de saída sugerido para reduzir a espera.",P+"amr_pos_crop.webp"],["Apresentação","Protótipo navegável apresentado no TXM Challenge."]],
  shots:[
   {t:'Pré-evento · reserva',ph:1,src:P+'amr_pre_crop.webp',pins:[[35,32,'Reserva em três campos','Nome, perfil e horário: o mínimo para organizar a chegada.'],[35,50,'Transporte define o setor','Carro, moto ou app levam a entradas diferentes.'],[40,91,'Entrada recomendada','A rota já sai pronta para o app de direção.']]},
   {t:'Durante o evento · mapa',ph:1,src:P+'amr_durante_crop.webp',pins:[[45,13,'Zoom e gesto de pinça','O mapa aceita pinça no celular e Ctrl + scroll no computador.'],[55,46,'Pontos tocáveis','Entradas, estacionamentos e serviços direto no mapa.'],[25,79,'Orientação do ponto','Ao tocar, aparece como chegar e atalhos para o próximo passo.']]},
   {t:'Pós-evento · saída',ph:1,src:P+'amr_pos_crop.webp',pins:[[30,18,'Quando e como vai sair','Horário previsto e meio de transporte.'],[22,55,'Melhor horário sugerido','O sistema explica por que 18h27 é melhor que 17h30.'],[45,84,'Comparação com selos','Cada horário mostra a espera: maior, média ou melhor.']]}],
  metrics:[["3","momentos da jornada"],["4","entradas mapeadas"],["4","estacionamentos"]]},
chaveiros:{
  cover:P+"chav_2d.webp",
  context:"Chaveiros com nome são pedidos frequentes para quem imprime em 3D, e cada nome exige um modelo novo.",
  study:["Análise dos erros que inviabilizam a peça: letras soltas, furo pequeno e espessura insuficiente.","Comparação de fontes e estilos que funcionam bem impressos em tamanho pequeno."],
  process:[["Problema","Listar os erros que só aparecem depois da impressão."],["Editor 2D","Nome, fontes em cartões e estilo, com medidas reais.",P+"chav_2d.webp"],["Validação","Aviso de partes soltas, com a ação recomendada."],["Prévia 3D","Peça girável antes de exportar.",P+"chav_3d.webp"],["Exportação","STL único, STL por cor ou OBJ."]],
  shots:[
   {t:'Editor 2D · com contorno',url:'chaveiros-personalizados.vercel.app',src:P+'chav_2d.webp',pins:[[19,23,'Digite o nome','A prévia muda a cada letra digitada.'],[25,67,'Fontes em cartões','Cada fonte aparece escrita com o próprio nome; a escolhida ganha borda laranja.'],[62,39,'Duas cores na mesma peça','Letras brancas sobre a base verde, com contorno para destacar o nome.'],[63,71,'Medidas reais','Tamanho, furo e cores escritos sob a prévia, sem surpresa na impressão.'],[49,87,'Exportar em destaque','STL único ou um arquivo por cor, pronto para o fatiador.']]},
   {t:'Prévia 3D',url:'chaveiros-personalizados.vercel.app',src:P+'chav_3d.webp',pins:[[63,39,'Peça girável','Arraste para ver a peça de todos os lados antes de imprimir.'],[63,64,'Dica no lugar certo','A instrução aparece logo abaixo da peça.'],[37,77,'Volta rápida ao 2D','Um botão leva de volta à edição.']]}],
  metrics:[["7","fontes"],["2","cores por peça"],["3","opções de exportação"]]},
filamento:{
  cover:P+"fil_quadrada.webp",
  context:"Na impressão 3D, makers e laboratórios produzem trechos de filamento na própria mesa para combinar cores, aproveitar sobras de rolos ou testar materiais e texturas. Cada impressão precisa caber na mesa e render o máximo de material.",
  study:["Cálculo do comprimento de filamento que cabe em mesas comuns, como 220 × 220 mm e 300 × 200 mm, descontando folga entre voltas e margem da borda.","Comparação dos formatos de caminho para descobrir qual rende mais filamento em cada mesa.","Revisão de boas práticas de acessibilidade: contraste, tamanho de texto e uso pelo teclado."],
  process:[["Objetivo","Definir o uso do trecho: combinar cores, aproveitar sobras ou testar um material."],["Parâmetros","Mesa, borda, comprimento e folga, cada um com sua unidade."],["Prévia 2D","Caminho desenhado sobre a mesa, com as medidas.",P+"fil_quadrada.webp"],["Prévia 3D","Trajetória em 3D antes de exportar.",P+"fil_3d.webp"],["Acessibilidade","Tema claro, alto contraste e ajuste do texto.",P+"fil_contraste.webp"],["Exportação","STL pronto para o fatiador."]],
  shots:[
   {t:'Parâmetros e prévia 2D',url:'gerador-filamento.vercel.app',src:P+'fil_quadrada.webp',pins:[[21,28,'Formato com ícone','Redonda, quadrada ou cobrinha em botões visuais.'],[21,42,'Unidade dentro do campo','mm ou m ao lado do número, sem dúvida.'],[62,29,'Mesa desenhada','As medidas da mesa aparecem na própria prévia.'],[74,8,'Acessibilidade no topo','Tema, contraste e tamanho do texto a um clique.']]},
   {t:'Prévia 3D',url:'gerador-filamento.vercel.app',src:P+'fil_3d.webp',pins:[[65,64,'Trajetória em 3D','Confere o caminho antes de exportar.'],[21,97,'Volta fácil ao 2D','Um botão para ajustar e conferir de novo.']]},
   {t:'Tema claro e alto contraste',url:'gerador-filamento.vercel.app',src:P+'fil_contraste.webp',pins:[[68,5,'Um clique','Liga o tema claro e o alto contraste.'],[20,38,'Bordas reforçadas','Campos e textos mais marcados para baixa visão.']]}],
  metrics:[["3","formatos de caminho"],["1,75 mm","diâmetro do filamento"],["2","prévias: 2D e 3D"],["3","recursos de acessibilidade"]]},
creality:{
  cover:P+"creality_painel.webp",
  context:"Laboratório MARAMAKER, com várias impressoras 3D Creality funcionando ao mesmo tempo e uma equipe que nem sempre está no local.",
  study:["Observação da rotina do laboratório: o que a equipe precisa saber de cada impressão sem ir até a máquina.","Limitações técnicas: IP das impressoras muda e a câmera só abre na rede local."],
  process:[["Descoberta","A ESP32 encontra as impressoras na rede, mesmo quando o IP muda."],["Coleta","Estado, temperaturas, arquivo, progresso e tempo restante de cada uma."],["Acesso","Entrada com uma única senha de visualização.","img/creality.png"],["Painel","Uma tela com todas as impressoras do laboratório.",P+"creality_painel.webp"],["Câmera","Imagem ao vivo ou último quadro, sem sair do painel.",P+"creality_camera.webp"]],
  shots:[
   {t:'Painel do laboratório',url:'creality-monitor-esp32.vercel.app',src:P+'creality_painel.webp',pins:[[78,12,'Saúde da ESP32','Último contato, Wi-Fi, memória e firmware numa linha só.'],[9,32,'Prévia do modelo','Miniatura da peça que está sendo impressa.'],[45,24,'Estado em cor','Azul quando imprime, verde quando está ociosa: dá para ler de longe.'],[34,42,'Progresso e tempo','Barra, porcentagem e tempo restante juntos.']]},
   {t:'Câmera ao vivo',url:'creality-monitor-esp32.vercel.app',src:P+'creality_camera.webp',pins:[[9,31,'Câmera ao vivo','A imagem da impressora entra no lugar da prévia quando a câmera está ativa.'],[57,32,'Último quadro','Sem vídeo, o painel mostra há quanto tempo foi tirada a última imagem.'],[28,33,'Temperaturas','Bico e mesa lado a lado para conferir o material.']]},
   {t:'Acesso ao painel',url:'creality-monitor-esp32.vercel.app',src:'img/creality.png',pins:[[49,21,'Entrada direta','Uma única tela antes do painel, sem cadastro.'],[50,32,'Senha de visualização','Protege o laboratório sem complicar o acesso da equipe.']]}],
  metrics:[["3","impressoras no painel"],["1","ESP32 ligada o tempo todo"],["1","senha de acesso"]]},
apriltag:{
  cover:P+"april.webp",
  context:"Em robótica e visão computacional, AprilTags são marcadores impressos que o robô usa para se localizar e reconhecer objetos.",
  study:["Comparação com geradores existentes, que criam um marcador por vez ou exigem instalação.","Levantamento dos limites de IDs de cada família de marcadores."],
  process:[["Configuração","Família, faixa de IDs e resolução da imagem."],["Validação","Limite de IDs de cada família explicado ao usuário."],["Prévia paginada","Cartões por página, sem travar a interface.",P+"april.webp"],["Exportação","PNG individual ou ZIP com todos."]],
  shots:[
   {t:'Configuração e prévia',url:'apriltaggenerator.vercel.app',src:P+'april.webp',pins:[[25,42,'Família recomendada','A opção mais usada já vem marcada.'],[24,61,'Faixa de IDs','A contagem de marcadores aparece logo abaixo.'],[62,49,'Prévia em cartões','Cada marcador com seu botão de download.'],[25,97,'Baixar tudo','PNG ou ZIP de uma vez.']]}],
  metrics:[["3","famílias"],["4","resoluções"],["0","arquivos enviados a servidores"]]}
};

// ===== Desafios da Trilha de UX Design (programa Trilhas) =====
const P2='img/prints/';
CASES.unshift(
{
  id:"conecta-artesaos", cat:"ux mobile", n:"", title:"Conecta Artesãos", sub:"Desafio 3 · Trilha de UX Design",
  cover:P2+"ca3_telas.webp", tags:["Figma","Protótipo","Mobile"],
  card:"Plataforma mobile que aproxima artesãos maranhenses de quem procura peças feitas à mão, com protótipo navegável no Figma.",
  lede:"Plataforma digital responsiva, pensada primeiro para o celular, que reúne peças, artesãos e feiras do Maranhão em um só lugar. O desafio transformou a pesquisa do Desafio 2 em interface navegável.",
  meta:[["Papel","Identidade visual, interfaces, protótipo no Figma e organização do grupo"],["Tipo","Desafio 3 · Trilha de UX Design · em grupo"],["Ferramentas","Figma"],["Links",'<a href="https://www.figma.com/proto/76xAq0NXN0ein8J6KaghAD/Conecta-artes%C3%A3os?node-id=104-3619&p=f&t=rzDHYGpypJGL23X3-0&scaling=min-zoom&content-scaling=fixed&page-id=50%3A148&starting-point-node-id=108%3A4711&show-proto-sidebar=1" target="_blank" rel="noopener">Protótipo navegável</a> · <a href="https://www.figma.com/design/76xAq0NXN0ein8J6KaghAD/Conecta-artes%C3%A3os?node-id=50-148&p=f" target="_blank" rel="noopener">Arquivo de design</a>']],
  problem:["Não existe um lugar que reúna as peças, os preços, os artesãos e as feiras do Maranhão. Quem quer comprar artesanato local acaba dependendo das feiras, e nem sempre consegue ir.","Pergunta norteadora: como permitir que qualquer pessoa descubra uma peça, veja o preço e fale direto com quem a fez, sem complicar a compra?"],
  users:[["Moradores e turistas","Valorizam peças feitas à mão, mas não sabem onde encontrar os artesãos nem quando acontecem as feiras."],["Artesãos maranhenses","Precisam ser encontrados e divulgar o próprio trabalho sem depender de lojas virtuais complexas."]],
  research:["83,3% dos participantes relataram alguma dificuldade para comprar artesanato.","33,3% não conseguem consultar os preços com antecedência.","25% não sabem onde encontrar os artesãos, e outros 25% dependem das feiras sem conseguir frequentá-las."],
  decisions:[["Três atalhos na primeira tela","Artesãos, Peças e Feiras e Eventos respondem às três dores levantadas na pesquisa."],["Preço sempre visível","O valor aparece na galeria e no detalhe da peça, antes de qualquer contato."],["Compra direta pelo WhatsApp","O botão “Falar com artesão” leva à conversa, sem pagamento ou cadastro obrigatório nesta versão."],["Acessibilidade desde o protótipo","Letra maior e menor, modo escuro e alto contraste foram desenhados e testados nas telas principais."]],
  gallery:[],
  result:"Protótipo navegável no Figma com identidade visual própria, cinco telas principais, fluxos de acesso e descoberta reorganizados em grupos e variações de acessibilidade testadas."
},
{
  id:"conecta-artesao", cat:"ux", n:"", title:"Conecta Artesão", sub:"Desafio 2 · Trilha de UX Design",
  cover:P2+"ca2_capa.webp", tags:["Pesquisa","Persona","MVP"],
  card:"Pesquisa com artesãos independentes, persona e escopo de MVP para uma vitrine que conta a história de cada peça.",
  lede:"Estudo de UX sobre a dificuldade de artesãos independentes em serem encontrados: pesquisa, persona, problema, escopo de MVP e proposta de solução.",
  meta:[["Papel","Pesquisa, persona, escopo e proposta de solução"],["Tipo","Desafio 2 · Trilha de UX Design · em dupla com Nailson Rodrigues Cutrim"],["Ferramentas","Questionário online, entrevistas, apresentação"]],
  problem:["Artesãos gastam tempo na divulgação e enfrentam barreiras técnicas para alcançar compradores, o que gera pouca visibilidade e vendas inconstantes.","Pergunta norteadora: como ajudar o artesão a vender sem precisar virar produtor de conteúdo no Instagram?"],
  users:[["D. Márcia, ceramista, 52 anos","Passa oito horas por dia no ateliê e se sente perdida entre postagens, vídeos e ferramentas digitais."],["Consumidor consciente","Procura peças genuínas e quer conhecer a história de quem as produziu."]],
  research:["82% dos artesãos relatam dependência quase total do Instagram.","74% sentem competir com produtos industriais baratos.","Três barreiras recorrentes: alcance instável, marketplaces que não valorizam o feito à mão e frete individual caro."],
  decisions:[["Anunciar em três passos","Fotografar, contar por áudio como a peça foi feita e publicar com preço e categoria."],["História junto da peça","Selo e storytelling com processo, materiais e trajetória do artesão."],["Busca por proximidade","Filtro regional e feiras locais para reduzir o problema do frete."],["MVP enxuto","Ficam de fora anúncios pagos, leilões, emissão de nota e chat próprio."]],
  gallery:[],
  result:"Proposta apresentada na trilha, com o escopo do MVP fechado. Ainda falta testar com artesãos: a ideia é começar por cinco dos que responderam à pesquisa e depois levar o catálogo a cooperativas locais."
});
Object.assign(EXTRA,{
"conecta-artesaos":{
  context:"Desafio 3 da Trilha de UX Design: transformar os resultados da pesquisa do Desafio 2 em uma solução digital, aplicando hierarquia visual, tipografia, cores, espaçamento e fluxo de navegação. Grupo: Cristiane Cloe, Giulia Isabele, Iasmin Silva e Samuel Chaves de Sá.",
  study:["Pesquisa do Desafio 2 por Google Forms, com 12 participantes.","Análise de plataformas de artesanato existentes, como referências de galeria, perfil de artesão e mapa.","Divisão do trabalho: pesquisa, proposta, fluxo e interface, cada etapa ligada ao problema identificado."],
  process:[["Pesquisa","12 respostas e os principais obstáculos de quem compra artesanato.",P2+"ca3_pesquisa.webp"],["Problema","Falta de um lugar central para encontrar peças, preços, artesãos e feiras."],["Funcionalidades","Galeria, perfil do artesão, WhatsApp, feiras, busca e avisos de segurança."],["Fluxo","Jornada do usuário e fluxo entre as telas, do primeiro acesso à peça.",P2+"ca3_fluxo.webp"],["Identidade","Símbolo CA em palha trançada e paleta de palha com urucum.",P2+"ca3_marca.webp"],["Interfaces","Home, Explorar, Detalhe, Perfil e Feiras no Figma.",P2+"ca3_telas.webp"],["Acessibilidade","Variações de letra, modo escuro e alto contraste testadas.",P2+"ca3_acess.webp"]],
  shots:[
   {t:'Telas principais',url:'figma.com · Conecta Artesãos',src:P2+'ca3_telas.webp',pins:[[12,47,'Busca na primeira tela','Peças e artesãos podem ser buscados antes de qualquer outra ação.'],[11,77,'Três atalhos','Artesãos, Peças e Feiras: um para cada dor da pesquisa.'],[30,31,'Filtros por categoria','Decoração, vestuário e acessórios em chips de um toque.'],[50,51,'Preço à vista','Responde aos 33,3% que não conseguiam consultar valores antes.'],[50,73,'Falar com artesão','O contato vai direto para o WhatsApp, sem intermediário.'],[69,56,'Técnicas e história','O perfil apresenta quem faz e como faz cada peça.'],[69,85,'Onde encontrar','O endereço do ateliê aproxima o cliente da compra presencial.'],[88,34,'Data em destaque','Feiras organizadas por dia, local e horário.']]},
   {t:'Identidade visual',url:'figma.com · Conecta Artesãos',src:P2+'ca3_marca.webp',pins:[[21,27,'Símbolo em palha','O CA é desenhado em palha trançada, material de cestas e redes da região.'],[64,14,'Palha clara com urucum','Tons de palha, barro, urucum, amarelo e verde.'],[73,68,'Três famílias de letras','Josefin Sans nos títulos, Literata nos textos e Caveat como toque manuscrito.'],[21,78,'Ícone do aplicativo','A mesma marca reduzida para a tela inicial do celular.']]},
   {t:'Acessibilidade testada',url:'figma.com · Conecta Artesãos',src:P2+'ca3_acess.webp',pins:[[25,24,'Letra menor','As telas continuam legíveis e organizadas com texto reduzido.'],[25,74,'Letra maior','Os blocos se reorganizam para caber o texto ampliado.'],[76,30,'Modo escuro','Mesmas cores da marca sobre fundo escuro.'],[76,78,'Alto contraste','Bordas e textos reforçados para baixa visão.']]}],
  metrics:[["12","respostas na pesquisa"],["83,3%","relataram dificuldade"],["5","telas principais"],["3","modos de acessibilidade"]]},
"conecta-artesao":{
  context:"Desafio 2 da Trilha de UX Design: investigar um problema real, ouvir as pessoas envolvidas e propor uma solução com escopo definido. Dupla: Nailson Rodrigues Cutrim e Samuel Chaves de Sá.",
  study:["Questionário online com 25 artesãos independentes e pequenos produtores.","Três entrevistas de profundidade.","Construção de persona a partir das respostas."],
  process:[["Pesquisa","25 respostas e 3 entrevistas com artesãos.",P2+"ca2_pesquisa.webp"],["Persona","D. Márcia, ceramista de 52 anos.",P2+"ca2_persona.webp"],["Problema","Pouca visibilidade e vendas inconstantes.",P2+"ca2_problema.webp"],["Escopo","O que entra e o que fica fora do MVP.",P2+"ca2_escopo.webp"],["Solução","Anunciar uma peça em três passos.",P2+"ca2_solucao.webp"],["Requisitos","Cada funcionalidade ligada a uma dor.",P2+"ca2_requisitos.webp"]],
  shots:[
   {t:'Pesquisa com artesãos',url:'Apresentação · Desafio 2',src:P2+'ca2_pesquisa.webp',pins:[[15,30,'25 respostas','Questionário com artesãos independentes e pequenos produtores.'],[46,30,'82% no Instagram','Quase toda a divulgação depende de uma única rede social.'],[76,30,'74% contra o industrial','A peça feita à mão disputa espaço com produtos baratos.'],[75,62,'Método','Questionário online e três entrevistas de profundidade.']]},
   {t:'Persona',url:'Apresentação · Desafio 2',src:P2+'ca2_persona.webp',pins:[[19,48,'D. Márcia, 52 anos','Oito horas por dia no ateliê, pouco tempo para o digital.'],[62,43,'A dor','“Gasto horas tentando fazer postagens e vídeos em vez de criar minhas peças.”'],[62,74,'O que ela busca','Compradores que valorizem a história e o tempo de cada peça.']]},
   {t:'Proposta de solução',url:'Apresentação · Desafio 2',src:P2+'ca2_solucao.webp',pins:[[22,46,'Fotografe','O artesão começa mostrando a peça.'],[52,46,'Conte por áudio','Gravar como a peça foi feita é mais rápido que escrever.'],[82,46,'Publique','Preço e categoria fecham o anúncio.'],[45,80,'Para quem compra','Galeria por proximidade, categoria e história.']]}],
  metrics:[["25","respostas"],["3","entrevistas"],["82%","dependem do Instagram"],["74%","competem com o industrial"]]}
});
CASES.forEach(c=>Object.assign(c,EXTRA[c.id]||{}));
CASES.forEach((c,i)=>c.n=String(i+1).padStart(2,'0'));
// um ícone diferente para cada usuário (Fluent 3D)
const USER_ICONS={"conecta-artesaos":["luggage","basket"],"conecta-artesao":["woman_artist","shopping_bags"],greenhealth:["alarm_clock","seedling"],aomeuredor:["admission_tickets","identification_card"],chaveiros:["convenience_store","thinking_face"],filamento:["gear","glasses"],creality:["laptop"],apriltag:["robot"]};
CASES.forEach(c=>c.userIcons=USER_ICONS[c.id]);
// "research" passa a ser a lista de descobertas
CASES.find(c=>c.id==='greenhealth').research.shift();
// links sem seta de texto
CASES.forEach(c=>c.meta=c.meta.map(([k,v])=>[k,v.replace(/ ↗/g,'')]));
// O fundo desfocado das fotos inteiras usa a própria imagem com endereço absoluto
// (url() relativo dentro de variável CSS seria resolvido a partir da pasta css/).
function fixFit(root=document){root.querySelectorAll('.fit').forEach(e=>{const i=e.querySelector('img');if(i)e.style.setProperty('--src',`url("${i.src}")`)})}
