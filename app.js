/* Treino Thales e Bruna - app instalável (PWA). Versão 1.1.
   Gera e administra os treinos; os dados ficam na planilha do Google, via Apps Script. */
'use strict';
{
/* ================= Banco de exercícios =================
   [id, nome, grupo, ênfase, tipo (C composto | I isolado), dica de execução] */
const LIB_RAW = [
 ['sup_reto_barra','Supino reto com barra','peito','meio','C','Escápulas presas no banco; a barra desce na linha do mamilo.'],
 ['sup_reto_halter','Supino reto com halteres','peito','meio','C','Desça até alongar o peito, sem bater os halteres em cima.'],
 ['sup_maquina','Supino na máquina','peito','meio','C','Cotovelos a cerca de 45° do tronco.'],
 ['flexao','Flexão de braço','peito','meio','C','Corpo reto da cabeça ao calcanhar.'],
 ['crucifixo_halter','Crucifixo reto com halteres','peito','meio','I','Cotovelos levemente dobrados; abra até alongar.'],
 ['cross_media','Crucifixo no cabo (polia média)','peito','meio','I','Junte as mãos à frente do peito e segure 1 segundo.'],
 ['peck_deck','Voador (peck deck)','peito','meio','I','Volta controlada, sem soltar o peso.'],
 ['sup_incl_halter','Supino inclinado com halteres','peito','superior','C','Banco a 30°; desça até a linha da clavícula.'],
 ['sup_incl_barra','Supino inclinado com barra','peito','superior','C','Banco a 30°; a barra toca a parte alta do peito.'],
 ['sup_incl_maquina','Supino inclinado na máquina','peito','superior','C','Empurre para cima e à frente.'],
 ['cross_baixa','Crossover de baixo para cima','peito','superior','I','Das polias baixas até a altura do queixo.'],
 ['cross_alta','Crossover de cima para baixo','peito','inferior','I','Das polias altas até a frente do quadril.'],
 ['sup_declinado','Supino declinado','peito','inferior','C','Barra na parte baixa do peito.'],
 ['mergulho','Mergulho nas paralelas (tronco à frente)','peito','inferior','C','Tronco inclinado à frente para focar o peito.'],

 ['puxada_aberta','Puxada frontal aberta','costas','largura','C','Puxe com os cotovelos até a parte alta do peito.'],
 ['barra_fixa','Barra fixa (ou graviton)','costas','largura','C','Peito em direção à barra; desça até estender.'],
 ['puxada_neutra','Puxada com triângulo','costas','largura','C','Cotovelos rentes ao corpo, peito aberto.'],
 ['puxada_supinada','Puxada supinada','costas','largura','C','Palmas para você; desça a barra até o queixo.'],
 ['pulldown','Pulldown com braços estendidos','costas','largura','I','Braços quase retos; leve a barra até as coxas.'],
 ['remada_curvada','Remada curvada com barra','costas','espessura','C','Tronco a 45°, coluna neutra, barra no umbigo.'],
 ['remada_baixa','Remada baixa sentada com triângulo','costas','espessura','C','Puxe ao abdômen e junte as escápulas.'],
 ['remada_cavalinho','Remada cavalinho','costas','espessura','C','Tronco firme; cotovelos vão para trás.'],
 ['remada_maquina','Remada na máquina articulada','costas','espessura','C','Segure 1 segundo com as escápulas juntas.'],
 ['serrote','Remada unilateral com halter (serrote)','costas','espessura','C','Leve o halter ao quadril, sem girar o tronco.'],
 ['hiperextensao','Hiperextensão lombar','costas','lombar','I','Suba até alinhar o tronco, sem jogar para trás.'],
 ['ext_lombar_maq','Extensão lombar na máquina','costas','lombar','I','Movimento lento, sem tranco.'],
 ['encolhimento','Encolhimento com halteres','costas','trapézio','I','Suba os ombros em direção às orelhas, sem girar.'],
 ['encolhimento_barra','Encolhimento com barra','costas','trapézio','I','Segure 1 segundo em cima.'],

 ['desenv_halter','Desenvolvimento com halteres','ombro','anterior','C','Sentado; empurre até quase estender os braços.'],
 ['desenv_maquina','Desenvolvimento na máquina','ombro','anterior','C','Costas apoiadas; não trave os cotovelos.'],
 ['desenv_barra','Desenvolvimento militar com barra','ombro','anterior','C','Em pé, abdômen firme, barra passa rente ao rosto.'],
 ['elev_frontal','Elevação frontal com halteres','ombro','anterior','I','Suba até a altura dos ombros.'],
 ['elev_frontal_anilha','Elevação frontal com anilha','ombro','anterior','I','Braços quase retos; sem balançar o tronco.'],
 ['elev_lateral','Elevação lateral com halteres','ombro','lateral','I','Os cotovelos guiam o movimento até a linha dos ombros.'],
 ['elev_lateral_cabo','Elevação lateral no cabo','ombro','lateral','I','Tensão constante; suba pela lateral do corpo.'],
 ['elev_lateral_maq','Elevação lateral na máquina','ombro','lateral','I','Ombros baixos, longe das orelhas.'],
 ['remada_alta','Remada alta com pegada aberta','ombro','lateral','C','Cotovelos sobem até a linha dos ombros, não acima.'],
 ['cruc_inv_halter','Crucifixo invertido com halteres','ombro','posterior','I','Tronco inclinado; abra os braços sem encolher os ombros.'],
 ['voador_inv','Voador invertido','ombro','posterior','I','Abra até a linha do corpo e controle a volta.'],
 ['face_pull','Face pull na polia','ombro','posterior','I','Puxe a corda até o rosto, abrindo as mãos.'],

 ['rosca_barra','Rosca direta com barra','biceps','geral','I','Cotovelos parados ao lado do corpo.'],
 ['rosca_w','Rosca direta com barra W','biceps','geral','I','Mais confortável para os punhos.'],
 ['rosca_alternada','Rosca alternada com halteres','biceps','geral','I','Gire a palma para cima ao subir.'],
 ['rosca_cabo','Rosca na polia baixa','biceps','geral','I','Tensão contínua; não encoste o peso embaixo.'],
 ['rosca_inclinada','Rosca inclinada com halteres','biceps','cabeça longa','I','Banco a 45°, braços para trás do tronco.'],
 ['rosca_bayesian','Rosca no cabo com braço atrás do corpo','biceps','cabeça longa','I','De costas para a polia, braço levemente atrás.'],
 ['rosca_scott','Rosca Scott','biceps','cabeça curta','I','Braço apoiado; desça até quase estender.'],
 ['rosca_concentrada','Rosca concentrada','biceps','cabeça curta','I','Cotovelo na coxa; suba e contraia 1 segundo.'],
 ['rosca_martelo','Rosca martelo','biceps','braquial','I','Pegada neutra, como quem segura um martelo.'],
 ['rosca_martelo_corda','Rosca martelo na corda','biceps','braquial','I','Pegada neutra na polia baixa.'],
 ['rosca_inversa','Rosca inversa com barra','biceps','braquial','I','Palmas para baixo; trabalha também o antebraço.'],

 ['tri_barra','Tríceps na polia com barra','triceps','lateral','I','Cotovelos fixos; estenda até o fim.'],
 ['tri_corda','Tríceps na polia com corda','triceps','lateral','I','Abra a corda no final do movimento.'],
 ['coice','Tríceps coice com halter','triceps','lateral','I','Braço paralelo ao tronco; só o antebraço se move.'],
 ['tri_frances','Tríceps francês com halter','triceps','cabeça longa','I','Halter atrás da cabeça, cotovelos apontando para cima.'],
 ['tri_testa','Tríceps testa com barra W','triceps','cabeça longa','I','Desça a barra até a testa, cotovelos parados.'],
 ['tri_acima_cabo','Tríceps acima da cabeça na polia','triceps','cabeça longa','I','De costas para a polia, braços ao lado da cabeça.'],
 ['sup_fechado','Supino fechado','triceps','geral','C','Mãos na largura dos ombros, cotovelos rentes.'],
 ['mergulho_banco','Mergulho no banco','triceps','geral','C','Desça até 90° nos cotovelos.'],
 ['paralela_tri','Mergulho nas paralelas (tronco reto)','triceps','geral','C','Tronco vertical para focar o tríceps.'],
 ['tri_unilateral','Tríceps unilateral na polia (palma para cima)','triceps','medial','I','Um braço por vez, cotovelo fixo.'],

 ['agach_livre','Agachamento livre','quadriceps','quadríceps','C','Coluna neutra; desça até as coxas paralelas ou mais.'],
 ['agach_smith','Agachamento no Smith','quadriceps','quadríceps','C','Pés levemente à frente da barra.'],
 ['hack','Hack machine','quadriceps','quadríceps','C','Pés mais baixos na plataforma focam o quadríceps.'],
 ['leg45','Leg press 45° (pés baixos)','quadriceps','quadríceps','C','Pés na metade de baixo; o quadril não sai do banco.'],
 ['goblet','Agachamento goblet','quadriceps','quadríceps','C','Halter junto ao peito, tronco ereto.'],
 ['bulgaro_q','Agachamento búlgaro (tronco ereto)','quadriceps','quadríceps','C','Passo curto e tronco reto focam o quadríceps.'],
 ['afundo','Afundo com halteres','quadriceps','quadríceps','C','Joelho de trás desce perto do chão.'],
 ['extensora','Cadeira extensora','quadriceps','reto femoral','I','Segure 1 segundo em cima e desça devagar.'],
 ['extensora_uni','Cadeira extensora unilateral','quadriceps','reto femoral','I','Uma perna por vez, amplitude total.'],
 ['sissy','Agachamento sissy','quadriceps','reto femoral','I','Joelhos à frente, tronco inclinado para trás, apoio na mão.'],

 ['adutora','Cadeira adutora','adutores','adutores','I','Feche as pernas devagar, sem bater o peso.'],
 ['aducao_cabo','Adução no cabo','adutores','adutores','I','Perna cruza à frente do corpo, sem girar o quadril.'],
 ['sumo','Agachamento sumô com halter','adutores','adutores','C','Pés afastados, pontas para fora; desça reto.'],

 ['hip_thrust','Elevação pélvica com barra','gluteo','máximo','C','Queixo para baixo; suba até alinhar o quadril e contraia.'],
 ['hip_maquina','Elevação pélvica na máquina','gluteo','máximo','C','Segure 1 segundo em cima.'],
 ['bulgaro_g','Agachamento búlgaro (tronco inclinado)','gluteo','máximo','C','Passo longo e tronco à frente focam o glúteo.'],
 ['step_up','Subida no banco (step-up)','gluteo','máximo','C','Empurre com o calcanhar da perna de cima.'],
 ['leg_alto','Leg press com pés altos','gluteo','máximo','C','Pés no alto da plataforma, desça fundo.'],
 ['gluteo_polia','Glúteo na polia (coice)','gluteo','máximo','I','Estenda o quadril para trás sem arquear a lombar.'],
 ['gluteo_maq','Glúteo na máquina (4 apoios)','gluteo','máximo','I','Movimento curto e controlado no topo.'],
 ['abdutora','Cadeira abdutora','gluteo','médio','I','Tronco levemente à frente pega mais glúteo.'],
 ['abducao_cabo','Abdução no cabo','gluteo','médio','I','Perna sobe pela lateral, sem inclinar o tronco.'],
 ['mini_band','Caminhada lateral com mini band','gluteo','médio','I','Joelhos para fora, passos curtos.'],

 ['stiff','Stiff com barra','posterior','alongamento','C','Quadril para trás, joelhos quase retos, coluna neutra.'],
 ['stiff_halter','Stiff com halteres','posterior','alongamento','C','Halteres rentes às pernas.'],
 ['terra_romeno','Levantamento terra romeno','posterior','alongamento','C','Joelhos um pouco mais dobrados que no stiff.'],
 ['bom_dia','Bom-dia com barra','posterior','alongamento','C','Carga leve; incline o tronco com a coluna neutra.'],
 ['mesa_flexora','Mesa flexora','posterior','flexão do joelho','I','Quadril colado no banco; desça devagar.'],
 ['cadeira_flexora','Cadeira flexora','posterior','flexão do joelho','I','Sentado, alonga mais o posterior.'],
 ['flexora_pe','Flexora em pé unilateral','posterior','flexão do joelho','I','Uma perna por vez, sem mexer o quadril.'],

 ['pant_pe','Panturrilha em pé na máquina','panturrilha','gastrocnêmio','I','Alongue bem embaixo e suba até a ponta dos pés.'],
 ['pant_leg','Panturrilha no leg press','panturrilha','gastrocnêmio','I','Joelhos estendidos, sem travar.'],
 ['pant_smith','Panturrilha em pé no Smith','panturrilha','gastrocnêmio','I','Ponta dos pés num degrau ou anilha.'],
 ['pant_uni','Panturrilha unilateral no degrau','panturrilha','gastrocnêmio','I','Segure um halter e apoie a mão.'],
 ['pant_sentado','Panturrilha sentado','panturrilha','sóleo','I','Joelhos dobrados focam o sóleo.'],
 ['pant_sentado_halter','Panturrilha sentado com halter','panturrilha','sóleo','I','Halter sobre os joelhos, amplitude total.'],

 ['prancha','Prancha frontal','abdomen','core','I','Quadril alinhado; abdômen e glúteo contraídos.'],
 ['pallof','Pallof press no cabo','abdomen','core','I','Não deixe o cabo girar o tronco.'],
 ['roda','Roda abdominal','abdomen','core','I','Vá só até onde a lombar não arqueia.'],
 ['crunch','Abdominal supra','abdomen','superior','I','Tire só os ombros do chão, sem puxar o pescoço.'],
 ['crunch_polia','Abdominal na polia ajoelhado','abdomen','superior','I','Enrole o tronco; o quadril fica parado.'],
 ['remador','Abdominal remador','abdomen','superior','I','Joelhos e tronco se encontram no meio.'],
 ['infra','Abdominal infra deitado','abdomen','inferior','I','Lombar colada no chão.'],
 ['elev_pernas_barra','Elevação de pernas na barra','abdomen','inferior','I','Sem balanço; suba o quadril no final.'],
 ['elev_joelhos','Elevação de joelhos na paralela','abdomen','inferior','I','Costas apoiadas; joelhos ao peito.'],
 ['prancha_lateral','Prancha lateral','abdomen','oblíquos','I','Corpo em linha reta, quadril alto.'],
 ['bicicleta','Abdominal bicicleta','abdomen','oblíquos','I','Cotovelo em direção ao joelho oposto, devagar.'],
 ['lenhador','Rotação no cabo (lenhador)','abdomen','oblíquos','I','Gire o tronco com os braços firmes.'],
 /* ---- repertório ampliado ---- */
 ['sup_reto_smith','Supino reto no Smith','peito','meio','C','Barra guiada; desça até tocar o meio do peito.'],
 ['sup_neutro','Supino com halteres pegada neutra','peito','meio','C','Palmas viradas uma para a outra; mais conforto para o ombro.'],
 ['cross_unilateral','Crossover unilateral','peito','meio','I','Um braço por vez, cruzando um pouco à frente do corpo.'],
 ['svend','Svend press com anilha','peito','meio','I','Aperte a anilha entre as mãos e empurre à frente.'],
 ['sup_incl_smith','Supino inclinado no Smith','peito','superior','C','Banco a 30°; barra na parte alta do peito.'],
 ['cruc_incl_halter','Crucifixo inclinado com halteres','peito','superior','I','Banco a 30°; abra até alongar a parte alta do peito.'],
 ['cross_incl_banco','Crucifixo no cabo com banco inclinado','peito','superior','I','Banco inclinado entre as polias baixas.'],
 ['flexao_pes_elev','Flexão com pés elevados','peito','superior','C','Pés num banco aumentam o foco na parte alta do peito.'],
 ['cruc_declinado','Crucifixo declinado com halteres','peito','inferior','I','Banco levemente declinado, abra até alongar.'],
 ['flexao_maos_elev','Flexão com mãos elevadas','peito','inferior','C','Mãos num banco; boa para começar ou terminar a série.'],

 ['puxada_unilateral','Puxada unilateral no cabo','costas','largura','C','Puxe o cotovelo em direção ao quadril.'],
 ['barra_supinada','Barra fixa supinada','costas','largura','C','Palmas para você; suba até o queixo passar a barra.'],
 ['puxada_maquina','Puxada na máquina articulada','costas','largura','C','Peito aberto; cotovelos descem rente ao corpo.'],
 ['pullover_halter','Pullover com halter','costas','largura','I','Deitado no banco, leve o halter atrás da cabeça com os braços quase retos.'],
 ['pulldown_corda','Pulldown com corda','costas','largura','I','Abra a corda ao chegar perto das coxas.'],
 ['remada_pendlay','Remada Pendlay','costas','espessura','C','Tronco paralelo ao chão; a barra volta ao chão a cada repetição.'],
 ['remada_apoiada','Remada com peito apoiado no banco','costas','espessura','C','Peito apoiado no banco inclinado tira a carga da lombar.'],
 ['remada_aberta_cabo','Remada sentada com pegada aberta','costas','espessura','C','Cotovelos abertos, puxe à altura do peito.'],
 ['remada_invertida','Remada invertida com o corpo suspenso','costas','espessura','C','Corpo reto, puxe o peito até a barra.'],
 ['remada_uni_maq','Remada unilateral na máquina','costas','espessura','C','Um braço por vez, sem girar o tronco.'],
 ['superman','Extensão lombar no solo','costas','lombar','I','De bruços, suba braços e pernas devagar.'],
 ['encolhimento_smith','Encolhimento no Smith','costas','trapézio','I','Segure 1 segundo em cima, sem girar os ombros.'],

 ['arnold','Desenvolvimento Arnold','ombro','anterior','C','Gire as palmas de você para a frente ao subir.'],
 ['desenv_smith','Desenvolvimento no Smith','ombro','anterior','C','Sentado, barra passa à frente do rosto.'],
 ['landmine','Desenvolvimento landmine','ombro','anterior','C','Barra apoiada no canto; empurre para cima e à frente.'],
 ['elev_frontal_cabo','Elevação frontal no cabo','ombro','anterior','I','De costas para a polia baixa, suba até a altura dos ombros.'],
 ['elev_lateral_sentado','Elevação lateral sentado','ombro','lateral','I','Sentado evita o balanço do tronco.'],
 ['elev_lateral_incl','Elevação lateral deitado de lado no banco','ombro','lateral','I','Banco inclinado; um braço por vez, alongando bem embaixo.'],
 ['y_raise','Elevação em Y no banco inclinado','ombro','lateral','I','Peito apoiado, braços sobem em forma de Y.'],
 ['remada_alta_cabo','Remada alta no cabo','ombro','lateral','C','Cotovelos até a linha dos ombros.'],
 ['cruc_inv_cabo','Crucifixo invertido no cabo','ombro','posterior','I','Cabos cruzados; abra os braços na altura dos ombros.'],
 ['cruc_inv_banco','Crucifixo invertido deitado no banco inclinado','ombro','posterior','I','Peito apoiado, abra os braços sem encolher os ombros.'],

 ['rosca_21','Rosca 21','biceps','geral','I','7 repetições na metade de baixo, 7 na de cima e 7 completas.'],
 ['rosca_maquina','Rosca na máquina','biceps','geral','I','Cotovelos alinhados com o eixo da máquina.'],
 ['rosca_arrastada','Rosca arrastada','biceps','cabeça longa','I','A barra sobe rente ao corpo, com os cotovelos indo para trás.'],
 ['rosca_spider','Rosca spider','biceps','cabeça curta','I','Peito apoiado no banco inclinado, braços pendurados à frente.'],
 ['rosca_scott_uni','Rosca Scott unilateral com halter','biceps','cabeça curta','I','Um braço por vez, desça até quase estender.'],
 ['rosca_cabo_alto','Rosca no cabo alto','biceps','cabeça curta','I','Braços abertos na altura dos ombros, puxe as mãos até a cabeça.'],
 ['rosca_zottman','Rosca Zottman','biceps','braquial','I','Sobe com a palma para cima e desce com a palma para baixo.'],
 ['rosca_martelo_cruz','Rosca martelo cruzada','biceps','braquial','I','Leve o halter em direção ao ombro oposto.'],

 ['tri_barra_v','Tríceps na polia com barra V','triceps','lateral','I','Cotovelos fixos ao lado do corpo.'],
 ['tri_cruzado','Tríceps cruzado na polia','triceps','lateral','I','Um braço por vez, puxando da polia oposta.'],
 ['tri_coice_cabo','Tríceps coice no cabo','triceps','lateral','I','Tronco inclinado, braço parado, estenda para trás.'],
 ['tri_testa_halter','Tríceps testa com halteres','triceps','cabeça longa','I','Halteres descem ao lado da cabeça.'],
 ['tri_frances_barra','Tríceps francês com barra W sentado','triceps','cabeça longa','I','Encosto alto; barra desce atrás da cabeça.'],
 ['tri_maquina','Tríceps na máquina de mergulho','triceps','geral','C','Empurre até estender os cotovelos.'],
 ['flexao_diamante','Flexão diamante','triceps','geral','C','Mãos juntas formando um losango embaixo do peito.'],

 ['agach_frontal','Agachamento frontal com barra','quadriceps','quadríceps','C','Barra na frente dos ombros, cotovelos altos.'],
 ['pendulo','Agachamento no pêndulo','quadriceps','quadríceps','C','Ombreiras firmes; desça fundo com o tronco apoiado.'],
 ['bulgaro_smith','Agachamento búlgaro no Smith','quadriceps','quadríceps','C','Barra nas costas, passo curto.'],
 ['leg_horizontal','Leg press horizontal','quadriceps','quadríceps','C','Pés na metade de baixo da plataforma.'],
 ['leg45_uni','Leg press 45° unilateral','quadriceps','quadríceps','C','Uma perna por vez, joelho alinhado com o pé.'],
 ['afundo_reverso','Afundo reverso com halteres','quadriceps','quadríceps','C','Passo para trás; menos carga no joelho.'],
 ['passada_andando','Passada andando com halteres','quadriceps','quadríceps','C','Passos médios, tronco ereto.'],

 ['aducao_bola','Adução com bola entre os joelhos','adutores','adutores','I','Deitado, aperte a bola e segure alguns segundos.'],
 ['copenhagen','Prancha copenhagen','adutores','adutores','I','Perna de cima apoiada no banco, quadril alto.'],

 ['hip_smith','Elevação pélvica no Smith','gluteo','máximo','C','Barra guiada no quadril; suba até alinhar e contraia.'],
 ['hip_uni','Elevação pélvica unilateral','gluteo','máximo','C','Uma perna por vez, costas apoiadas no banco.'],
 ['kas_bridge','Ponte com barra no quadril (amplitude curta)','gluteo','máximo','C','Ombros no banco; movimento curto no topo.'],
 ['pull_through','Pull through no cabo','gluteo','máximo','C','De costas para a polia, leve o quadril para trás e estenda.'],
 ['ponte_solo','Ponte de glúteo no solo','gluteo','máximo','I','Pés perto do quadril; suba e aperte o glúteo.'],
 ['hiper_gluteo','Hiperextensão 45° com foco em glúteo','gluteo','máximo','I','Costas levemente arredondadas e pés para fora; aperte o glúteo em cima.'],
 ['abdutora_incl','Cadeira abdutora com tronco à frente','gluteo','médio','I','Tronco inclinado pega mais a parte superior do glúteo máximo.'],
 ['abducao_deitado','Abdução de quadril deitado de lado','gluteo','médio','I','Perna de cima sobe um pouco para trás.'],
 ['hidrante','Abdução em 4 apoios (hidrante)','gluteo','médio','I','Joelho sobe para o lado, sem girar o tronco.'],
 ['afundo_cruzado','Afundo cruzado','gluteo','médio','C','Perna cruza por trás em diagonal, como numa reverência.'],
 ['step_lateral','Subida lateral no banco','gluteo','médio','C','Suba de lado, empurrando com a perna de cima.'],

 ['stiff_uni','Stiff unilateral com halter','posterior','alongamento','C','Perna de apoio quase reta; quadril nivelado.'],
 ['stiff_smith','Stiff no Smith','posterior','alongamento','C','Barra guiada rente às pernas.'],
 ['nordico','Flexão nórdica','posterior','flexão do joelho','I','Joelhos presos; desça o mais devagar que conseguir.'],
 ['flexora_bola','Flexão de joelho na bola suíça','posterior','flexão do joelho','I','Quadril alto, traga a bola com os calcanhares.'],

 ['pant_hack','Panturrilha no hack','panturrilha','gastrocnêmio','I','Ombreiras apoiadas; amplitude total.'],
 ['pant_burrinho','Panturrilha burrinho','panturrilha','gastrocnêmio','I','Tronco inclinado, quadril apoiado na almofada.'],
 ['pant_leg_horiz','Panturrilha no leg press horizontal','panturrilha','gastrocnêmio','I','Joelhos estendidos, sem travar.'],
 ['pant_smith_sentado','Panturrilha sentado no Smith','panturrilha','sóleo','I','Barra sobre os joelhos com proteção.'],

 ['dead_bug','Dead bug','abdomen','core','I','Lombar no chão; estenda braço e perna opostos.'],
 ['hollow','Canoinha (hollow hold)','abdomen','core','I','Lombar colada, braços e pernas estendidos.'],
 ['prancha_toque','Prancha com toque no ombro','abdomen','core','I','Quadril parado enquanto as mãos alternam.'],
 ['crunch_maquina','Abdominal na máquina','abdomen','superior','I','Enrole o tronco, sem puxar com os braços.'],
 ['crunch_declinado','Abdominal declinado','abdomen','superior','I','Banco declinado; suba até metade.'],
 ['canivete','Abdominal canivete','abdomen','superior','I','Braços e pernas se encontram no meio.'],
 ['escalador','Escalador','abdomen','inferior','I','Joelhos ao peito alternando, quadril baixo.'],
 ['tesoura','Abdominal tesoura','abdomen','inferior','I','Pernas alternam para cima e para baixo, lombar no chão.'],
 ['rotacao_russa','Rotação russa','abdomen','oblíquos','I','Gire o tronco com os pés apoiados se precisar.'],
 ['flexao_lateral','Flexão lateral com halter','abdomen','oblíquos','I','Incline para o lado e volte devagar.']
];
const LIB = {};
LIB_RAW.forEach(([id,nome,grupo,enfase,tipo,dica])=>{LIB[id]={id,nome,grupo,enfase,tipo,dica}});

const GRUPOS = {
 peito:{n:'Peito',s:'Pe',c:'#c8372d',g:'Três porções: superior (clavicular) trabalha mais com banco inclinado; meio (esternal) no supino reto e no crucifixo; inferior no declinado, nas paralelas e no cabo de cima para baixo.'},
 costas:{n:'Costas',s:'Co',c:'#2f6f9f',g:'Largura (latíssimo) vem das puxadas de cima para baixo; espessura (romboides e trapézio médio) vem das remadas. Lombar e trapézio superior têm exercícios próprios.'},
 ombro:{n:'Ombro',s:'Om',c:'#b7791f',g:'Deltoide anterior (desenvolvimentos e elevação frontal; já trabalha muito no supino), lateral (elevações laterais, dá a largura) e posterior (crucifixo invertido e face pull; também ajuda nas remadas).'},
 biceps:{n:'Bíceps',s:'Bi',c:'#7a4fa0',g:'A cabeça longa responde bem com o braço atrás do corpo (rosca inclinada); a cabeça curta com o braço à frente (Scott, concentrada); braquial e antebraço com pegada neutra ou para baixo (martelo, inversa).'},
 triceps:{n:'Tríceps',s:'Tr',c:'#c2577e',g:'A cabeça longa é a maior e só alonga bem com o braço acima da cabeça (francês, testa); lateral e medial trabalham bem na polia; supino fechado e paralelas permitem mais carga.'},
 quadriceps:{n:'Quadríceps',s:'Qu',c:'#d4682b',g:'Quatro músculos na frente da coxa: vasto lateral (lado de fora), vasto medial (a gota acima do joelho), reto femoral (centro) e vasto intermédio (por baixo do reto). Agachamentos e leg press pegam mais os vastos; a cadeira extensora e o agachamento sissy são os que mais pegam o reto femoral. Pés mais baixos e tronco reto aumentam o foco no quadríceps.'},
 adutores:{n:'Adutores',s:'Ad',c:'#a0623a',g:'Parte interna da coxa. Ajudam no agachamento e são isolados na cadeira adutora e no cabo.'},
 gluteo:{n:'Glúteo',s:'Gl',c:'#c8372d',g:'Três músculos. O glúteo máximo é o maior: a parte inferior trabalha forte em agachamento profundo, búlgaro e leg press com pés altos; a parte superior também ajuda a abrir a perna. Elevação pélvica e coice pegam as duas partes. O glúteo médio, na lateral do quadril, e o glúteo mínimo, logo abaixo dele, trabalham ao abrir a perna (abdutora, cabo, mini band) e dão firmeza ao quadril.'},
 posterior:{n:'Posterior de coxa',s:'Po',c:'#1f8a6a',g:'Bíceps femoral no lado de fora e semitendinoso e semimembranoso no lado de dentro. Trabalham em duas funções: estender o quadril com alongamento (stiff, terra romeno) e dobrar o joelho (flexoras). O ideal é ter as duas na semana.'},
 panturrilha:{n:'Panturrilha',s:'Pa',c:'#2c8fa8',g:'O gastrocnêmio trabalha com a perna estendida (em pé, leg press); o sóleo com o joelho dobrado (sentado). Responde bem a amplitude total e repetições mais altas.'},
 abdomen:{n:'Abdômen',s:'Ab',c:'#5b6b7a',g:'Reto abdominal (supra e infra são o mesmo músculo, com ênfases diferentes), oblíquos (rotação e inclinação) e core profundo (prancha e anti-rotação).'}
};
const PERNAS = ['quadriceps','adutores','gluteo','posterior','panturrilha'];

/* ================= Músculos e figura do corpo =================
   Cada exercício marca as partes de músculo principais (vermelho) e auxiliares (vermelho claro). */
const MUSC = {
 trap_sup:'trapézio superior', trap_medio:'trapézio médio', trap_inf:'trapézio inferior',
 delt_ant:'deltoide anterior', delt_lat:'deltoide lateral', delt_post:'deltoide posterior',
 peito_sup:'peito superior (clavicular)', peito_meio:'peito médio (esternal)', peito_inf:'peito inferior',
 bic_longa:'cabeça longa do bíceps', bic_curta:'cabeça curta do bíceps', braquial:'braquial', antebraco:'antebraço',
 tri_longa:'cabeça longa do tríceps', tri_lateral:'cabeça lateral do tríceps', tri_medial:'cabeça medial do tríceps',
 abd_sup:'reto abdominal superior', abd_inf:'reto abdominal inferior', obliquos:'oblíquos',
 latissimo:'latíssimo do dorso', romboides:'romboides', lombar:'eretores da lombar',
 vasto_lat:'vasto lateral (parte de fora da coxa)', vasto_med:'vasto medial (gota, acima do joelho)', reto_fem:'reto femoral (centro da coxa)',
 adutores:'adutores (parte interna da coxa)',
 gl_max_sup:'glúteo máximo superior', gl_max_inf:'glúteo máximo inferior', gl_medio:'glúteo médio', gl_minimo:'glúteo mínimo',
 post_bic:'bíceps femoral (posterior, lado de fora)', post_semi:'semitendinoso e semimembranoso (posterior, lado de dentro)',
 gastro_lat:'gastrocnêmio lateral', gastro_med:'gastrocnêmio medial', soleo:'sóleo'
};
const VASTOS=['vasto_lat','vasto_med'], QUAD=['vasto_lat','vasto_med','reto_fem'], GL_MAX=['gl_max_sup','gl_max_inf'], POST=['post_bic','post_semi'], GASTRO=['gastro_med','gastro_lat'];
const MAPA = {
 'peito|meio|C':[['peito_meio'],['peito_sup','peito_inf','delt_ant','tri_lateral','tri_medial']],
 'peito|meio|I':[['peito_meio'],['peito_sup','peito_inf','delt_ant']],
 'peito|superior|C':[['peito_sup'],['delt_ant','peito_meio','tri_lateral','tri_medial']],
 'peito|superior|I':[['peito_sup'],['delt_ant','peito_meio']],
 'peito|inferior|C':[['peito_inf'],['peito_meio','tri_lateral','tri_medial','delt_ant']],
 'peito|inferior|I':[['peito_inf'],['peito_meio']],
 'costas|largura|C':[['latissimo'],['bic_longa','bic_curta','braquial','delt_post','trap_inf','romboides']],
 'costas|largura|I':[['latissimo'],['tri_longa','delt_post','trap_inf']],
 'costas|espessura|C':[['romboides','trap_medio','latissimo'],['delt_post','trap_inf','bic_longa','braquial','lombar']],
 'costas|lombar|I':[['lombar'],['gl_max_inf','post_semi','post_bic']],
 'costas|trapézio|I':[['trap_sup'],['trap_medio','antebraco']],
 'ombro|anterior|C':[['delt_ant'],['delt_lat','tri_lateral','tri_medial','trap_sup']],
 'ombro|anterior|I':[['delt_ant'],['delt_lat','peito_sup']],
 'ombro|lateral|I':[['delt_lat'],['trap_sup','delt_ant','delt_post']],
 'ombro|lateral|C':[['delt_lat','trap_sup'],['delt_ant','bic_longa','braquial']],
 'ombro|posterior|I':[['delt_post'],['trap_medio','romboides','delt_lat']],
 'biceps|geral|I':[['bic_longa','bic_curta'],['braquial','antebraco']],
 'biceps|cabeça longa|I':[['bic_longa'],['bic_curta','braquial']],
 'biceps|cabeça curta|I':[['bic_curta'],['bic_longa','braquial']],
 'biceps|braquial|I':[['braquial','antebraco'],['bic_longa']],
 'triceps|lateral|I':[['tri_lateral'],['tri_medial','tri_longa']],
 'triceps|cabeça longa|I':[['tri_longa'],['tri_lateral','tri_medial']],
 'triceps|medial|I':[['tri_medial'],['tri_lateral']],
 'triceps|geral|C':[['tri_lateral','tri_medial','tri_longa'],['peito_meio','delt_ant']],
 'quadriceps|quadríceps|C':[QUAD,['gl_max_inf','adutores','post_semi']],
 'quadriceps|reto femoral|I':[QUAD,[]],
 'adutores|adutores|I':[['adutores'],[]],
 'adutores|adutores|C':[['adutores','gl_max_inf'],['vasto_med','reto_fem','post_semi']],
 'gluteo|máximo|C':[GL_MAX,['post_bic','post_semi','gl_medio','vasto_lat','vasto_med']],
 'gluteo|máximo|I':[GL_MAX,['post_bic','gl_medio']],
 'gluteo|médio|I':[['gl_medio','gl_minimo'],['gl_max_sup']],
 'gluteo|médio|C':[['gl_medio','gl_max_inf'],['gl_minimo','gl_max_sup','vasto_lat','vasto_med','adutores']],
 'posterior|alongamento|C':[[...POST,'gl_max_inf'],['gl_max_sup','lombar','adutores']],
 'posterior|flexão do joelho|I':[POST,GASTRO],
 'panturrilha|gastrocnêmio|I':[GASTRO,['soleo']],
 'panturrilha|sóleo|I':[['soleo'],GASTRO],
 'abdomen|core|I':[['abd_sup','abd_inf'],['obliquos','lombar']],
 'abdomen|superior|I':[['abd_sup'],['abd_inf','obliquos']],
 'abdomen|inferior|I':[['abd_inf'],['abd_sup','obliquos']],
 'abdomen|oblíquos|I':[['obliquos'],['abd_sup','abd_inf']]
};
const MAPA_EX = { /* exercícios que fogem do padrão do grupo e da ênfase */
 agach_livre:[[...VASTOS,'gl_max_inf'],['reto_fem','adutores','gl_max_sup','lombar','abd_sup']],
 agach_smith:[QUAD,['gl_max_inf','adutores']],
 goblet:[QUAD,['gl_max_inf','adutores','abd_sup']],
 bulgaro_q:[QUAD,['gl_max_inf','gl_medio','adutores']],
 afundo:[[...VASTOS,'gl_max_inf'],['reto_fem','gl_medio','adutores']],
 sissy:[['reto_fem'],VASTOS],
 hip_thrust:[GL_MAX,['post_bic','post_semi','gl_medio']],
 hip_maquina:[GL_MAX,['post_bic','post_semi','gl_medio']],
 bulgaro_g:[['gl_max_inf','gl_max_sup'],['gl_medio','vasto_lat','vasto_med','post_semi']],
 step_up:[['gl_max_inf','gl_max_sup'],['vasto_lat','vasto_med','gl_medio']],
 leg_alto:[['gl_max_inf'],['post_semi','post_bic','vasto_lat','vasto_med','adutores']],
 abdutora:[['gl_medio','gl_minimo','gl_max_sup'],[]],
 puxada_supinada:[['latissimo','bic_curta'],['bic_longa','braquial','delt_post','trap_inf']],
 barra_fixa:[['latissimo'],['bic_longa','bic_curta','braquial','trap_inf','romboides','abd_sup']],
 remada_curvada:[['romboides','trap_medio','latissimo'],['delt_post','bic_longa','braquial','lombar','post_bic','post_semi']],
 face_pull:[['delt_post'],['trap_medio','romboides','delt_lat']],
 mergulho:[['peito_inf','tri_lateral','tri_medial'],['peito_meio','delt_ant','tri_longa']],
 rosca_inversa:[['antebraco','braquial'],['bic_curta']],
 roda:[['abd_sup','abd_inf'],['latissimo','obliquos']],
 pallof:[['obliquos'],['abd_sup','abd_inf']],
 prancha_lateral:[['obliquos'],['abd_sup','abd_inf','gl_medio']],
 elev_pernas_barra:[['abd_inf'],['abd_sup','obliquos','antebraco']],
 extensora_uni:[QUAD,[]],
 hiperextensao:[['lombar','gl_max_inf'],['post_semi','post_bic']],
 agach_frontal:[QUAD,['gl_max_inf','abd_sup','trap_sup']],
 afundo_reverso:[['gl_max_inf','vasto_lat','vasto_med'],['reto_fem','post_semi','gl_medio']],
 passada_andando:[[...VASTOS,'gl_max_inf'],['reto_fem','gl_medio','adutores']],
 flexao_diamante:[['tri_lateral','tri_medial'],['peito_meio','delt_ant','tri_longa']],
 pullover_halter:[['latissimo'],['peito_meio','tri_longa']],
 arnold:[['delt_ant','delt_lat'],['tri_lateral','tri_medial','trap_sup']],
 landmine:[['delt_ant','peito_sup'],['tri_lateral','tri_medial','abd_sup']],
 y_raise:[['delt_lat','trap_inf'],['delt_post','trap_medio']],
 remada_apoiada:[['romboides','trap_medio','latissimo'],['delt_post','bic_longa','braquial']],
 remada_invertida:[['romboides','trap_medio','latissimo'],['delt_post','bic_longa','bic_curta','abd_sup']],
 svend:[['peito_meio'],['peito_sup','delt_ant']],
 hip_smith:[GL_MAX,['post_bic','post_semi','gl_medio']],
 hip_uni:[GL_MAX,['post_bic','post_semi','gl_medio','gl_minimo']],
 kas_bridge:[GL_MAX,['gl_medio']],
 pull_through:[['gl_max_inf','gl_max_sup'],['post_semi','post_bic']],
 ponte_solo:[GL_MAX,['post_semi','post_bic']],
 hiper_gluteo:[GL_MAX,['post_semi','post_bic','lombar']],
 abdutora_incl:[['gl_max_sup','gl_medio','gl_minimo'],[]],
 afundo_cruzado:[['gl_medio','gl_max_inf'],['vasto_lat','vasto_med','adutores','gl_minimo']],
 copenhagen:[['adutores'],['obliquos']],
 escalador:[['abd_inf'],['abd_sup','obliquos','delt_ant']],
 rosca_arrastada:[['bic_longa'],['bic_curta','braquial','delt_post']]
};
function musculos(id){const e=LIB[id];return MAPA_EX[id]||MAPA[e.grupo+'|'+e.enfase+'|'+e.tipo]||[[],[]]}

/* Formas no desenho de 100 x 215: [parte, lado (f frente | c costas), tipo, ...]
   e = elipse cx cy rx ry rotação; r = retângulo x y l a raio; p = caminho */
const FORMAS = [
 ['trap_sup','f','e',40,31,6,2.4,-12],['trap_sup','f','e',60,31,6,2.4,12],
 ['delt_ant','f','e',32.5,37,5.5,6,0],['delt_ant','f','e',67.5,37,5.5,6,0],
 ['delt_lat','f','e',26.5,39,3.6,6.5,10],['delt_lat','f','e',73.5,39,3.6,6.5,-10],
 ['peito_sup','f','e',43,39.5,7.5,3.2,0],['peito_sup','f','e',57,39.5,7.5,3.2,0],
 ['peito_meio','f','e',43,45.5,8,4.2,0],['peito_meio','f','e',57,45.5,8,4.2,0],
 ['peito_inf','f','e',43.5,51.5,7,2.8,0],['peito_inf','f','e',56.5,51.5,7,2.8,0],
 ['bic_longa','f','e',23.9,50,2.3,8.6,10],['bic_longa','f','e',76.1,50,2.3,8.6,-10],
 ['bic_curta','f','e',26.9,51,2.3,8.2,10],['bic_curta','f','e',73.1,51,2.3,8.2,-10],
 ['braquial','f','e',22.6,60.5,2,3.3,10],['braquial','f','e',77.4,60.5,2,3.3,-10],
 ['antebraco','f','e',20.5,77,3.8,11,8],['antebraco','f','e',79.5,77,3.8,11,-8],
 ['abd_sup','f','r',44.5,57,11,17,4],['abd_inf','f','r',44.5,76,11,18,4],
 ['obliquos','f','e',37.5,77,3.6,11,-4],['obliquos','f','e',62.5,77,3.6,11,4],
 ['vasto_lat','f','e',36.2,131,3.3,18,4],['vasto_lat','f','e',63.8,131,3.3,18,-4],
 ['reto_fem','f','e',41.3,126,3.2,17,4],['reto_fem','f','e',58.7,126,3.2,17,-4],
 ['adutores','f','e',47.4,120,2.5,11,-6],['adutores','f','e',52.6,120,2.5,11,6],
 ['vasto_med','f','e',45.2,146,3.2,6,-8],['vasto_med','f','e',54.8,146,3.2,6,8],
 ['gastro_med','f','e',45,172,2.6,10,0],['gastro_med','f','e',55,172,2.6,10,0],
 ['soleo','f','e',38.8,182,2.4,8,0],['soleo','f','e',61.2,182,2.4,8,0],

 ['latissimo','c','p','M35 45 Q32 66 43 83 L48 71 L46 48 Z'],['latissimo','c','p','M65 45 Q68 66 57 83 L52 71 L54 48 Z'],
 ['trap_sup','c','p','M50 26 L64 33 L58 36.5 L50 33.5 L42 36.5 L36 33 Z'],
 ['trap_medio','c','p','M42 36.5 L50 33.5 L58 36.5 L55.5 45 L50 47 L44.5 45 Z'],
 ['trap_inf','c','p','M44.5 45 L50 47 L55.5 45 L50 63 Z'],
 ['romboides','c','e',41.6,46,2.6,5.5,-20],['romboides','c','e',58.4,46,2.6,5.5,20],
 ['delt_post','c','e',32.5,38,5.5,6,0],['delt_post','c','e',67.5,38,5.5,6,0],
 ['delt_lat','c','e',26.5,39,3.6,6.5,10],['delt_lat','c','e',73.5,39,3.6,6.5,-10],
 ['tri_lateral','c','e',23.2,48,2.3,8,10],['tri_lateral','c','e',76.8,48,2.3,8,-10],
 ['tri_longa','c','e',27,50,2.5,9.5,10],['tri_longa','c','e',73,50,2.5,9.5,-10],
 ['tri_medial','c','e',24.4,59.5,2.5,3.2,10],['tri_medial','c','e',75.6,59.5,2.5,3.2,-10],
 ['antebraco','c','e',20.5,77,3.8,11,8],['antebraco','c','e',79.5,77,3.8,11,-8],
 ['lombar','c','r',44,82,5,20,2],['lombar','c','r',51,82,5,20,2],
 ['gl_medio','c','e',36.5,103,5,4,-20],['gl_medio','c','e',63.5,103,5,4,20],
 ['gl_minimo','c','e',38.6,107.6,3,2.3,-20],['gl_minimo','c','e',61.4,107.6,3,2.3,20],
 ['gl_max_sup','c','e',43.5,109,7.5,4.4,0],['gl_max_sup','c','e',56.5,109,7.5,4.4,0],
 ['gl_max_inf','c','e',43.5,117,7.5,4.6,0],['gl_max_inf','c','e',56.5,117,7.5,4.6,0],
 ['post_bic','c','e',38.4,141,3.6,16,3],['post_bic','c','e',61.6,141,3.6,16,-3],
 ['post_semi','c','e',45.2,141,3.4,16,-2],['post_semi','c','e',54.8,141,3.4,16,2],
 ['gastro_lat','c','e',39.4,170,3,10,0],['gastro_lat','c','e',60.6,170,3,10,0],
 ['gastro_med','c','e',44,170.5,3,10.5,0],['gastro_med','c','e',56,170.5,3,10.5,0],
 ['soleo','c','e',41.8,185,5,5,0],['soleo','c','e',58.2,185,5,5,0]
];
const BASE = '<circle cx="50" cy="15" r="10"/><rect x="45" y="24" width="10" height="7" rx="2"/>'+
 '<path d="M30 33 Q50 27 70 33 L67 70 Q65 92 63 105 L37 105 Q35 92 33 70 Z"/>'+
 '<ellipse cx="25" cy="50" rx="6.5" ry="16" transform="rotate(10 25 50)"/><ellipse cx="75" cy="50" rx="6.5" ry="16" transform="rotate(-10 75 50)"/>'+
 '<ellipse cx="20.5" cy="78" rx="5" ry="14" transform="rotate(8 20.5 78)"/><ellipse cx="79.5" cy="78" rx="5" ry="14" transform="rotate(-8 79.5 78)"/>'+
 '<circle cx="17.5" cy="96" r="4"/><circle cx="82.5" cy="96" r="4"/>'+
 '<ellipse cx="42" cy="132" rx="9.5" ry="26"/><ellipse cx="58" cy="132" rx="9.5" ry="26"/>'+
 '<ellipse cx="41.5" cy="178" rx="6.5" ry="20"/><ellipse cx="58.5" cy="178" rx="6.5" ry="20"/>'+
 '<ellipse cx="41" cy="202" rx="6.5" ry="3"/><ellipse cx="59" cy="202" rx="6.5" ry="3"/>';
function forma(f){
 if(f[2]==='e'){const [,,,cx,cy,rx,ry,rot]=f;return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"'+(rot?' transform="rotate('+rot+' '+cx+' '+cy+')"':'')+'/>'}
 if(f[2]==='r'){const [,,,x,y,w,h,rx]=f;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>'}
 return '<path d="'+f[3]+'"/>';
}
function limites(f){ /* caixa aproximada de uma forma */
 if(f[2]==='e'){const [,,,cx,cy,rx,ry,rot]=f,a=(rot||0)*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));const w=rx*c+ry*s,h=rx*s+ry*c;return [cx-w,cy-h,cx+w,cy+h]}
 if(f[2]==='r'){const [,,,x,y,w,h]=f;return [x,y,x+w,y+h]}
 const n=f[3].match(/-?\d+(\.\d+)?/g).map(Number),xs=n.filter((_,i)=>i%2===0),ys=n.filter((_,i)=>i%2===1);
 return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
}
function centro(f){const b=limites(f);return [(b[0]+b[2])/2,(b[1]+b[3])/2]}
const corDe=(k,P,A)=>P.has(k)?'mp':A.has(k)?'ma':'mn';
function camada(lado,P,A){
 return FORMAS.filter(f=>f[1]===lado).map(f=>'<g class="'+corDe(f[0],P,A)+'">'+forma(f)+'</g>').join('');
}
/* Nomes curtos para os rótulos da figura; os nomes completos ficam na lista abaixo dela */
const MUSC_CURTO = {
 trap_sup:'Trapézio sup.', trap_medio:'Trapézio médio', trap_inf:'Trapézio inf.',
 delt_ant:'Deltoide ant.', delt_lat:'Deltoide lat.', delt_post:'Deltoide post.',
 peito_sup:'Peito superior', peito_meio:'Peito médio', peito_inf:'Peito inferior',
 bic_longa:'Bíceps longa', bic_curta:'Bíceps curta', braquial:'Braquial', antebraco:'Antebraço',
 tri_longa:'Tríceps longa', tri_lateral:'Tríceps lateral', tri_medial:'Tríceps medial',
 abd_sup:'Abdômen sup.', abd_inf:'Abdômen inf.', obliquos:'Oblíquos',
 latissimo:'Latíssimo', romboides:'Romboides', lombar:'Lombar',
 vasto_lat:'Vasto lateral', vasto_med:'Vasto medial', reto_fem:'Reto femoral', adutores:'Adutores',
 gl_max_sup:'Glúteo máx. sup.', gl_max_inf:'Glúteo máx. inf.', gl_medio:'Glúteo médio', gl_minimo:'Glúteo mínimo',
 post_bic:'Bíceps femoral', post_semi:'Semitendinoso', gastro_lat:'Gastrocn. lat.', gastro_med:'Gastrocn. med.', soleo:'Sóleo'
};
const ladoPrincipal = id => { const [p]=musculos(id), P=new Set(p); const c=l=>FORMAS.filter(f=>f[1]===l&&P.has(f[0])).length; return c('c')>c('f')?'c':'f'; };
/* Painel anatômico: a região trabalhada ampliada no centro, com o nome de cada parte
   apontado nas laterais. Um botão alterna entre frente e costas. */
function figuraPainel(id, lado){
 const [p,s]=musculos(id), P=new Set(p), A=new Set(s), partes=[...p,...s];
 const doLado=FORMAS.filter(f=>f[1]===lado);
 const caixa=fs=>{let a=[100,215,0,0];fs.forEach(f=>{const b=limites(f);a=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]});return a};
 let alvo=doLado.filter(f=>P.has(f[0])); if(!alvo.length) alvo=doLado.filter(f=>A.has(f[0]));
 const vazio=!alvo.length;
 let [x0,y0,x1,y1]=vazio?[20,10,80,205]:caixa(alvo);
 if(!vazio&&x1-x0>45){alvo=alvo.filter(f=>centro(f)[0]<=50.5);[x0,y0,x1,y1]=caixa(alvo);}
 const W=340,H=250,MX=104,MW=132;          /* área central da figura */
 const w=Math.max(x1-x0+16,30), h=Math.max(y1-y0+16,34), cx=(x0+x1)/2, cy=(y0+y1)/2;
 const k=Math.min(MW/w,(H-20)/h,4.2), ox=W/2-k*cx, oy=H/2-k*cy;
 const P2=(x,y)=>[ox+k*x,oy+k*y];
 /* rótulos: cada parte marcada que aparece neste lado, ligada à cópia mais próxima da coluna */
 const chaves=[...new Set(doLado.filter(f=>partes.includes(f[0])).map(f=>f[0]))];
 const rot=[], cont={e:0,d:0};
 chaves.map(key=>{const cs=doLado.filter(f=>f[0]===key).map(f=>P2(...centro(f))).filter(([x,y])=>x>MX-4&&x<MX+MW+4&&y>4&&y<H-4);return [key,cs]})
  .filter(([,cs])=>cs.length).sort((a,b)=>Math.min(...a[1].map(c=>c[1]))-Math.min(...b[1].map(c=>c[1])))
  .forEach(([key,cs])=>{
   const esq=cs.filter(c=>c[0]<W/2), dir=cs.filter(c=>c[0]>=W/2);
   let col;
   if(esq.length&&dir.length) col=cont.e<=cont.d?'e':'d'; else col=esq.length?'e':'d';
   const alvoXY=(col==='e'?(esq.length?esq:cs):(dir.length?dir:cs)).slice().sort((a,b)=>col==='e'?a[0]-b[0]:b[0]-a[0])[0];
   cont[col]++; rot.push({key,col,tx:alvoXY[0],ty:alvoXY[1],y:alvoXY[1]});
  });
 ['e','d'].forEach(col=>{ /* espaça os rótulos de cada coluna */
  const r=rot.filter(x=>x.col===col).sort((a,b)=>a.y-b.y);
  r.forEach((x,i)=>{x.y=Math.max(x.y,14,i?r[i-1].y+19:0)});
  for(let i=r.length-1;i>=0;i--){const lim=i===r.length-1?H-8:r[i+1].y-19;if(r[i].y>lim)r[i].y=lim}
 });
 const marcas=rot.map(x=>{
  const lx=x.col==='e'?MX-6:MX+MW+6, ax=x.col==='e'?'end':'start', cls=P.has(x.key)?'rp':'ra';
  return '<g class="'+cls+'"><path class="ld" d="M'+lx.toFixed(1)+' '+(x.y-3.5).toFixed(1)+' L'+(x.col==='e'?lx+4:lx-4).toFixed(1)+' '+(x.y-3.5).toFixed(1)+' L'+x.tx.toFixed(1)+' '+x.ty.toFixed(1)+'"/><circle class="pt" cx="'+x.tx.toFixed(1)+'" cy="'+x.ty.toFixed(1)+'" r="2.6"/>'+
   '<text x="'+(x.col==='e'?lx-3:lx+3).toFixed(1)+'" y="'+x.y.toFixed(1)+'" text-anchor="'+ax+'">'+esc(MUSC_CURTO[x.key]||MUSC[x.key])+'</text></g>';
 }).join('');
 const temOutro=FORMAS.some(f=>f[1]!==lado&&partes.includes(f[0]));
 const svg='<svg class="painel" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc((lado==='c'?'Costas':'Frente')+': '+p.map(m=>MUSC[m]).join(', '))+'">'+
  '<defs><clipPath id="clip-fig"><rect x="'+(MX-2)+'" y="0" width="'+(MW+4)+'" height="'+H+'" rx="14"/></clipPath></defs>'+
  '<rect class="fundo" x="'+(MX-2)+'" y="0" width="'+(MW+4)+'" height="'+H+'" rx="14"/>'+
  '<g clip-path="url(#clip-fig)"><g transform="translate('+ox.toFixed(2)+' '+oy.toFixed(2)+') scale('+k.toFixed(3)+')">'+
   '<g class="contorno">'+BASE+'</g><g class="silh">'+BASE+'</g>'+camada(lado,P,A)+'</g></g>'+marcas+
  (vazio?'<text x="'+W/2+'" y="'+(H/2)+'" text-anchor="middle" class="vz">Nada marcado deste lado</text>':'')+'</svg>';
 const abas='<div class="figtabs" role="tablist">'+['f','c'].map(l=>'<button role="tab" data-figlado="'+l+'" data-id="'+id+'" class="'+(l===lado?'on':'')+'" aria-selected="'+(l===lado)+'">'+(l==='f'?'Frente':'Costas')+(l!==lado&&!temOutro?'':'')+'</button>').join('')+'</div>';
 return abas+svg;
}
function figuraEx(id){
 const [p,s]=musculos(id);
 const lista='<ul class="partes">'+p.map(k=>'<li><span class="n mp"></span>'+esc(MUSC[k])+' <small>principal</small></li>').join('')+
  s.map(k=>'<li><span class="n ma"></span>'+esc(MUSC[k])+' <small>auxiliar</small></li>').join('')+'</ul>';
 return '<div id="fig-ex">'+figuraPainel(id,ladoPrincipal(id))+'</div><div class="legenda"><span><i></i>Principal</span><span><i class="a"></i>Auxiliar</span></div>'+lista;
}
function descricao(id){
 const e=LIB[id], [p,s]=musculos(id);
 const lista=a=>{const n=a.map(m=>MUSC[m]);return n.length>1?n.slice(0,-1).join(', ')+' e '+n[n.length-1]:n.join('')};
 let t='Exercício '+(e.tipo==='C'?'composto, que movimenta mais de uma articulação e permite mais carga':'isolado, que concentra o esforço em um músculo')+
  '. Trabalha principalmente '+lista(p)+(s.length?'. Também ajuda '+lista(s):'')+'.';
 if(p.includes('gl_minimo')||s.includes('gl_minimo')) t+=' O glúteo mínimo fica por baixo do glúteo médio e trabalha junto com ele.';
 if(p.includes('gl_max_sup')&&!p.includes('gl_max_inf')) t+=' A parte superior do glúteo máximo ajuda a abrir a perna, por isso entra nos exercícios de abdução.';
 return t;
}

