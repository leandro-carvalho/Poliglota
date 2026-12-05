// ===================================================================
//  CONTEÚDO DO CURSO  —  cada lição tem introdução + passos.
//  Campos de cada passo:
//    charlotte  : o que a Charlotte fala (fr) e tradução (pt)
//    task       : instrução para o aluno (PT)
//    expect     : frases aceitas em francês (normalizadas no app)
//    correctionFr / correctionPt : correção/ensino mostrada quando errar
//    reactOk / reactAlmost / reactWrong : reações da Charlotte
//  Para ampliar o curso, basta adicionar objetos a este array.
// ===================================================================
const COURSE = [
  {
    title: "1 · Saudações e apresentações",
    objective: "Aprenda a se apresentar e cumprimentar como um francês.",
    intro: {
      fr: "Bonjour ! Je m'appelle Charlotte. Enchantée de faire ta connaissance. Et toi, comment tu t'appelles ?",
      pt: "Olá! Eu sou a Charlotte. Encantada em te conhecer. E você, como se chama?"
    },
    steps: [
      {
        charlotte: { fr: "Salut ! Dis-moi, comment t'appelles-tu ?", pt: "Oi! Me diz, como você se chama?" },
        task: "Responda: « Je m'appelle [seu nome]. » (Eu me chamo...)",
        expect: ["je m appelle", "mon nom est", "je suis"],
        correctionFr: "Je m'appelle [votre nom].",
        correctionPt: "'appeler' = chamar. 'Je m'appelle' = eu me chamo. 'Mon nom est' = meu nome é.",
        reactOk: { fr: "Très bien ! Enchantée de faire ta connaissance.", pt: "Muito bem! Encantada em te conhecer." },
        reactAlmost: { fr: "Presque ! Dis plutôt : « Je m'appelle ... ».", pt: "Quase! Diga antes: 'Je m'appelle ...'." },
        reactWrong: { fr: "Pas tout à fait. Essaie : « Je m'appelle ... ».", pt: "Não exatamente. Tente: 'Je m'appelle ...'." }
      },
      {
        charlotte: { fr: "Comment ça va aujourd'hui ?", pt: "Como você está hoje?" },
        task: "Responda: « Ça va bien, merci. » (Estou bem, obrigado/a.)",
        expect: ["ca va bien", "je vais bien", "ca va"],
        correctionFr: "Ça va bien, merci. Et toi ?",
        correctionPt: "'Ça va' = vai (está) indo. 'bien' = bem. 'merci' = obrigado/a.",
        reactOk: { fr: "Super ! Moi aussi, ça va très bien.", pt: "Legal! Eu também estou muito bem." },
        reactAlmost: { fr: "Presque ! On dit : « Ça va bien, merci. ».", pt: "Quase! Dizemos: 'Ça va bien, merci.'" },
        reactWrong: { fr: "Essaie : « Ça va bien, merci. ».", pt: "Tente: 'Ça va bien, merci.'" }
      },
      {
        charlotte: { fr: "D'où viens-tu ?", pt: "De onde você vem?" },
        task: "Responda: « Je viens du Brésil. » (Venho do Brasil.)",
        expect: ["je viens du bresil", "je viens du brasil", "je suis du bresil"],
        correctionFr: "Je viens du Brésil.",
        correctionPt: "'venir' = vir. 'Je viens de...' = venho de... 'du' = de + o.",
        reactOk: { fr: "Ah, le Brésil ! J'adore. Et tu habites où ?", pt: "Ah, o Brasil! Adoro. E você mora onde?" },
        reactAlmost: { fr: "Presque ! « Je viens du Brésil. ».", pt: "Quase! 'Je viens du Brésil.'" },
        reactWrong: { fr: "Dis : « Je viens du Brésil. ».", pt: "Diga: 'Je viens du Brésil.'" }
      },
      {
        charlotte: { fr: "Au revoir ! À bientôt, d'accord ?", pt: "Tchau! Até logo, combinado?" },
        task: "Responda: « Au revoir, à bientôt ! » (Tchau, até breve!)",
        expect: ["au revoir", "a bientot", "a revoir"],
        correctionFr: "Au revoir, à bientôt !",
        correctionPt: "'Au revoir' = até a vista (tchau). 'à bientôt' = até breve.",
        reactOk: { fr: "À bientôt ! Tu parles déjà très bien.", pt: "Até breve! Você já fala muito bem." },
        reactAlmost: { fr: "Presque ! « Au revoir, à bientôt ! ».", pt: "Quase! 'Au revoir, à bientôt!'" },
        reactWrong: { fr: "Dis : « Au revoir, à bientôt ! ».", pt: "Diga: 'Au revoir, à bientôt!'" }
      }
    ]
  },
  {
    title: "2 · No café",
    objective: "Peça um café e algo para comer em francês.",
    intro: {
      fr: "Bonjour ! Bienvenue au café. Qu'est-ce que tu veux boire ?",
      pt: "Olá! Bem-vindo ao café. O que você quer beber?"
    },
    steps: [
      {
        charlotte: { fr: "Qu'est-ce que tu veux boire ?", pt: "O que você quer beber?" },
        task: "Peça: « Un café, s'il te plaît. » (Um café, por favor.)",
        expect: ["un cafe", "un cafe s il te plait", "je voudrais un cafe"],
        correctionFr: "Un café, s'il te plaît.",
        correctionPt: "'un' = um. 'café' = café. 's'il te plaît' = por favor.",
        reactOk: { fr: "Très bien ! Un café, tout de suite.", pt: "Muito bem! Um café já mesmo." },
        reactAlmost: { fr: "Presque ! « Un café, s'il te plaît. ».", pt: "Quase! 'Un café, s'il te plaît.'" },
        reactWrong: { fr: "Dis : « Un café, s'il te plaît. ».", pt: "Diga: 'Un café, s'il te plaît.'" }
      },
      {
        charlotte: { fr: "Tu veux un croissant aussi ?", pt: "Você quer um croissant também?" },
        task: "Responda sim: « Oui, un croissant, merci. » (Sim, um croissant, obrigado/a.)",
        expect: ["oui", "oui un croissant", "yes"],
        correctionFr: "Oui, un croissant, merci.",
        correctionPt: "'oui' = sim. 'croissant' = croissant. 'merci' = obrigado/a.",
        reactOk: { fr: "Parfait ! Un café et un croissant.", pt: "Perfeito! Um café e um croissant." },
        reactAlmost: { fr: "Presque ! « Oui, un croissant, merci. ».", pt: "Quase! 'Oui, un croissant, merci.'" },
        reactWrong: { fr: "Dis : « Oui, un croissant, merci. ».", pt: "Diga: 'Oui, un croissant, merci.'" }
      },
      {
        charlotte: { fr: "C'est combien ?", pt: "Quanto é?", },
        task: "Pergunte o preço: « Combien ça coûte ? » (Quanto custa?)",
        expect: ["combien", "c est combien", "ca coute combien"],
        correctionFr: "Combien ça coûte ?",
        correctionPt: "'combien' = quanto. 'coûter' = custar.",
        reactOk: { fr: "Ça fait trois euros, s'il te plaît.", pt: "São três euros, por favor." },
        reactAlmost: { fr: "Presque ! « Combien ça coûte ? ».", pt: "Quase! 'Combien ça coûte?'" },
        reactWrong: { fr: "Dis : « Combien ça coûte ? ».", pt: "Diga: 'Combien ça coûte?'" }
      },
      {
        charlotte: { fr: "Merci beaucoup ! À la prochaine.", pt: "Muito obrigado! Até a próxima." },
        task: "Responda: « Merci, au revoir ! » (Obrigado, tchau!)",
        expect: ["merci", "merci au revoir", "au revoir"],
        correctionFr: "Merci, au revoir !",
        correctionPt: "'merci' = obrigado/a. 'beaucoup' = muito.",
        reactOk: { fr: "Merci à toi ! Bonne journée.", pt: "Obrigada a você! Bom dia." },
        reactAlmost: { fr: "Presque ! « Merci, au revoir ! ».", pt: "Quase! 'Merci, au revoir!'" },
        reactWrong: { fr: "Dis : « Merci, au revoir ! ».", pt: "Diga: 'Merci, au revoir!'" }
      }
    ]
  },
  {
    title: "3 · Pedir direções",
    objective: "Pergunte como chegar a um lugar.",
    intro: {
      fr: "Salut ! Tu es perdu(e) ? Je peux t'aider. Où veux-tu aller ?",
      pt: "Oi! Você está perdido(a)? Posso ajudar. Onde quer ir?"
    },
    steps: [
      {
        charlotte: { fr: "Où veux-tu aller ?", pt: "Onde você quer ir?" },
        task: "Diga: « Je cherche la gare. » (Procuro a estação.)",
        expect: ["je cherche la gare", "la gare", "je vais a la gare"],
        correctionFr: "Je cherche la gare.",
        correctionPt: "'chercher' = procurar. 'la gare' = a estação (de trem).",
        reactOk: { fr: "La gare ? C'est tout droit.", pt: "A estação? É reto ali." },
        reactAlmost: { fr: "Presque ! « Je cherche la gare. ».", pt: "Quase! 'Je cherche la gare.'" },
        reactWrong: { fr: "Dis : « Je cherche la gare. ».", pt: "Diga: 'Je cherche la gare.'" }
      },
      {
        charlotte: { fr: "C'est loin d'ici ?", pt: "Fica longe daqui?" },
        task: "Responda: « Non, c'est près d'ici. » (Não, fica perto daqui.)",
        expect: ["non c est pres", "pres d ici", "c est pres"],
        correctionFr: "Non, c'est près d'ici.",
        correctionPt: "'près' = perto. 'loin' = longe. 'd'ici' = daqui.",
        reactOk: { fr: "D'accord, alors c'est à cinq minutes.", pt: "Certo, então fica a cinco minutos." },
        reactAlmost: { fr: "Presque ! « Non, c'est près d'ici. ».", pt: "Quase! 'Non, c'est près d'ici.'" },
        reactWrong: { fr: "Dis : « Non, c'est près d'ici. ».", pt: "Diga: 'Non, c'est près d'ici.'" }
      },
      {
        charlotte: { fr: "À gauche ou à droite ?", pt: "À esquerda ou à direita?" },
        task: "Diga: « Tourne à gauche. » (Vire à esquerda.)",
        expect: ["tourne a gauche", "a gauche", "gauche"],
        correctionFr: "Tourne à gauche.",
        correctionPt: "'tourner' = virar. 'gauche' = esquerda. 'droite' = direita.",
        reactOk: { fr: "D'accord, après la rue, tu es arrivé !", pt: "Certo, depois da rua, você chegou!" },
        reactAlmost: { fr: "Presque ! « Tourne à gauche. ».", pt: "Quase! 'Tourne à gauche.'" },
        reactWrong: { fr: "Dis : « Tourne à gauche. ».", pt: "Diga: 'Tourne à gauche.'" }
      },
      {
        charlotte: { fr: "Tu as compris ?", pt: "Você entendeu?" },
        task: "Responda: « Oui, j'ai compris, merci. » (Sim, entendi, obrigado/a.)",
        expect: ["oui j ai compris", "j ai compris", "oui merci"],
        correctionFr: "Oui, j'ai compris, merci.",
        correctionPt: "'comprendre' = entender. 'j'ai compris' = eu entendi.",
        reactOk: { fr: "Parfait ! Bonne route.", pt: "Perfeito! Boa viagem." },
        reactAlmost: { fr: "Presque ! « Oui, j'ai compris, merci. ».", pt: "Quase! 'Oui, j'ai compris, merci.'" },
        reactWrong: { fr: "Dis : « Oui, j'ai compris, merci. ».", pt: "Diga: 'Oui, j'ai compris, merci.'" }
      }
    ]
  },
  {
    title: "4 · Conversa casual (hobbies)",
    objective: "Fale sobre o que você gosta de fazer.",
    intro: {
      fr: "Coucou ! On se détend un peu ? Dis-moi, qu'est-ce que tu aimes faire ?",
      pt: "Oi! Vamos relaxar um pouco? Me diz, o que você gosta de fazer?"
    },
    steps: [
      {
        charlotte: { fr: "Qu'est-ce que tu aimes faire ?", pt: "O que você gosta de fazer?" },
        task: "Diga: « J'aime écouter de la musique. » (Gosto de ouvir música.)",
        expect: ["j aime ecouter", "j aime la musique", "j aime"],
        correctionFr: "J'aime écouter de la musique.",
        correctionPt: "'aimer' = gostar. 'écouter' = ouvir. 'la musique' = a música.",
        reactOk: { fr: "Oh, la musique ! Moi aussi j'adore ça.", pt: "Oh, música! Eu também adoro." },
        reactAlmost: { fr: "Presque ! « J'aime écouter de la musique. ».", pt: "Quase! 'J'aime écouter de la musique.'" },
        reactWrong: { fr: "Dis : « J'aime écouter de la musique. ».", pt: "Diga: 'J'aime écouter de la musique.'" }
      },
      {
        charlotte: { fr: "Tu fais du sport ?", pt: "Você pratica esporte?" },
        task: "Responda: « Oui, je fais du football. » (Sim, jogo futebol.)",
        expect: ["oui je fais", "je fais du football", "oui"],
        correctionFr: "Oui, je fais du football.",
        correctionPt: "'faire' = fazer. 'je fais du...' = eu faço... (esporte).",
        reactOk: { fr: "Le football ! Très populaire au Brésil.", pt: "Futebol! Muito popular no Brasil." },
        reactAlmost: { fr: "Presque ! « Oui, je fais du football. ».", pt: "Quase! 'Oui, je fais du football.'" },
        reactWrong: { fr: "Dis : « Oui, je fais du football. ».", pt: "Diga: 'Oui, je fais du football.'" }
      },
      {
        charlotte: { fr: "Quel est ton film préféré ?", pt: "Qual é o seu filme preferido?" },
        task: "Responda: « J'adore les comédies. » (Adoro comédias.)",
        expect: ["j adore", "les comedies", "j aime les films"],
        correctionFr: "J'adore les comédies.",
        correctionPt: "'adorer' = adorar. 'la comédie' = a comédia.",
        reactOk: { fr: "Les comédies, c'est génial !", pt: "Comédias, que demais!" },
        reactAlmost: { fr: "Presque ! « J'adore les comédies. ».", pt: "Quase! 'J'adore les comédies.'" },
        reactWrong: { fr: "Dis : « J'adore les comédies. ».", pt: "Diga: 'J'adore les comédies.'" }
      },
      {
        charlotte: { fr: "C'était super de discuter avec toi !", pt: "Foi ótimo conversar com você!" },
        task: "Responda: « Moi aussi, à bientôt ! » (Eu também, até breve!)",
        expect: ["moi aussi", "a bientot", "moi aussi a bientot"],
        correctionFr: "Moi aussi, à bientôt !",
        correctionPt: "'moi aussi' = eu também. 'à bientôt' = até breve.",
        reactOk: { fr: "À bientôt, mon ami !", pt: "Até breve, meu amigo!" },
        reactAlmost: { fr: "Presque ! « Moi aussi, à bientôt ! ».", pt: "Quase! 'Moi aussi, à bientôt!'" },
        reactWrong: { fr: "Dis : « Moi aussi, à bientôt ! ».", pt: "Diga: 'Moi aussi, à bientôt!'" }
      }
    ]
  },
  {
    title: "5 · No restaurante",
    objective: "Reserve, peça e pague no restaurante.",
    intro: {
      fr: "Bonsoir ! Bienvenue au restaurant. Vous avez réservé ?",
      pt: "Boa noite! Bem-vindo ao restaurante. Vocês reservaram?"
    },
    steps: [
      {
        charlotte: { fr: "Vous avez réservé ?", pt: "Vocês reservaram?" },
        task: "Responda: « Oui, une table pour deux. » (Sim, uma mesa para dois.)",
        expect: ["oui une table", "une table pour deux", "oui"],
        correctionFr: "Oui, une table pour deux.",
        correctionPt: "'une table' = uma mesa. 'pour deux' = para dois.",
        reactOk: { fr: "Parfait, suivez-moi, s'il vous plaît.", pt: "Perfeito, sigam-me por favor." },
        reactAlmost: { fr: "Presque ! « Oui, une table pour deux. ».", pt: "Quase! 'Oui, une table pour deux.'" },
        reactWrong: { fr: "Dis : « Oui, une table pour deux. ».", pt: "Diga: 'Oui, une table pour deux.'" }
      },
      {
        charlotte: { fr: "Que désirez-vous manger ?", pt: "O que desejam comer?" },
        task: "Peça: « Je voudrais le steak, s'il vous plaît. » (Queria o bife, por favor.)",
        expect: ["je voudrais", "le steak sil vous plait", "steak"],
        correctionFr: "Je voudrais le steak, s'il vous plaît.",
        correctionPt: "'vouloir' = querer. 'je voudrais' = eu gostaria. 's'il vous plaît' = por favor (formal).",
        reactOk: { fr: "Très bien, le steak, tout de suite.", pt: "Muito bem, o bife já logo." },
        reactAlmost: { fr: "Presque ! « Je voudrais le steak, s'il vous plaît. ».", pt: "Quase! 'Je voudrais le steak, s'il vous plaît.'" },
        reactWrong: { fr: "Dis : « Je voudrais le steak, s'il vous plaît. ».", pt: "Diga: 'Je voudrais le steak, s'il vous plaît.'" }
      },
      {
        charlotte: { fr: "Et comme boisson ?", pt: "E como bebida?" },
        task: "Peça: « Une bouteille de vin rouge, merci. » (Uma garrafa de vinho tinto, obrigado/a.)",
        expect: ["une bouteille", "vin rouge", "bouteille de vin"],
        correctionFr: "Une bouteille de vin rouge, merci.",
        correctionPt: "'une bouteille' = uma garrafa. 'vin rouge' = vinho tinto.",
        reactOk: { fr: "Excellent choix !", pt: "Excelente escolha!" },
        reactAlmost: { fr: "Presque ! « Une bouteille de vin rouge. ».", pt: "Quase! 'Une bouteille de vin rouge.'" },
        reactWrong: { fr: "Dis : « Une bouteille de vin rouge, merci. ».", pt: "Diga: 'Une bouteille de vin rouge, merci.'" }
      },
      {
        charlotte: { fr: "L'addition, s'il vous plaît ?", pt: "A conta, por favor?" },
        task: "Peça a conta: « L'addition, s'il vous plaît. » (A conta, por favor.)",
        expect: ["l addition", "laddition", "addition sil vous plait"],
        correctionFr: "L'addition, s'il vous plaît.",
        correctionPt: "'l'addition' = a conta (do restaurante).",
        reactOk: { fr: "Tout de suite, merci beaucoup !", pt: "Já mesmo, muito obrigado!" },
        reactAlmost: { fr: "Presque ! « L'addition, s'il vous plaît. ».", pt: "Quase! 'L'addition, s'il vous plaît.'" },
        reactWrong: { fr: "Dis : « L'addition, s'il vous plaît. ».", pt: "Diga: 'L'addition, s'il vous plaît.'" }
      }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = COURSE;