/* Cardio: o tipo define o grupo de modalidades que se alterna a cada troca */
const CARDIO_MOD = {
 LISS:['Caminhada inclinada na esteira','Bicicleta ergométrica','Elíptico','Escada (simulador)','Remo ergométrico'],
 HIIT:['Bicicleta em tiros','Esteira em tiros','Remo em tiros'],
 AQUEC:['Bicicleta leve','Elíptico leve','Esteira leve']
};
/* A Bruna não corre, não usa remo e não faz tiros: o cardio dela é sempre contínuo,
   em bicicleta, elíptico, escada ou caminhada */
const CARDIO_MOD_PERFIL = {
 bruna:{
  LISS:['Caminhada inclinada na esteira (sem correr)','Bicicleta ergométrica','Elíptico','Escada (simulador)'],
  HIIT:['Bicicleta ergométrica','Elíptico'],
  AQUEC:['Bicicleta leve','Elíptico leve']
 }
};
const modalidades = (pf,t) => (CARDIO_MOD_PERFIL[pf] && CARDIO_MOD_PERFIL[pf][t]) || CARDIO_MOD[t];

/* ================= Programas =================
   item: [id, séries, repetições, descanso em segundos]
   cardio: {t: tipo, m: índice da modalidade, min: minutos, r: tiros (HIIT), quando: 'antes'|'depois'} */
/* Limites de cada treino: até 6 exercícios e até 60 minutos contando o cardio.
   Tempo estimado: 5 min de aquecimento e troca de aparelhos, 45 s por série mais o descanso, e o cardio. */
const EX_MAX = 6, TEMPO_MAX = 60, CARDIO_MIN = 10;
const minutosMusculacao = itens => 5 + itens.reduce((a,it)=>a+it.s*(45+it.d),0)/60;

const PROG = {
 thales:{
  nome:'Thales', objetivo:'Ganho de massa e corrida', faixa:[10,20],
  foco:'Peito superior e médio, bíceps e tríceps. Meta de corrida: 2,5 km em 12 minutos.',
  dias:{
   A:{nome:'Peito, tríceps e ombro',sub:'Peito superior e médio primeiro; o ombro anterior trabalha junto nos supinos',
      itens:[['sup_incl_halter',4,'6-10',60],['sup_reto_barra',3,'6-10',60],['cross_baixa',3,'10-15',60],['cross_media',3,'10-15',60],['tri_corda',3,'10-12',60],['tri_frances',3,'10-12',60]],
      cardio:{t:'CORRIDA',tipo:'tiros'}},
   B:{nome:'Costas, bíceps e posterior de ombro',sub:'Largura e espessura das costas, com bíceps',
      itens:[['puxada_aberta',4,'8-12',60],['remada_curvada',3,'6-10',60],['serrote',3,'8-12',60],['voador_inv',3,'12-15',60],['rosca_barra',3,'8-12',60],['rosca_martelo',3,'10-12',60]],
      cardio:{t:'CORRIDA',tipo:'ritmo'}},
   C:{nome:'Pernas completas',sub:'Quadríceps, posterior, glúteo e panturrilha',
      itens:[['agach_livre',4,'6-10',60],['leg45',3,'10-12',60],['extensora',3,'12-15',60],['stiff',3,'8-12',60],['mesa_flexora',3,'10-12',60],['pant_pe',4,'10-15',60]],
      cardio:{t:'AQUEC',m:0,min:10,quando:'antes'}},
   D:{nome:'Braços e ombro',sub:'Bíceps, tríceps e ombro',
      itens:[['desenv_halter',3,'8-12',60],['elev_lateral_cabo',3,'12-15',60],['sup_fechado',3,'8-10',60],['tri_testa',3,'10-12',60],['rosca_inclinada',3,'10-12',60],['rosca_scott',3,'10-12',60]],
      cardio:{t:'CORRIDA',tipo:'leve'}}
  },
  descanso:'Recuperação faz parte do ganho de massa e da evolução na corrida. Durma bem e mantenha a alimentação.'
 },
 bruna:{
  nome:'Bruna', objetivo:'Emagrecimento com ganho de massa', faixa:[8,16],
  foco:'Glúteo é o músculo principal. Sem exercícios com barra apoiada nas costas, por causa da coluna. Cardio sempre contínuo, sem tiros, sem corrida e sem remo.',
  dias:{
   A:{nome:'Pernas com ênfase em quadríceps',sub:'Parte frontal da coxa, com glúteo médio e panturrilha',
      itens:[['leg45',4,'10-12',60],['goblet',3,'10-12',60],['bulgaro_q',3,'10-12',60],['extensora',3,'12-15',60],['abdutora',3,'15-20',60],['pant_leg',3,'12-15',60]],
      cardio:{t:'LISS',m:0,min:20,quando:'depois'}},
   B:{nome:'Braços e ombro',sub:'Ombro, bíceps, tríceps e abdômen',
      itens:[['desenv_halter',3,'10-12',60],['elev_lateral',3,'12-15',60],['rosca_w',3,'10-12',60],['tri_corda',3,'12-15',60],['crunch',3,'15-20',60],['prancha',3,'30-45 s',60]],
      cardio:{t:'LISS',m:1,min:20,quando:'depois'}},
   C:{nome:'Glúteo e posterior',sub:'Dia principal de glúteo: máximo, médio e mínimo, mais posterior',
      itens:[['hip_thrust',4,'8-12',60],['bulgaro_g',3,'10-12',60],['stiff_halter',3,'10-12',60],['cadeira_flexora',3,'10-12',60],['gluteo_polia',3,'12-15',60],['abdutora',3,'15-20',60]],
      cardio:{t:'LISS',m:3,min:20,quando:'depois'}},
   D:{nome:'Peito, costas e ombro',sub:'Superiores com abdômen',
      itens:[['puxada_aberta',3,'10-12',60],['remada_baixa',3,'10-12',60],['sup_incl_halter',3,'10-12',60],['elev_lateral_cabo',3,'12-15',60],['infra',3,'12-15',60],['prancha_lateral',3,'30 s',60]],
      cardio:{t:'LISS',m:2,min:22,quando:'depois'}}
  },
  descanso:'Caminhada leve de 30 a 40 minutos ao ar livre, se tiver disposição. Ajuda a chegar perto de 150 minutos de cardio na semana, já que os treinos têm limite de 60 minutos.'
 }
};

/* Restrições: exercícios que cada perfil não faz. Nunca entram na troca nem podem ser adicionados. */
const CARGA_COSTAS = ['agach_livre','agach_smith','hack','bom_dia','pant_smith','pant_pe','agach_frontal','pendulo','bulgaro_smith','pant_hack','pant_burrinho'];
const BLOQ = {thales:[], bruna:CARGA_COSTAS};
const MOTIVO_BLOQ = {bruna:'carga apoiada nas costas ou nos ombros (coluna)'};
const bloqueado = (pf,id) => BLOQ[pf].includes(id);

/* ================= Preparo de corrida do Thales =================
   Meta: 2,5 km em 12 min (12,5 km/h). Base: o último teste de 12 minutos registrado.
   Bloco de 4 semanas que se repete: semanas 1 a 3 sobem o volume; semana 4 alivia e tem o teste.
   Fica no final dos treinos A (tiros), B (ritmo) e D (leve ou teste). O treino C, de pernas, não tem corrida. */
const kmh = v => (Math.round(v*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' km/h';
function semanaCorrida(){return Math.floor(diasEntre(deIso(S.corrida.inicio),hoje)/7)%4+1}
function corridaAtual(){const t=S.corrida.testes.slice().sort((a,b)=>a.data<b.data?-1:1);return t.length?t[t.length-1].km:2}
function planoCorrida(tipo, livre){
 /* livre: minutos que sobram no treino depois da musculação (o total fica em até 60) */
 const sem=semanaCorrida(), km=corridaAtual(), v=km/0.2, vm=S.corrida.meta/0.2;
 const vr=Math.min(vm,(v+vm)/2), vl=Math.max(7,v-1.5), vt=Math.max(6,v-3);
 const L=Math.max(CARDIO_MIN, Math.floor(livre));
 const passos=['Aquecimento: 3 min de trote a '+kmh(vt)+' (o corpo já vem aquecido da musculação).'];
 let min=5, nome='';
 const tiro=0.4/vm*60, ciclo=tiro+1;            /* tiro de 400 m + 60 s de trote */
 if(tipo==='tiros'){
  const n=Math.max(2,Math.min([4,5,6,3][sem-1], Math.floor((L-5)/ciclo)));
  nome='Tiros de 400 m'; min=Math.round(5+n*ciclo);
  passos.push(n+' tiros de 400 m a '+kmh(vm)+' (ritmo da meta, cerca de '+Math.round(tiro*60)+' s cada), com 60 s de trote leve entre eles.');
 } else if(tipo==='ritmo'){
  if(sem<4){const b=Math.max(3,Math.min([5,6,7][sem-1], Math.floor((L-7)/2)));nome='Corrida em ritmo';min=7+2*b;passos.push('2 blocos de '+b+' min a '+kmh(vr)+', com 2 min de trote entre eles.');}
  else {const c=Math.max(5,Math.min(12,L-5));nome='Corrida leve';min=5+c;passos.push(c+' min contínuos a '+kmh(vl)+', sem forçar.');}
 } else {
  if(sem<4){const c=Math.max(5,Math.min(15,L-5));nome='Corrida leve com acelerações';min=5+c;passos.push(c+' min a '+kmh(vl)+'. Nos últimos 4 min, 4 acelerações de 20 s a '+kmh(vm)+'.');}
  else {nome='Teste de 12 minutos';min=3+3+12+2;passos.push('3 min de trote, depois 12 min correndo o máximo que conseguir. Anote a distância na aba Evolução.');}
 }
 passos.push('Final: 2 min caminhando.');
 return {t:'CORRIDA', quando:'depois', modo:'Corrida na esteira, 1% de inclinação', nome, min, passos, sem};
}

/* ================= Estado ================= */
const hoje = new Date(); hoje.setHours(0,0,0,0);
const diaMs = 864e5;
const isoLocal = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const deIso = s => {const [a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
const fmt = d => d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
const fmtCurto = d => d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','');
const atras = n => new Date(hoje.getTime()-n*diaMs);
const LETRAS = ['A','B','C','D'];

const S = {
 perfil:'thales', aba:'treinos', diaDiv:'A', grupoLib:'peito', grupoAdd:null, busca:'',
 ciclo:['A','B','Descanso','C','D'], ancora:isoLocal(hoje),
 inicio:isoLocal(hoje), extra:0, simular:0,
 restricoes:{thales:'Sem restrições.',bruna:'Não faz exercícios com barra apoiada nas costas, por problema na coluna.'},
 corrida:{inicio:isoLocal(hoje),meta:2.5,testes:[{data:isoLocal(hoje),km:2.0}]},
 fixos:{thales:[],bruna:[]},
 custom:{thales:{},bruna:{}},
 corpo:{thales:{meta:'',reg:[]},bruna:{meta:'',reg:[]}}
};

/* ================= Treino de hoje pela sequência =================
   Sem registro de treino: a sequência anda um dia por dia a partir da data-âncora.
   Em Ajustes dá para dizer "hoje é o treino X" e a âncora se ajusta. */
const diasEntre = (a,b) => Math.round((b-a)/diaMs);
function posHoje(){const n=S.ciclo.length;return ((diasEntre(deIso(S.ancora),hoje)%n)+n)%n}
function letraHoje(){return S.ciclo[posHoje()]}
function letraEm(dias){const n=S.ciclo.length;return S.ciclo[(((posHoje()+dias)%n)+n)%n]}

/* ================= Troca trimestral =================
   A cada 3 meses, em cada treino e em cada grupo muscular, um exercício troca por outro
   do mesmo grupo e da mesma ênfase (depois mesmo tipo). A posição trocada gira a cada
   troca, então sempre muda pelo menos um por grupo. Exercícios fixos não trocam.
   Se você editou um treino, a edição vira a nova base e a próxima troca parte dela.
   O cardio troca de aparelho; para a Bruna sobe 5 min (até 40) ou 1 tiro (até 10). */
function addMeses(d,n){const r=new Date(d);const dia=r.getDate();r.setDate(1);r.setMonth(r.getMonth()+n);r.setDate(Math.min(dia,new Date(r.getFullYear(),r.getMonth()+1,0).getDate()));return r}
function trimestresPassados(){const ini=deIso(S.inicio);let q=0;while(addMeses(ini,3*(q+1))<=hoje)q++;return q}
function trimestreAtual(){return trimestresPassados()+S.extra+S.simular}
function proximaTroca(){return addMeses(deIso(S.inicio),3*(trimestresPassados()+S.simular+1))}
function inicioTrimestre(){return addMeses(deIso(S.inicio),3*(trimestresPassados()+S.simular))}
function dataDaTroca(k){return addMeses(deIso(S.inicio),3*Math.max(0,k-S.extra))}

function candidatos(base, emUso, pf){
 const ex = LIB[base];
 const todos = Object.values(LIB).filter(e=>e.grupo===ex.grupo && e.id!==base && !emUso.has(e.id) && !(pf && bloqueado(pf,e.id)));
 let c = todos.filter(e=>e.enfase===ex.enfase && e.tipo===ex.tipo);
 if(!c.length) c = todos.filter(e=>e.enfase===ex.enfase);
 if(!c.length) c = todos.filter(e=>e.tipo===ex.tipo);
 return c.map(e=>e.id);
}
function montarDia(perfil, letra, q){
 const prog = PROG[perfil].dias[letra], cu = S.custom[perfil][letra];
 let base, k;
 if(cu && cu.q<=q){ base=cu.itens.map(i=>[i.id,i.s,i.r,i.d]); k=q-cu.q; } else { base=prog.itens; k=q; }
 const itens = base.map(([id,s,r,d])=>({id,base:id,s,r,d,novo:false}));
 const fixos = new Set(S.fixos[perfil]);
 if(k>0){
  const di = LETRAS.indexOf(letra), porGrupo = {};
  itens.forEach((it,i)=>{(porGrupo[LIB[it.id].grupo] ||= []).push(i)});
  const emUso = new Set(itens.map(i=>i.id));
  Object.values(porGrupo).forEach(idx=>{
   const livres = idx.filter(i=>!fixos.has(itens[i].base));
   if(!livres.length) return;
   const it = itens[livres[(k-1+di) % livres.length]];
   const cands = candidatos(it.base, emUso, perfil);
   if(!cands.length) return;
   let escolha;
   if(livres.length===1){ const op=[it.base,...cands]; escolha = op[k % op.length]; }
   else escolha = cands[(k-1) % cands.length];
   if(escolha!==it.base){ emUso.delete(it.id); it.id=escolha; it.novo=true; emUso.add(escolha); }
  });
 }
 while(itens.length>EX_MAX) itens.pop();
 const cb = prog.cardio, livre = TEMPO_MAX - minutosMusculacao(itens);
 let cardio;
 if(cb.t==='CORRIDA') cardio = planoCorrida(cb.tipo, livre);
 else if(perfil==='bruna' && cb.t==='HIIT') throw new Error('O cardio da Bruna é sempre contínuo');
 else {
  const mods = modalidades(perfil, cb.t);
  cardio = {t:cb.t, quando:cb.quando, modo:mods[(cb.m+q)%mods.length], min:cb.min, r:cb.r||0};
  if(perfil==='bruna' && q>0){ if(cb.t==='HIIT') cardio.r=cb.r+q; else cardio.min=cb.min+5*q; }
  /* o cardio se ajusta ao tempo que sobra, para o treino não passar de 60 minutos */
  if(cb.t==='HIIT'){ cardio.r=Math.max(3,Math.min(cardio.r,10,Math.floor((livre-8)/2))); cardio.min=5+cardio.r*2+3; }
  else cardio.min=Math.max(Math.min(CARDIO_MIN,cb.min),Math.min(cardio.min,Math.floor(livre)));
 }
 return {letra, nome:prog.nome, sub:prog.sub, itens, cardio, editado:!!(cu && cu.q<=q)};
}
const diaAtual = (perfil,letra) => montarDia(perfil,letra,trimestreAtual());

function textoCardio(c){
 if(c.t==='CORRIDA') return c.nome+', '+c.min+' min (semana '+c.sem+' de 4). '+c.passos.join(' ');
 if(c.t==='HIIT') return c.modo+': '+c.min+' min (5 aquecendo, '+c.r+' tiros de 30 s forte com 90 s leve, 3 soltando)';
 if(c.t==='AQUEC') return c.modo+': '+c.min+' min de aquecimento antes do treino';
 return c.modo+': '+c.min+' min em ritmo moderado (dá para falar, mas não cantar)';
}
function blocoCardio(c){
 if(c.t==='CORRIDA') return '<div class="grp">Corrida no final · '+esc(c.nome)+' · semana '+c.sem+' de 4</div><ol class="passos">'+c.passos.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p class="nota" style="margin:2px 2px 0">'+esc(c.modo)+'. Velocidades calculadas a partir do último teste: '+kmFmt(corridaAtual())+' km em 12 min.</p>';
 return '<div class="grp">Cardio '+(c.quando==='antes'?'antes do treino':'depois do treino')+'</div><p style="margin:4px 2px 0">'+esc(textoCardio(c))+'</p>';
}
const kmFmt = v => v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
function minutosTreino(dia){return Math.round(minutosMusculacao(dia.itens)+dia.cardio.min)}
const totalSeries = dia => dia.itens.reduce((a,i)=>a+i.s,0);

/* ================= Administração (edições) ================= */
function prescricaoPadrao(pf,id){
 const e=LIB[id];
 if(e.grupo==='abdomen') return {s:3,r:'12-20',d:60};
 if(e.grupo==='panturrilha') return {s:4,r:'12-20',d:60};
 if(pf==='thales') return e.tipo==='C'?{s:4,r:'6-10',d:60}:{s:3,r:'10-15',d:60};
 return e.tipo==='C'?{s:3,r:'10-12',d:60}:{s:3,r:'12-15',d:60};
}
function editar(pf,letra,fn){
 if(S.simular){toast('Saia da simulação para editar');return false}
 const q=trimestreAtual(), d=montarDia(pf,letra,q);
 const itens=d.itens.map(i=>({id:i.id,s:i.s,r:i.r,d:i.d}));
 const antes=JSON.stringify(S.custom[pf][letra]||null);
 fn(itens);
 S.custom[pf][letra]={q,itens};
 desfazer={pf,letra,antes};
 return true;
}
let desfazer=null;
function desfazerUltima(){
 if(!desfazer) return;
 const v=JSON.parse(desfazer.antes);
 if(v) S.custom[desfazer.pf][desfazer.letra]=v; else delete S.custom[desfazer.pf][desfazer.letra];
 desfazer=null; render(); toast('Alteração desfeita');
}

/* ================= Utilidades de tela ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function gi(grupo){const g=GRUPOS[grupo];return '<span class="gi" style="background:'+g.c+'22;color:'+g.c+'">'+g.s+'</span>'}
function toast(t,acao){
 const e=$('toast');e.innerHTML=esc(t)+(acao?' <button id="toast-acao">'+esc(acao)+'</button>':'');e.classList.add('on');
 clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),acao?5000:2200);
}
function seqHTML(){
 const p=posHoje();
 return '<div class="seq">'+S.ciclo.map((l,i)=>'<span class="'+(i===p?'agora ':'')+(l==='Descanso'?'desc':'')+'">'+l+'</span>').join('')+'</div>';
}
function linhaEx(it,letra,idx){
 const e=LIB[it.id];
 return '<button class="ex" data-ex="'+it.id+'"'+(letra?' data-letra="'+letra+'" data-idx="'+idx+'"':'')+'>'+gi(e.grupo)+
  '<span class="tx"><b>'+esc(e.nome)+'</b><small>'+GRUPOS[e.grupo].n+' · '+esc(e.enfase)+(it.novo?' <span class="tag novo">novo</span>':'')+(S.fixos[S.perfil].includes(it.id)?' <span class="tag">fixo</span>':'')+'</small></span>'+
  '<span class="sr">'+it.s+' × '+esc(it.r)+'<small>'+it.d+' s</small></span></button>';
}

/* ================= Telas ================= */
function telaTreinos(){
 const pf=S.perfil, P=PROG[pf], lh=letraHoje();
 const ini=inicioTrimestre(), fim=proximaTroca();
 const pct=Math.max(0,Math.min(100,(hoje-ini)/(fim-ini)*100)), dias=Math.round((fim-hoje)/diaMs);
 const meter='<div class="meter"><i style="width:'+pct.toFixed(0)+'%"></i></div><div class="meter-lbl"><span>Troca de exercícios em '+dias+' dias</span><span>'+fmt(fim)+'</span></div>';
 let h='';
 if(lh==='Descanso'){
  const am=letraEm(1);
  h+='<section class="hero"><div class="lbl">Hoje · '+P.nome+'</div><div class="tit">Dia de descanso</div><div class="sub">'+esc(P.descanso||'Recuperação faz parte do ganho de massa.')+(am!=='Descanso'?' Amanhã: treino '+am+'.':'')+'</div>'+meter+'</section>';
 } else {
  const d=diaAtual(pf,lh);
  h+='<section class="hero"><div class="lbl">Hoje · '+P.nome+' · '+esc(P.objetivo)+'</div><div class="tit">Treino '+d.letra+': '+esc(d.nome)+'</div><div class="sub">'+esc(d.sub)+'</div>'+
   '<div class="row"><div class="pill"><small>Exercícios</small><b>'+d.itens.length+'</b></div><div class="pill"><small>Séries</small><b>'+totalSeries(d)+'</b></div><div class="pill"><small>Cardio</small><b>'+d.cardio.min+' min</b></div><div class="pill"><small>Duração</small><b>~'+minutosTreino(d)+' min</b></div></div>'+meter+
   '<button class="btn claro" data-div="'+d.letra+'" id="bt-verhoje">Ver o treino '+d.letra+'</button></section>';
 }
 h+='<section class="card"><h2>Sequência <small>depois do último, recomeça</small></h2>'+seqHTML()+'<p class="nota">Em vermelho, o treino de hoje. Se pulou um dia, ajuste em Ajustes.</p>'+
  '<div class="chips" style="margin-top:12px" id="dias">'+LETRAS.map(l=>'<button class="chip'+(S.diaDiv===l?' on':'')+'" data-div="'+l+'">Treino '+l+'</button>').join('')+'</div></section>';
 const d=diaAtual(pf,S.diaDiv);
 h+='<section class="card" id="card-dia"><h2>Treino '+d.letra+': '+esc(d.nome)+' <small>~'+minutosTreino(d)+' min</small></h2>'+
  '<p class="nota" style="margin:-4px 2px 6px">'+esc(P.foco)+' '+d.itens.length+' de '+EX_MAX+' exercícios, cerca de '+minutosTreino(d)+' de '+TEMPO_MAX+' minutos.</p>'+(d.editado?'<p class="nota" style="margin:0 2px 6px">Editado por você. A próxima troca parte desta versão.</p>':'');
 let gAnt='';
 d.itens.forEach((it,i)=>{const g=LIB[it.id].grupo;if(g!==gAnt){h+='<div class="grp">'+GRUPOS[g].n+'</div>';gAnt=g}h+=linhaEx(it,d.letra,i)});
 if(!d.itens.length) h+='<div class="vazio">Nenhum exercício neste treino.</div>';
 h+=blocoCardio(d.cardio)+
  '<div class="btns"><button class="btn sec" id="bt-add">+ Adicionar exercício</button>'+(d.editado?'<button class="btn sec" id="bt-restaurar">Voltar ao gerado</button>':'<button class="btn sec" id="bt-copiar">Copiar treino</button>')+'</div></section>';
 const vol={}, q=trimestreAtual();
 LETRAS.forEach(l=>montarDia(pf,l,q).itens.forEach(it=>{const g=LIB[it.id].grupo;vol[g]=(vol[g]||0)+it.s}));
 const [fa,fb]=P.faixa, max=24;
 h+='<section class="card"><h2>Séries por grupo no ciclo <small>faixa '+fa+' a '+fb+'</small></h2>'+
  Object.keys(GRUPOS).filter(g=>vol[g]).map(g=>'<div class="vol"><span>'+GRUPOS[g].n+'</span><span class="bar"><u style="left:'+(fa/max*100)+'%;width:'+((fb-fa)/max*100)+'%"></u><i style="width:'+Math.min(100,vol[g]/max*100)+'%"></i></span><b>'+vol[g]+'</b></div>').join('')+
  '<p class="nota">Faixa verde: volume ligado a bom ganho de massa (cerca de 10 a 20 séries por grupo na semana). Panturrilha, abdômen e ombro, que já trabalha no supino e nas remadas, podem ficar um pouco abaixo.</p></section>';
 h+='<p class="aviso">Este treino não substitui a orientação de um profissional de educação física.</p>';
 return h;
}

function telaTrocas(){
 const pf=S.perfil, q=trimestreAtual(), fim=proximaTroca(), ini=inicioTrimestre();
 const pct=Math.max(0,Math.min(100,(hoje-ini)/(fim-ini)*100)), dias=Math.round((fim-hoje)/diaMs);
 let h='<section class="hero"><div class="lbl">Troca automática · '+PROG[pf].nome+'</div><div class="tit">Próxima troca em '+dias+' dias</div><div class="sub">'+fmt(fim)+'. Em cada treino, pelo menos um exercício de cada grupo muda, e o cardio muda de aparelho.</div>'+
  '<div class="meter"><i style="width:'+pct.toFixed(0)+'%"></i></div><div class="meter-lbl"><span>Desde '+fmt(ini)+'</span><span>'+pct.toFixed(0)+'%</span></div>'+
  '<div class="btns"><button class="btn claro" id="bt-vertroca">Ver o que muda</button><button class="btn claro" id="bt-gerar">Gerar a troca agora</button></div></section>';
 h+='<section class="card"><h2>Histórico de trocas</h2><ul class="lista-troca">';
 for(let k=q;k>=Math.max(0,q-5);k--){
  h+='<li><b>'+(k===0?'Treino inicial':'Troca '+k)+'</b> · '+fmt(dataDaTroca(k))+'<small>'+(k===0?'Montado a partir do objetivo e da divisão de cada um.':contarTrocas(pf,k)+' exercícios trocados e cardio ajustado.')+'</small></li>';
 }
 h+='</ul></section>';
 const fx=S.fixos[pf];
 h+='<section class="card"><h2>Exercícios fixos <small>não entram na troca</small></h2>'+
  (fx.length?fx.map(id=>'<button class="ex" data-ex="'+id+'">'+gi(LIB[id].grupo)+'<span class="tx"><b>'+esc(LIB[id].nome)+'</b><small>Toque para liberar</small></span></button>').join(''):'<div class="vazio">Nenhum. Para fixar, toque num exercício do treino.</div>')+'</section>';
 h+='<p class="aviso">Este treino não substitui a orientação de um profissional de educação física.</p>';
 return h;
}
function contarTrocas(pf,q){let n=0;LETRAS.forEach(l=>{const a=montarDia(pf,l,q-1),b=montarDia(pf,l,q);b.itens.forEach((it,i)=>{if(!a.itens[i]||it.id!==a.itens[i].id)n++})});return n}

function regsOrd(pf){return S.corpo[pf].reg.slice().sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:0)}
function tendencia(regs){
 const r=regs.slice(-6); if(r.length<2) return null;
 const xs=r.map(x=>deIso(x.data).getTime()/diaMs), ys=r.map(x=>x.kg);
 const mx=xs.reduce((a,b)=>a+b)/xs.length, my=ys.reduce((a,b)=>a+b)/ys.length;
 let n=0,d=0; xs.forEach((x,i)=>{n+=(x-mx)*(ys[i]-my);d+=(x-mx)**2});
 return d? n/d : null;
}
const kgFmt = v => (Math.round(v*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
function cardCorrida(){
 const t=S.corrida.testes.slice().sort((a,b)=>a.data<b.data?-1:1), km=corridaAtual(), meta=S.corrida.meta, ini=t.length?t[0].km:km;
 const pct=meta>ini?Math.max(0,Math.min(100,(km-ini)/(meta-ini)*100)):100, falta=Math.max(0,meta-km);
 const sem=semanaCorrida(), diasTeste=((4-sem)*7)+((7-(diasEntre(deIso(S.corrida.inicio),hoje)%7))%7);
 let h='<section class="hero"><div class="lbl">Corrida · Thales · teste de 12 minutos</div>'+
  '<div class="row" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:6px">'+
   '<div><small style="opacity:.8">Hoje</small><div class="grande">'+kmFmt(km)+' <small>km</small></div><small style="opacity:.8">'+kmh(km/0.2)+'</small></div>'+
   '<div><small style="opacity:.8">Meta</small><div class="grande">'+kmFmt(meta)+' <small>km</small></div><small style="opacity:.8">'+kmh(meta/0.2)+'</small></div></div>'+
  '<div class="meter"><i style="width:'+pct.toFixed(0)+'%"></i></div><div class="meter-lbl"><span>'+(falta>0?'Faltam '+Math.round(falta*1000)+' m':'Meta alcançada')+'</span><span>Semana '+sem+' de 4 do bloco</span></div></section>';
 h+='<section class="card"><h2>Registrar teste de 12 minutos <small>'+(sem===4?'teste nesta semana, no treino D':'próximo teste na semana 4')+'</small></h2><div class="form-peso">'+
  '<div class="fld" style="margin:0"><label for="ct-data">Data</label><input class="inp" type="date" id="ct-data" value="'+isoLocal(hoje)+'"></div>'+
  '<div class="fld" style="margin:0"><label for="ct-km">Distância (km)</label><input class="inp" id="ct-km" inputmode="decimal" placeholder="'+kmFmt(km)+'"></div>'+
  '<button class="btn pri" id="bt-teste">Salvar</button></div>'+
  '<p class="nota">O resultado novo recalcula as velocidades dos tiros, do ritmo e da corrida leve.</p>'+
  (t.length?'<div class="grp">Testes</div>'+t.slice().reverse().map(x=>'<div class="linha-reg"><span><b>'+kmFmt(x.km)+' km</b> <small>· '+fmt(deIso(x.data))+' · '+kmh(x.km/0.2)+'</small></span>'+(t.length>1?'<button data-rmteste="'+esc(x.data)+'" aria-label="Apagar teste de '+fmt(deIso(x.data))+'">×</button>':'')+'</div>').join(''):'')+
  '</section>';
 return h;
}
function telaEvolucao(){
 const pf=S.perfil, P=PROG[pf], c=S.corpo[pf], regs=regsOrd(pf);
 const atual=regs.length?regs[regs.length-1].kg:null, inicial=regs.length?regs[0].kg:null, meta=c.meta===''?null:+c.meta;
 let h=pf==='thales'?cardCorrida():'';
 if(atual===null){
  h+='<section class="hero"><div class="lbl">Evolução · '+P.nome+'</div><div class="tit">Peso atual e meta</div><div class="sub">Registre o peso de hoje e a meta. O app mostra quanto falta, o ritmo e quando a meta deve chegar.</div>'+
   '</section>';
 } else {
  const falta = meta!==null ? meta-atual : null, total = meta!==null ? meta-inicial : null;
  const pct = (meta!==null && total) ? Math.max(0,Math.min(100,(atual-inicial)/total*100)) : (meta!==null&&Math.abs(falta)<0.05?100:0);
  const tend=tendencia(regs);
  let prev='';
  if(meta!==null && Math.abs(falta)<0.05) prev='Meta alcançada.';
  else if(meta!==null && tend && Math.sign(tend)===Math.sign(falta) && Math.abs(tend)>0.001){
   const dt=new Date(hoje.getTime()+Math.round(falta/tend)*diaMs);
   prev='No ritmo atual, a meta chega por volta de '+dt.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})+'.';
  } else if(meta!==null && tend) prev='O peso está indo no sentido contrário da meta nas últimas medições.';
  h+='<section class="hero"><div class="lbl">Evolução · '+P.nome+' · '+esc(P.objetivo)+'</div>'+
   '<div class="row" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:6px">'+
    '<div><small style="opacity:.8">Peso atual</small><div class="grande">'+kgFmt(atual)+' <small>kg</small></div></div>'+
    '<div><small style="opacity:.8">Meta</small><div class="grande">'+(meta!==null?kgFmt(meta)+' <small>kg</small>':'<small>defina abaixo</small>')+'</div></div></div>'+
   (meta!==null?'<div class="meter"><i style="width:'+pct.toFixed(0)+'%"></i></div><div class="meter-lbl"><span>Início '+kgFmt(inicial)+' kg</span><span>'+(Math.abs(falta)<0.05?'Meta alcançada':'Faltam '+kgFmt(Math.abs(falta))+' kg')+'</span></div>':'')+
   '</section>';
  h+='<section class="card"><h2>Peso ao longo do tempo <small>'+(tend?(tend>0?'+':'')+kgFmt(tend*7)+' kg por semana':'')+'</small></h2><svg class="chart" id="chart" role="img" aria-label="Gráfico do peso com a linha da meta"></svg>'+
   (prev?'<p class="nota">'+esc(prev)+'</p>':'')+'</section>';
 }
 h+='<section class="card"><h2>Registrar peso</h2><div class="form-peso">'+
  '<div class="fld" style="margin:0"><label for="pz-data">Data</label><input class="inp" type="date" id="pz-data" value="'+isoLocal(hoje)+'"></div>'+
  '<div class="fld" style="margin:0"><label for="pz-kg">Peso (kg)</label><input class="inp" id="pz-kg" inputmode="decimal" placeholder="'+(atual!==null?kgFmt(atual):'0,0')+'"></div>'+
  '<button class="btn pri" id="bt-pesar">Salvar</button></div>'+
  '<div class="fld" style="margin:14px 0 0"><label for="pz-meta">Meta de peso (kg)</label><input class="inp" id="pz-meta" inputmode="decimal" value="'+(meta!==null?kgFmt(meta):'')+'" placeholder="Ex.: '+(pf==='bruna'?'62,0':'82,0')+'"></div>'+
  '<p class="nota">Dica: pese sempre no mesmo horário, de preferência pela manhã, em jejum.</p></section>';
 if(regs.length){
  h+='<section class="card"><h2>Registros <small>'+regs.length+'</small></h2>'+regs.slice().reverse().map((r,i,arr)=>{
   const ant=arr[i+1], dif=ant?r.kg-ant.kg:null;
   return '<div class="linha-reg"><span><b>'+kgFmt(r.kg)+' kg</b> <small>· '+fmt(deIso(r.data))+(dif!==null?' · '+(dif>0?'+':'')+kgFmt(dif)+' kg':'')+'</small></span><button data-rmpeso="'+esc(r.data)+'" aria-label="Apagar registro de '+fmt(deIso(r.data))+'">×</button></div>';
  }).join('')+'</section>';
 }
 h+='<p class="aviso">Este treino não substitui a orientação de um profissional de educação física.</p>';
 return h;
}
function desenharGrafico(){
 const svg=$('chart'); if(!svg) return;
 const pf=S.perfil, regs=regsOrd(pf), meta=S.corpo[pf].meta===''?null:+S.corpo[pf].meta;
 const W=svg.clientWidth||320, H=200, pl=40, pr=12, pt=16, pb=26;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 if(!regs.length){svg.innerHTML='';return}
 const pts=regs.map(r=>({t:deIso(r.data).getTime(),kg:r.kg}));
 const vals=pts.map(p=>p.kg).concat(meta!==null?[meta]:[]);
 const kmin=Math.floor(Math.min(...vals)-1), kmax=Math.ceil(Math.max(...vals)+1);
 const t0=pts[0].t, t1=Math.max(t0+diaMs,pts[pts.length-1].t);
 const x=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr), y=k=>pt+(kmax-k)/(kmax-kmin)*(H-pt-pb);
 let g='';
 for(let i=0;i<=3;i++){const k=kmin+(kmax-kmin)*i/3;g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(k)+'" y2="'+y(k)+'" stroke="var(--line)"/><text x="'+(pl-6)+'" y="'+(y(k)+4)+'" text-anchor="end" font-size="11" fill="var(--muted)">'+Math.round(k)+'</text>'}
 if(meta!==null) g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(meta)+'" y2="'+y(meta)+'" stroke="var(--green)" stroke-width="2" stroke-dasharray="6 5"/><text x="'+(W-pr)+'" y="'+(y(meta)-6)+'" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--green)">Meta '+kgFmt(meta)+' kg</text>';
 g+='<path d="'+pts.map((p,i)=>(i?'L':'M')+x(p.t).toFixed(1)+' '+y(p.kg).toFixed(1)).join(' ')+'" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
 pts.forEach(p=>{g+='<circle cx="'+x(p.t)+'" cy="'+y(p.kg)+'" r="4.5" fill="var(--card)" stroke="var(--brand)" stroke-width="2.5"/>'});
 g+='<text x="'+pl+'" y="'+(H-6)+'" font-size="11" fill="var(--muted)">'+fmtCurto(new Date(pts[0].t))+'</text><text x="'+(W-pr)+'" y="'+(H-6)+'" font-size="11" text-anchor="end" fill="var(--muted)">'+fmtCurto(new Date(pts[pts.length-1].t))+'</text>';
 svg.innerHTML=g;
}
const roGrafico = new ResizeObserver(desenharGrafico);

function telaExercicios(){
 const termo=S.busca.trim().toLowerCase();
 let h='<div class="busca"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--muted)"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><input id="busca" type="search" placeholder="Buscar exercício" value="'+esc(S.busca)+'" aria-label="Buscar exercício"></div>';
 if(!termo) h+='<div class="chips">'+Object.keys(GRUPOS).map(g=>'<button class="chip'+(S.grupoLib===g?' on':'')+'" data-grp="'+g+'">'+GRUPOS[g].n+'</button>').join('')+'</div>';
 const lista=Object.values(LIB).filter(e=>termo?(e.nome+' '+e.enfase+' '+GRUPOS[e.grupo].n).toLowerCase().includes(termo):e.grupo===S.grupoLib);
 if(!termo) h+='<section class="card guia"><h2>'+GRUPOS[S.grupoLib].n+' <small>ênfases</small></h2><p>'+GRUPOS[S.grupoLib].g+'</p></section>';
 h+='<section class="card"><h2>'+(termo?'Resultados':'Exercícios')+' <small>'+lista.length+'</small></h2>';
 if(!lista.length) h+='<div class="vazio">Nenhum exercício encontrado.</div>';
 [...new Set(lista.map(e=>e.enfase))].forEach(en=>{
  h+='<div class="grp">Ênfase: '+esc(en)+'</div>';
  lista.filter(e=>e.enfase===en).forEach(e=>{h+='<button class="ex" data-ex="'+e.id+'">'+gi(e.grupo)+'<span class="tx"><b>'+esc(e.nome)+(bloqueado(S.perfil,e.id)?' <span class="tag novo">evitar para '+PROG[S.perfil].nome+'</span>':'')+'</b><small>'+(e.tipo==='C'?'Composto':'Isolado')+' · '+esc(e.dica)+'</small></span></button>'});
 });
 h+='</section>';
 h+='<section class="card guia"><h2>Como os treinos são gerados</h2>'+
  '<ul><li><b>Limites:</b> no máximo 6 exercícios por treino e 60 minutos no total, contando o cardio. O cardio e a corrida se ajustam ao tempo que sobra.</li>'+
  '<li><b>Descanso:</b> 60 segundos entre as séries, para os dois.</li>'+
  '<li><b>Thales, ganho de massa:</b> compostos com 6 a 10 repetições e isolados com 10 a 15. Mais volume para peito superior e médio (cerca de 13 séries por ciclo), bíceps e tríceps (cerca de 12 cada).</li>'+
  '<li><b>Thales, corrida:</b> meta de 2,5 km em 12 min (12,5 km/h). No final dos treinos A, B e D: tiros de 400 m no ritmo da meta, corrida em ritmo e corrida leve. Bloco de 4 semanas que se repete, com 15 a 22 minutos por dia para caber nos 60; na 4ª semana o volume cai e o treino D tem o teste de 12 minutos. As velocidades se ajustam ao último teste. O treino C, de pernas, fica sem corrida.</li>'+
  '<li><b>Bruna, emagrecer e ganhar massa:</b> 8 a 15 repetições, glúteo com cerca de 19 séries por ciclo em dois dias, cardio contínuo de cerca de 20 min em todo treino (sem tiros, sem corrida e sem remo) e caminhada no dia de descanso para completar a semana. Sem exercícios com carga apoiada nas costas ou nos ombros.</li>'+
  '<li><b>Esforço:</b> terminar cada série com 1 ou 2 repetições de sobra. Quando a carga ficar fácil para a faixa de repetições, aumente.</li>'+
  '<li><b>Troca a cada 3 meses:</b> em cada treino, pelo menos um exercício de cada grupo muda para outro da mesma ênfase, e o cardio muda de aparelho. Exercícios fixos não trocam.</li></ul>'+
  '<p class="nota">Base: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8449772">revisão sobre treino de força para ganho de massa (2021)</a> e <a href="https://acsm.org/wp-content/uploads/EIM_Obesity_Flyer_English.pdf">recomendações do ACSM para perda de peso</a>.</p></section>';
 h+='<p class="aviso">Este treino não substitui a orientação de um profissional de educação física.</p>';
 return h;
}

/* ================= Folhas ================= */
function abrir(t,html){$('sheet-t').textContent=t;$('sheet-c').innerHTML=html;$('ov').classList.add('on');$('sheet').classList.add('on');$('sheet').scrollTop=0}
function fechar(){$('ov').classList.remove('on');$('sheet').classList.remove('on')}

/* Exercício: com letra/idx é do treino (edita); sem, é da biblioteca (adiciona) */
function folhaEx(id,letra,idx){
 const e=LIB[id], pf=S.perfil, noTreino=letra!==undefined;
 const it=noTreino?diaAtual(pf,letra).itens[idx]:null;
 const fixo=S.fixos[pf].includes(id);
 let h='<p style="margin:0 0 4px;color:var(--muted)">'+GRUPOS[e.grupo].n+' · ênfase '+esc(e.enfase)+(noTreino?' · treino '+letra:'')+'</p>'+
  figuraEx(id)+
  '<p class="desc">'+esc(descricao(id))+'</p><div class="sug"><b>Como fazer</b>'+esc(e.dica)+'</div>';
 if(noTreino){
  h+='<div class="grp">Prescrição</div><div class="form-ex">'+
   '<div class="fld"><label for="ed-s">Séries</label><input class="inp" id="ed-s" inputmode="numeric" value="'+it.s+'"></div>'+
   '<div class="fld"><label for="ed-r">Repetições</label><input class="inp" id="ed-r" value="'+esc(it.r)+'"></div>'+
   '<div class="fld"><label for="ed-d">Descanso (s)</label><input class="inp" id="ed-d" inputmode="numeric" value="'+it.d+'"></div></div>'+
   '<button class="btn pri" id="bt-salvar-ex" data-letra="'+letra+'" data-idx="'+idx+'">Salvar prescrição</button>';
  const emUso=new Set(diaAtual(pf,letra).itens.map(i=>i.id));
  const alt=candidatos(id,emUso,pf);
  if(alt.length) h+='<div class="grp">Trocar por outro da mesma ênfase</div>'+alt.slice(0,5).map(a=>'<button class="ex" data-trocar="'+a+'" data-letra="'+letra+'" data-idx="'+idx+'">'+gi(LIB[a].grupo)+'<span class="tx"><b>'+esc(LIB[a].nome)+'</b><small>'+esc(LIB[a].enfase)+'</small></span><span class="sr" style="color:var(--acc-tx)">Usar</span></button>').join('');
  h+='<div class="btns"><button class="btn sec" id="bt-fixar" data-id="'+id+'">'+(fixo?'Liberar para a troca':'Fixar, não trocar')+'</button><button class="btn sec" id="bt-remover" data-letra="'+letra+'" data-idx="'+idx+'" style="color:var(--red)">Remover do treino</button></div>';
 } else {
  const em=LETRAS.filter(l=>diaAtual(pf,l).itens.some(i=>i.id===id));
  if(em.length) h+='<p class="nota">Já está no treino '+em.join(' e ')+' de '+PROG[pf].nome+'.</p>';
  if(bloqueado(pf,id)) h+='<div class="sug"><b>Fora do treino de '+PROG[pf].nome+'</b>Este exercício usa '+esc(MOTIVO_BLOQ[pf])+'.</div>';
  else h+='<div class="grp">Adicionar ao treino de '+PROG[pf].nome+'</div><div class="btns" style="grid-template-columns:repeat(4,minmax(0,1fr))">'+LETRAS.map(l=>'<button class="btn sec" data-addem="'+l+'" data-id="'+id+'"'+(em.includes(l)||diaAtual(pf,l).itens.length>=EX_MAX?' disabled':'')+'>'+l+'</button>').join('')+'</div><p class="nota">Cada treino tem no máximo '+EX_MAX+' exercícios. Os botões apagados já estão cheios ou já têm este exercício.</p>';
  if(fixo) h+='<button class="btn sec" id="bt-fixar" data-id="'+id+'" style="margin-top:10px">Liberar para a troca</button>';
 }
 abrir(e.nome,h);
}

function folhaAdicionar(letra){
 const pf=S.perfil, d=diaAtual(pf,letra), emUso=new Set(d.itens.map(i=>i.id));
 const grupos=Object.keys(GRUPOS);
 if(!S.grupoAdd) S.grupoAdd=LIB[d.itens[0]?.id]?.grupo||'peito';
 const cheio=d.itens.length>=EX_MAX;
 let h='<p style="margin:0 0 8px;color:var(--muted)">'+(cheio?'O treino '+letra+' já tem '+EX_MAX+' exercícios, o máximo. Para incluir outro, troque ou remova um exercício do treino.':'Escolha o grupo e toque no exercício para colocar no treino '+letra+' ('+d.itens.length+' de '+EX_MAX+').')+'</p>'+
  '<div class="chips">'+grupos.map(g=>'<button class="chip'+(S.grupoAdd===g?' on':'')+'" data-grpadd="'+g+'" data-letra="'+letra+'">'+GRUPOS[g].n+'</button>').join('')+'</div>';
 Object.values(LIB).filter(e=>e.grupo===S.grupoAdd).forEach(e=>{
  const ja=emUso.has(e.id), bl=bloqueado(pf,e.id), p=prescricaoPadrao(pf,e.id);
  h+='<button class="ex" data-addem="'+letra+'" data-id="'+e.id+'"'+(ja||bl||cheio?' disabled style="opacity:.5"':'')+'>'+gi(e.grupo)+'<span class="tx"><b>'+esc(e.nome)+'</b><small>'+esc(e.enfase)+(ja?' · já está no treino':'')+(bl?' · evitar: '+esc(MOTIVO_BLOQ[pf]):'')+'</small></span><span class="sr">'+p.s+' × '+p.r+'</span></button>';
 });
 abrir('Adicionar ao treino '+letra,h);
}

function folhaTroca(){
 const pf=S.perfil, q=trimestreAtual();
 let h='<p style="margin:0 0 10px;color:var(--muted)">Em '+fmt(proximaTroca())+', o treino de '+PROG[pf].nome+' muda assim:</p>';
 LETRAS.forEach(l=>{
  const a=montarDia(pf,l,q), b=montarDia(pf,l,q+1);
  const mud=b.itens.map((it,i)=>[a.itens[i].id,it.id]).filter(([x,y])=>x!==y);
  h+='<div class="bloco"><h4>Treino '+l+': '+esc(a.nome)+'</h4>'+
   (mud.length?mud.map(([x,y])=>'<p class="meta" style="margin:6px 0">'+esc(LIB[x].nome)+' → <b style="color:var(--text)">'+esc(LIB[y].nome)+'</b></p>').join(''):'<p class="meta">Sem mudança nos exercícios.</p>');
  if(a.cardio.t!=='CORRIDA'&&(a.cardio.modo!==b.cardio.modo||a.cardio.min!==b.cardio.min)) h+='<p class="meta" style="margin:6px 0">Cardio: '+esc(a.cardio.modo)+' '+a.cardio.min+' min → <b style="color:var(--text)">'+esc(b.cardio.modo)+' '+b.cardio.min+' min</b></p>';
  h+='</div>';
 });
 h+='<button class="btn pri" id="bt-simular" style="margin-top:12px">'+(S.simular?'Voltar ao treino atual':'Ver o app como ficará depois da troca')+'</button>';
 abrir('O que muda na próxima troca',h);
}

function folhaGerar(){
 abrir('Gerar a troca agora','<p style="margin:0 0 12px">A troca que estava marcada para '+fmt(proximaTroca())+' acontece hoje, para os dois perfis, e a próxima passa para '+fmt(addMeses(hoje,3))+'.</p><p class="nota" style="margin:0 0 14px">Edições que você fez continuam e servem de base para a troca. Exercícios fixos não mudam.</p>'+
  '<div class="btns"><button class="btn sec" id="bt-cancelar">Cancelar</button><button class="btn pri" id="bt-gerar-ok">Gerar agora</button></div>');
}

function folhaAjustes(){
 const pf=S.perfil, opcoes=['A','B','C','D','Descanso'];
 let h='<div class="fld"><label>Sequência dos treinos (vale para os dois)</label><div class="chips" style="flex-wrap:wrap">'+
  S.ciclo.map((l,i)=>'<button class="chip on" data-rmciclo="'+i+'" aria-label="Remover '+l+'">'+l+' ×</button>').join('')+'</div>'+
  '<div class="chips" style="flex-wrap:wrap;margin-top:8px">'+opcoes.map(o=>'<button class="chip add" data-addciclo="'+o+'">+ '+o+'</button>').join('')+'</div></div>'+
  '<div class="fld"><label>Hoje é o dia</label><div class="chips" style="flex-wrap:wrap">'+S.ciclo.map((l,i)=>'<button class="chip'+(i===posHoje()?' on':'')+'" data-hoje="'+i+'">'+(i+1)+'. '+l+'</button>').join('')+'</div><p class="nota" style="margin:6px 2px 0">Use se pulou um dia ou treinou fora da sequência.</p></div>'+
  '<div class="fld"><label for="aj-inicio">Início do treino atual (a troca é a cada 3 meses)</label><input class="inp" type="date" id="aj-inicio" value="'+S.inicio+'"></div>'+
  '<div class="fld"><label for="aj-restr">Lesões ou restrições de '+PROG[pf].nome+'</label><textarea class="inp" id="aj-restr" rows="2" placeholder="Nenhuma informada">'+esc(S.restricoes[pf])+'</textarea></div>'+
  blocoConexao()+'<p class="aviso">Treino Thales e Bruna, versão 1.1. Os dados ficam na sua planilha do Google.<br>Este treino não substitui a orientação de um profissional de educação física.</p>';
 abrir('Ajustes',h);
}

/* ================= Render e eventos ================= */
function render(){
 $('pf-thales').classList.toggle('on',S.perfil==='thales');$('pf-bruna').classList.toggle('on',S.perfil==='bruna');
 $('pf-thales').setAttribute('aria-selected',S.perfil==='thales');$('pf-bruna').setAttribute('aria-selected',S.perfil==='bruna');
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===S.aba));
 let html={treinos:telaTreinos,trocas:telaTrocas,evolucao:telaEvolucao,exercicios:telaExercicios}[S.aba]();
 if(S.simular) html='<p class="demo" style="background:var(--red-soft);color:var(--acc-tx)">Mostrando como fica depois da próxima troca. <button id="bt-voltar" style="text-decoration:underline;font-weight:700;color:inherit">Voltar</button></p>'+html;
 $('tela').innerHTML=html;
 roGrafico.disconnect(); if($('chart')){roGrafico.observe($('chart'));desenharGrafico();}
 lsSet(LS.ui,{perfil:S.perfil,aba:S.aba});
 if(!S.simular) verificarMudanca();
}
function copiarTreino(){
 const pf=S.perfil, d=diaAtual(pf,S.diaDiv);
 const txt='Treino '+d.letra+' - '+d.nome+' ('+PROG[pf].nome+')\n'+d.itens.map(i=>'- '+LIB[i.id].nome+': '+i.s+' x '+i.r+', descanso '+i.d+' s').join('\n')+'\n- Cardio: '+textoCardio(d.cardio);
 try{navigator.clipboard.writeText(txt).then(()=>toast('Treino copiado'),()=>toast('Não foi possível copiar aqui'))}catch(_){toast('Não foi possível copiar aqui')}
}

$('pf-thales').onclick=()=>{S.perfil='thales';S.grupoAdd=null;render()};
$('pf-bruna').onclick=()=>{S.perfil='bruna';S.grupoAdd=null;render()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{S.aba=b.dataset.tab;render();scrollTo(0,0)});
$('fab').onclick=()=>{if(S.simular)return toast('Saia da simulação para editar');S.grupoAdd=null;folhaAdicionar(S.diaDiv)};
$('bt-ajustes').onclick=folhaAjustes;
$('ov').onclick=fechar; $('sheet-x').onclick=fechar;
$('toast').addEventListener('click',e=>{if(e.target.id==='toast-acao'){$('toast').classList.remove('on');desfazerUltima()}});
addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});

$('tela').addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b) return;
 const pf=S.perfil;
 if(b.dataset.div){S.diaDiv=b.dataset.div;render();if(b.id==='bt-verhoje')$('card-dia')?.scrollIntoView?.({behavior:'smooth'});return}
 if(b.dataset.ex) return folhaEx(b.dataset.ex,b.dataset.letra,b.dataset.idx!==undefined?+b.dataset.idx:undefined);
 if(b.id==='bt-add'){if(S.simular)return toast('Saia da simulação para editar');S.grupoAdd=null;return folhaAdicionar(S.diaDiv)}
 if(b.id==='bt-restaurar'){if(S.simular)return toast('Saia da simulação para editar');desfazer={pf,letra:S.diaDiv,antes:JSON.stringify(S.custom[pf][S.diaDiv]||null)};delete S.custom[pf][S.diaDiv];render();return toast('Treino '+S.diaDiv+' voltou ao gerado','Desfazer')}
 if(b.id==='bt-copiar') return copiarTreino();
 if(b.id==='bt-vertroca') return folhaTroca();
 if(b.id==='bt-gerar') return folhaGerar();
 if(b.id==='bt-voltar'){S.simular=0;return render()}
 if(b.dataset.grp){S.grupoLib=b.dataset.grp;return render()}
 if(b.id==='bt-pesar'){
  const kg=parseFloat(String($('pz-kg').value).replace(',','.')), data=$('pz-data').value||isoLocal(hoje);
  if(!(kg>20&&kg<350)) return toast('Informe um peso válido em kg');
  const c=S.corpo[pf]; c.reg=c.reg.filter(r=>r.data!==data); c.reg.push({data,kg:Math.round(kg*10)/10});
  render(); return toast('Peso registrado');
 }
 if(b.id==='bt-teste'){
  const km=parseFloat(String($('ct-km').value).replace(',','.')), data=$('ct-data').value||isoLocal(hoje);
  if(!(km>0.5&&km<6)) return toast('Informe a distância em km, por exemplo 2,10');
  S.corrida.testes=S.corrida.testes.filter(x=>x.data!==data); S.corrida.testes.push({data,km:Math.round(km*100)/100});
  render(); return toast('Teste registrado. Velocidades atualizadas');
 }
 if(b.dataset.rmteste){if(S.corrida.testes.length<=1)return toast('Mantenha pelo menos um teste');S.corrida.testes=S.corrida.testes.filter(x=>x.data!==b.dataset.rmteste);render();return toast('Teste apagado')}
 if(b.dataset.rmpeso){const c=S.corpo[pf];c.reg=c.reg.filter(r=>r.data!==b.dataset.rmpeso);render();return toast('Registro apagado')}
});
$('tela').addEventListener('input',e=>{if(e.target.id==='busca'){S.busca=e.target.value;const pos=e.target.selectionStart;render();const i=$('busca');i.focus();try{i.setSelectionRange(pos,pos)}catch(_){}}});
$('tela').addEventListener('change',e=>{
 if(e.target.id==='pz-meta'){const v=String(e.target.value).trim(),kg=parseFloat(v.replace(',','.'));if(v===''){S.corpo[S.perfil].meta='';render();return}if(!(kg>20&&kg<350)){toast('Informe uma meta válida em kg');return}S.corpo[S.perfil].meta=Math.round(kg*10)/10;render();toast('Meta salva')}
});

$('sheet-c').addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b||b.disabled) return;
 const pf=S.perfil;
 if(b.id==='bt-salvar-ex'){
  const l=b.dataset.letra, i=+b.dataset.idx, s=parseInt($('ed-s').value,10), r=String($('ed-r').value).trim().slice(0,12), d=parseInt($('ed-d').value,10);
  if(!(s>=1&&s<=10)) return toast('Séries entre 1 e 10');
  if(!r) return toast('Informe as repetições, por exemplo 8-12');
  if(!(d>=0&&d<=600)) return toast('Descanso entre 0 e 600 segundos');
  const teste=diaAtual(pf,l).itens.map((x,k)=>k===i?{s,d}:{s:x.s,d:x.d});
  if(minutosMusculacao(teste)+CARDIO_MIN>TEMPO_MAX) return toast('Assim o treino passaria de 60 minutos com o cardio. Reduza séries ou descanso.');
  if(editar(pf,l,it=>{it[i].s=s;it[i].r=r;it[i].d=d})){fechar();render();toast('Prescrição salva','Desfazer')}
  return;
 }
 if(b.dataset.trocar){const l=b.dataset.letra,i=+b.dataset.idx,novo=b.dataset.trocar;if(editar(pf,l,it=>{it[i].id=novo})){fechar();render();toast('Trocado por '+LIB[novo].nome,'Desfazer')}return}
 if(b.id==='bt-remover'){const l=b.dataset.letra,i=+b.dataset.idx;if(editar(pf,l,it=>{it.splice(i,1)})){fechar();render();toast('Exercício removido','Desfazer')}return}
 if(b.dataset.addem){const l=b.dataset.addem,id=b.dataset.id,p=prescricaoPadrao(pf,id);if(bloqueado(pf,id))return toast('Exercício fora do treino de '+PROG[pf].nome);
  const atual=diaAtual(pf,l).itens;
  if(atual.length>=EX_MAX) return toast('O treino '+l+' já tem '+EX_MAX+' exercícios. Troque ou remova um antes.');
  if(minutosMusculacao(atual.concat([{s:p.s,d:p.d}]))+CARDIO_MIN>TEMPO_MAX) return toast('Esse exercício faria o treino '+l+' passar de 60 minutos.');
  if(editar(pf,l,it=>{
   const g=LIB[id].grupo; let pos=-1; it.forEach((x,k)=>{if(LIB[x.id].grupo===g)pos=k});
   it.splice(pos>=0?pos+1:it.length,0,{id,s:p.s,r:p.r,d:p.d});
  })){S.diaDiv=l;fechar();S.aba='treinos';render();toast(LIB[id].nome+' no treino '+l,'Desfazer')}
  return;
 }
 if(b.dataset.grpadd){S.grupoAdd=b.dataset.grpadd;return folhaAdicionar(b.dataset.letra)}
 if(b.dataset.figlado){const f=$('fig-ex');if(f&&LIB[b.dataset.id])f.innerHTML=figuraPainel(b.dataset.id,b.dataset.figlado==='c'?'c':'f');return}
 if(b.id==='bt-fixar'){const id=b.dataset.id,f=S.fixos[pf],i=f.indexOf(id);if(i>=0)f.splice(i,1);else f.push(id);fechar();render();return toast(i>=0?'Exercício liberado para a troca':'Exercício fixado: não entra na troca')}
 if(b.id==='bt-simular'){S.simular=S.simular?0:1;fechar();render();return toast(S.simular?'Mostrando o treino depois da troca':'De volta ao treino atual')}
 if(b.id==='bt-cancelar') return fechar();
 if(b.id==='bt-sync'){fechar();if(lsGet(LS.pend))salvarAgora();else carregar();return toast('Sincronizando')}
 if(b.id==='bt-trocar-cx'){fechar();return telaConectar()}
 if(b.id==='bt-desconectar'){if(b.dataset.armado)return desconectar();b.dataset.armado='1';b.textContent='Toque de novo para desconectar';b.classList.add('armed');return}
 if(b.id==='bt-gerar-ok'){const q=trimestreAtual()-S.simular;S.simular=0;S.inicio=isoLocal(hoje);S.extra=q+1;fechar();render();return toast('Troca gerada. Próxima em '+fmt(proximaTroca()))}
 if(b.dataset.hoje!==undefined){const i=+b.dataset.hoje;S.ancora=isoLocal(atras(i));render();return folhaAjustes()}
 if(b.dataset.rmciclo!==undefined){if(S.ciclo.length<=1)return toast('A sequência precisa de pelo menos um dia');S.ciclo.splice(+b.dataset.rmciclo,1);render();return folhaAjustes()}
 if(b.dataset.addciclo){S.ciclo.push(b.dataset.addciclo);render();return folhaAjustes()}
});
$('sheet-c').addEventListener('change',e=>{
 if(e.target.id==='aj-inicio'&&e.target.value){S.inicio=e.target.value;S.extra=0;render()}
 if(e.target.id==='aj-restr'){S.restricoes[S.perfil]=e.target.value;render()}
});


/* ================= Conexão com a planilha (Apps Script) =================
   O estado dos treinos fica na planilha do Google. O app guarda uma cópia no aparelho
   para abrir sem internet, e envia as mudanças quando a conexão volta. */
const P_KEYS = ['ciclo','ancora','inicio','extra','restricoes','fixos','custom','corpo','corrida'];
const LS = {cfg:'treino-config', cache:'treino-cache', pend:'treino-pendente', ui:'treino-ui'};
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(_) { return null; } };
const lsSet = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(_) {} };
const lsDel = k => { try { localStorage.removeItem(k); } catch(_) {} };
const URL_OK = /^https:\/\/script\.google\.com\/(?:a\/macros\/[A-Za-z0-9.-]+|macros)\/s\/[A-Za-z0-9_-]{20,}\/exec$/;
const CHAVE_OK = /^[a-f0-9]{64}$/;
let CFG = lsGet(LS.cfg), versao = 0, ultimoSalvo = '', tSalvar = null, salvando = false, ultimaSync = null, iniciado = false;

function estadoPersistido(){ const o = {}; P_KEYS.forEach(k => { o[k] = S[k]; }); return JSON.parse(JSON.stringify(o)); }
const ehData = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
function normalizar(){
 const hj = isoLocal(hoje), PFS = ['thales','bruna'];
 if(!Array.isArray(S.ciclo) || !S.ciclo.length) S.ciclo = ['A','B','Descanso','C','D'];
 S.ciclo = S.ciclo.filter(x => ['A','B','C','D','Descanso'].includes(x)); if(!S.ciclo.length) S.ciclo = ['A','B','Descanso','C','D'];
 if(!ehData(S.ancora)) S.ancora = hj;
 if(!ehData(S.inicio)) S.inicio = hj;
 S.extra = Number.isInteger(S.extra) && S.extra >= 0 ? S.extra : 0;
 S.restricoes = S.restricoes || {}; S.fixos = S.fixos || {}; S.custom = S.custom || {}; S.corpo = S.corpo || {};
 PFS.forEach(pf => {
  if(typeof S.restricoes[pf] !== 'string') S.restricoes[pf] = '';
  if(!Array.isArray(S.fixos[pf])) S.fixos[pf] = [];
  S.fixos[pf] = S.fixos[pf].filter(id => LIB[id]);
  if(!S.custom[pf] || typeof S.custom[pf] !== 'object') S.custom[pf] = {};
  LETRAS.forEach(l => { const c = S.custom[pf][l]; if(c && (!Array.isArray(c.itens) || !c.itens.every(i => LIB[i.id]))) delete S.custom[pf][l]; });
  LETRAS.forEach(l => { const c = S.custom[pf][l]; if(c && c.itens.length > EX_MAX) c.itens = c.itens.slice(0, EX_MAX); });
  if(!S.corpo[pf]) S.corpo[pf] = {meta:'', reg:[]};
  if(!Array.isArray(S.corpo[pf].reg)) S.corpo[pf].reg = [];
 });
 if(!S.corrida || !Array.isArray(S.corrida.testes) || !S.corrida.testes.length) S.corrida = {inicio:hj, meta:2.5, testes:[{data:hj, km:2.0}]};
 if(!ehData(S.corrida.inicio)) S.corrida.inicio = hj;
 if(!(S.corrida.meta > 0)) S.corrida.meta = 2.5;
}
function aplicarEstado(e){ if(e && typeof e === 'object') P_KEYS.forEach(k => { if(e[k] !== undefined) S[k] = e[k]; }); normalizar(); }

async function api(acao, extra, cfg){
 const c = cfg || CFG;
 const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 25000);
 let txt;
 try {
  const r = await fetch(c.url, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(Object.assign({chave:c.chave, acao}, extra||{})), redirect:'follow', cache:'no-store', signal:ctl.signal});
  txt = await r.text();
 } catch(e) { const err = new Error('Sem conexão com a planilha'); err.rede = true; throw err; }
 finally { clearTimeout(t); }
 let j; try { j = JSON.parse(txt); } catch(_) { const err = new Error('Resposta inesperada do Apps Script. Confira se a implantação está como "Qualquer pessoa" e se o link termina em /exec.'); throw err; }
 if(!j.ok){ const err = new Error(j.erro || 'Erro no Apps Script'); err.conflito = !!j.conflito; err.chave = !!j.chaveInvalida; err.estado = j.estado; err.versao = j.versao; throw err; }
 return j;
}

/* Resumo legível para a aba TREINO_ATUAL da planilha */
function resumoTreinos(){
 const rows = [];
 ['thales','bruna'].forEach(pf => LETRAS.forEach(l => {
  const d = diaAtual(pf, l);
  d.itens.forEach((it,i) => { const e = LIB[it.id]; rows.push([PROG[pf].nome, l, d.nome, i+1, e.nome, GRUPOS[e.grupo].n, e.enfase, it.s, String(it.r), it.d]); });
  rows.push([PROG[pf].nome, l, d.nome, d.itens.length+1, d.cardio.t==='CORRIDA'?'Corrida':'Cardio', '', '', '', '', textoCardio(d.cardio)]);
 }));
 return rows;
}

function mostrarSync(tipo, msg){
 const e = $('sync'); if(!e) return;
 const txt = {salvando:'Salvando na planilha…', pendente:'Alteração ainda não salva na planilha', offline:'Sem conexão: as mudanças ficam no aparelho e vão para a planilha quando a internet voltar', erro:msg||'Não foi possível salvar'}[tipo];
 if(tipo === 'ok' || !txt){ e.hidden = true; return; }
 e.textContent = msg || txt; e.className = 'sync ' + tipo; e.hidden = false;
}
function verificarMudanca(){
 if(!iniciado) return;
 const j = JSON.stringify(estadoPersistido());
 if(j === ultimoSalvo) return;
 ultimoSalvo = j;
 lsSet(LS.cache, {estado:JSON.parse(j), versao}); lsSet(LS.pend, true);
 mostrarSync('pendente'); clearTimeout(tSalvar); tSalvar = setTimeout(salvarAgora, 700);
}
async function salvarAgora(){
 if(!CFG || !lsGet(LS.pend)) return;
 if(salvando){ clearTimeout(tSalvar); tSalvar = setTimeout(salvarAgora, 900); return; }
 salvando = true; mostrarSync('salvando');
 const enviado = JSON.stringify(estadoPersistido());
 try {
  const r = await api('salvar', {estado:JSON.parse(enviado), versao, resumo:resumoTreinos()});
  versao = r.versao; ultimaSync = new Date();
  if(JSON.stringify(estadoPersistido()) === enviado){ lsDel(LS.pend); mostrarSync('ok'); }
  else { clearTimeout(tSalvar); tSalvar = setTimeout(salvarAgora, 300); }
  lsSet(LS.cache, {estado:estadoPersistido(), versao});
 } catch(err) {
  if(err.conflito){
   aplicarEstado(err.estado); versao = err.versao|0; ultimoSalvo = JSON.stringify(estadoPersistido());
   lsSet(LS.cache, {estado:estadoPersistido(), versao}); lsDel(LS.pend); render(); mostrarSync('ok');
   toast('Outro aparelho mudou os treinos. Carreguei a versão mais nova; refaça a última alteração.');
  } else if(err.chave) mostrarSync('erro', 'A planilha recusou a chave. Confira em Ajustes > Trocar link ou chave.');
  else if(err.rede) mostrarSync('offline');
  else mostrarSync('erro', err.message);
 } finally { salvando = false; }
}
async function carregar(){
 if(!CFG) return;
 try {
  const r = await api('ler');
  if(lsGet(LS.pend)){
   if((r.versao|0) === versao){ salvarAgora(); return; }
   toast('Havia mudanças neste aparelho que não chegaram à planilha, e outro aparelho salvou antes. Mantive a versão da planilha.');
  }
  aplicarEstado(r.estado); versao = r.versao|0; ultimoSalvo = JSON.stringify(estadoPersistido());
  lsSet(LS.cache, {estado:estadoPersistido(), versao}); lsDel(LS.pend); ultimaSync = new Date();
  render(); mostrarSync('ok');
 } catch(err) {
  if(err.chave) mostrarSync('erro', 'A planilha recusou a chave. Confira em Ajustes > Trocar link ou chave.');
  else if(err.rede) mostrarSync(lsGet(LS.pend) ? 'offline' : 'ok');
  else mostrarSync('erro', err.message);
 }
}

/* Tela de conexão (primeiro uso ou troca de link/chave) */
function telaConectar(){
 $('app').hidden = true; $('nav').hidden = true; $('conectar').hidden = false;
 $('cx-url').value = CFG && CFG.url ? CFG.url : ''; $('cx-chave').value = ''; $('cx-msg').textContent = '';
}
function mostrarApp(){ $('conectar').hidden = true; $('app').hidden = false; $('nav').hidden = false; }
async function conectar(){
 const url = String($('cx-url').value).trim(), chave = String($('cx-chave').value).trim().toLowerCase();
 const msg = $('cx-msg');
 if(!URL_OK.test(url)){ msg.textContent = 'O link precisa ser o do App da Web, começando com https://script.google.com e terminando em /exec.'; return; }
 if(!CHAVE_OK.test(chave)){ msg.textContent = 'A chave tem 64 letras e números (de 0 a 9 e de a a f).'; return; }
 const bt = $('cx-ok'); bt.disabled = true; msg.textContent = 'Conectando…';
 try {
  const r = await api('ler', null, {url, chave});
  CFG = {url, chave}; lsSet(LS.cfg, CFG);
  aplicarEstado(r.estado); versao = r.versao|0; ultimoSalvo = JSON.stringify(estadoPersistido());
  lsSet(LS.cache, {estado:estadoPersistido(), versao}); lsDel(LS.pend); ultimaSync = new Date();
  iniciado = true; mostrarApp(); render(); toast('Conectado à planilha');
 } catch(err) {
  msg.textContent = err.chave ? 'Chave inválida. Rode mostrarChave no Apps Script e copie de novo.' : err.message;
 } finally { bt.disabled = false; }
}
function desconectar(){
 [LS.cfg, LS.cache, LS.pend].forEach(lsDel);
 CFG = null; versao = 0; iniciado = false; fechar(); telaConectar(); toast('Aparelho desconectado');
}
function blocoConexao(){
 const hora = ultimaSync ? ultimaSync.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}) : null;
 return '<div class="fld"><label>Este aparelho</label><p class="nota" style="margin:0 2px 8px">'+(lsGet(LS.pend)?'Há mudanças esperando para ir à planilha.':hora?'Sincronizado com a planilha às '+hora+'.':'Conectado à planilha.')+'</p>'+
  '<div class="btns"><button class="btn sec" id="bt-sync">Sincronizar agora</button><button class="btn sec" id="bt-trocar-cx">Trocar link ou chave</button></div>'+
  '<button class="btn del" id="bt-desconectar" style="margin-top:10px;color:var(--red)">Desconectar este aparelho</button></div>';
}

/* ================= Início ================= */
$('cx-ok').onclick=conectar;
$('cx-form').addEventListener('submit',e=>{e.preventDefault();conectar()});
function boot(){
 const ui=lsGet(LS.ui);
 if(ui){S.perfil=ui.perfil==='bruna'?'bruna':'thales';if(['treinos','trocas','evolucao','exercicios'].includes(ui.aba))S.aba=ui.aba;}
 if(!CFG||!URL_OK.test(CFG.url||'')||!CHAVE_OK.test(CFG.chave||'')){CFG=null;normalizar();telaConectar();return}
 const c=lsGet(LS.cache);
 if(c&&c.estado){aplicarEstado(c.estado);versao=c.versao|0}else normalizar();
 ultimoSalvo=JSON.stringify(estadoPersistido());
 iniciado=true; mostrarApp(); render();
 if(lsGet(LS.pend)) mostrarSync('pendente');
 carregar();
}
setInterval(()=>{if(CFG&&lsGet(LS.pend))salvarAgora()},30000);
addEventListener('online',()=>{if(!CFG)return;lsGet(LS.pend)?salvarAgora():carregar()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&CFG&&iniciado){lsGet(LS.pend)?salvarAgora():carregar()}});
if('serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
boot();
}
