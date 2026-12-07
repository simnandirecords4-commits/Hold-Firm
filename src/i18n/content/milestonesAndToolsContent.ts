import { MILESTONE_BADGES, MilestoneBadge } from '../../data/milestones';
import { LanguageCode } from '../types';

export interface EmergencyRoutineItem {
  id: string;
  title: string;
  steps: string[];
}

export interface VoicePromptsBundle {
  quickPrompts: string[];
  defaultInitialPrompt: string;
}

type MilestoneOverride = Record<
  string,
  { title: string; description: string; celebrationMessage: string }
>;

const EN_ROUTINES: EmergencyRoutineItem[] = [
  {
    id: 'sigh',
    title: 'Physiological Sigh Reset',
    steps: [
      'Take two quick nasal inhales back-to-back without exhaling in between.',
      'Release one long, slow exhale through your mouth for 6–8 seconds.',
      'Repeat 5 cycles to drop autonomic arousal immediately.',
    ],
  },
  {
    id: 'exit',
    title: 'Room Exit & Cold Reset',
    steps: [
      'Place your phone face-down on a table outside arm’s reach.',
      'Stand up, walk into a bright common room or splash cold water on your face.',
      'Do 20 slow squats or push-ups to shift blood flow and focus.',
    ],
  },
  {
    id: 'ground',
    title: '5-4-3-2-1 Sensory Anchor',
    steps: [
      'Name 5 objects in the room out loud, then 4 physical textures you can touch.',
      'Listen for 3 distinct sounds, notice 2 scents, and take 1 slow breath.',
      'Read your anchor Scripture slowly before touching any device again.',
    ],
  },
];

const EN_INTENTIONS = [
  'Keep my phone out of the bedroom tonight',
  'Step outside for 10 minutes if stress spikes',
  'Pause for 2 minutes of Urge Surf before reacting',
  'Replace evening scrolling with reading or prayer',
];

const EN_VOICE_PROMPTS: VoicePromptsBundle = {
  quickPrompts: [
    'I feel a strong urge right now. Help me stand firm.',
    'Remind me why this fight is worth it.',
    'Pray with me so my mind settles down.',
  ],
  defaultInitialPrompt:
    'I am facing a strong urge right now and struggling to hold firm. Please speak gentle, courageous words to help me outlast this moment.',
};

const MILESTONE_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  MilestoneOverride
> = {
  es: {
    'streak-3': { title: 'Primer Paso Firme', description: 'Tres días seguidos rompiendo el viejo ciclo.', celebrationMessage: 'Superaste las primeras 72 horas más difíciles. Sigue protegiendo tu atención momento a momento.' },
    'streak-7': { title: 'Una Semana Completa', description: 'Firme durante un ritmo completo de siete días.', celebrationMessage: 'Siete días consecutivos firme: demostraste que puedes mantener la constancia toda una semana.' },
    'streak-14': { title: 'Dos Semanas Fuertes', description: 'Catorce días de atención y dominio propios.', celebrationMessage: 'Dos semanas completas limpio. Los antiguos detonantes pierden autoridad cada vez que no los alimentas.' },
    'streak-30': { title: 'Reinicio de 30 Días', description: 'Un mes entero creando hábitos mentales más serenos.', celebrationMessage: 'Treinta días de disciplina y claridad: un mes construyendo una base más fuerte.' },
    'streak-60': { title: 'Sesenta Días Firmes', description: 'Estabilidad sostenida ante el aburrimiento y el estrés.', celebrationMessage: 'Sesenta días de pie. Has practicado superar la presión sin mirar atrás.' },
    'streak-90': { title: 'Renovación de 90 Días', description: 'Tres meses completos transformando hábitos a largo plazo.', celebrationMessage: 'Noventa días firme: toda una temporada de enfoque disciplinado y renovación duradera.' },
    'streak-100': { title: 'Hito del Centenario', description: 'Cien días de disciplina inquebrantable.', celebrationMessage: 'Cien días firme: un testimonio de fidelidad diaria y dominio propio.' },
    'streak-180': { title: 'Ancla de Medio Año', description: 'Seis meses eligiendo claridad duradera sobre el impulso.', celebrationMessage: 'Medio año manteniendo la línea. La claridad y la fuerza serena ya son tu nueva normalidad.' },
    'streak-365': { title: 'Un Año Completo Libre', description: 'Un año entero viviendo libre y enfocado.', celebrationMessage: 'Trescientos sesenta y cinco días: un año entero recuperando tu enfoque y caminando en libertad.' },
  },
  fr: {
    'streak-3': { title: 'Premier Rempart', description: 'Trois jours de suite à interrompre l’ancien cycle.', celebrationMessage: 'Tu as franchi les 72 heures les plus exigeantes. Continue de veiller sur ton attention.' },
    'streak-7': { title: 'Une Semaine Complète', description: 'Fermeté maintenue sur un rythme complet de sept jours.', celebrationMessage: 'Sept jours d’affilée : tu as prouvé que tu sais tenir toute une semaine.' },
    'streak-14': { title: 'Deux Semaines Solides', description: 'Quatorze jours de maîtrise et de vigilance.', celebrationMessage: 'Deux semaines complètes dans la clarté. Les anciens déclencheurs perdent leur emprise.' },
    'streak-30': { title: 'Renouveau de 30 Jours', description: 'Un mois complet à poser des repères plus sereins.', celebrationMessage: 'Trente jours de discipline et de clarté — un mois à bâtir un nouvel équilibre.' },
    'streak-60': { title: 'Soixante Jours Fermes', description: 'Constance durable face à l’ennui et au stress.', celebrationMessage: 'Soixante jours debout. Tu as appris à traverser la pression sans te retourner.' },
    'streak-90': { title: 'Renouveau de 90 Jours', description: 'Trois mois complets à transformer tes habitudes durables.', celebrationMessage: 'Quatre-vingt-dix jours ferme — toute une saison de maîtrise et de clarté renouvelée.' },
    'streak-100': { title: 'Cap des Cent Jours', description: 'Cent jours de discipline ininterrompue.', celebrationMessage: 'Cent jours de constance — un témoignage vivant de fidélité et de maîtrise de soi.' },
    'streak-180': { title: 'Ancre de Six Mois', description: 'Six mois à choisir la clarté plutôt que la pulsion.', celebrationMessage: 'Une demi-année de tenue de cap. La force calme devient ta norme.' },
    'streak-365': { title: 'Une Année Complète', description: 'Une année entière libre et concentrée.', celebrationMessage: 'Trois cent soixante-cinq jours — une année complète de liberté retrouvée.' },
  },
  pt: {
    'streak-3': { title: 'Primeira Resistência', description: 'Três dias seguidos quebrando o antigo ciclo.', celebrationMessage: 'Você venceu as primeiras 72 horas mais difíceis. Continue guardando sua atenção.' },
    'streak-7': { title: 'Uma Semana Inteira', description: 'Firmeza durante um ciclo completo de sete dias.', celebrationMessage: 'Sete dias consecutivos firme — você provou que consegue manter constância por uma semana.' },
    'streak-14': { title: 'Duas Semanas Fortes', description: 'Quatorze dias de domínio próprio e clareza.', celebrationMessage: 'Duas semanas limpo. Os velhos gatilhos perdem força cada vez que não são alimentados.' },
    'streak-30': { title: 'Marco de 30 Dias', description: 'Um mês inteiro criando novos padrões mentais.', celebrationMessage: 'Trinta dias de disciplina e clareza — um mês construindo uma base mais sólida.' },
    'streak-60': { title: 'Sessenta Dias Firmes', description: 'Constância mesmo diante do tédio e do estresse.', celebrationMessage: 'Sessenta dias de pé. Você praticou vencer a pressão sem olhar para trás.' },
    'streak-90': { title: 'Renovação de 90 Dias', description: 'Três meses completos moldando hábitos duradouros.', celebrationMessage: 'Noventa dias firme — uma estação inteira de foco disciplinado e clareza renovada.' },
    'streak-100': { title: 'Marco dos 100 Dias', description: 'Cem dias de disciplina contínua.', celebrationMessage: 'Cem dias firme — um testemunho diário de fidelidade e domínio próprio.' },
    'streak-180': { title: 'Âncora de Meio Ano', description: 'Seis meses escolhendo clareza em vez do impulso.', celebrationMessage: 'Meio ano mantendo a linha. Força tranquila está se tornando seu novo normal.' },
    'streak-365': { title: 'Um Ano Completo', description: 'Um ano inteiro vivendo livre e focado.', celebrationMessage: 'Trezentos e sessenta e cinco dias — um ano inteiro retomando seu foco e liberdade.' },
  },
  de: {
    'streak-3': { title: 'Erster Stand', description: 'Drei Tage in Folge den alten Kreislauf durchbrochen.', celebrationMessage: 'Du hast die härtesten 72 Stunden gemeistert. Schütze deine Aufmerksamkeit weiter.' },
    'streak-7': { title: 'Eine Ganze Woche', description: 'Sieben Tage am Stück standhaft geblieben.', celebrationMessage: 'Sieben Tage hintereinander fest — du hast bewiesen, dass du eine ganze Woche tragen kannst.' },
    'streak-14': { title: 'Zwei Wochen Stark', description: 'Vierzehn Tage bewusste Aufmerksamkeit und Disziplin.', celebrationMessage: 'Zwei volle Wochen klar. Alte Auslöser verlieren an Macht, wenn du sie nicht fütterst.' },
    'streak-30': { title: '30-Tage-Neustart', description: 'Ein ganzer Monat für ruhigere innere Gewohnheiten.', celebrationMessage: 'Dreißig Tage Disziplin und Klarheit — ein starkes neues Fundament.' },
    'streak-60': { title: 'Sechzig Tage Fest', description: 'Anhaltende Ruhe trotz Stress und Langeweile.', celebrationMessage: 'Sechzig Tage standhaft. Du hast gelernt, Druck auszuhalten, ohne zurückzublicken.' },
    'streak-90': { title: '90-Tage-Erneuerung', description: 'Drei volle Monate für nachhaltige neue Gewohnheiten.', celebrationMessage: 'Neunzig Tage fest — eine ganze Jahreszeit disziplinierter Klarheit und Erneuerung.' },
    'streak-100': { title: '100-Tage-Meilenstein', description: 'Einhundert Tage ungebrochene Treue zu dir.', celebrationMessage: 'Einhundert Tage stark — ein dreistelliges Zeugnis täglicher Selbstbeherrschung.' },
    'streak-180': { title: 'Halbjahres-Anker', description: 'Sechs Monate Klarheit statt Impuls gewählt.', celebrationMessage: 'Ein halbes Jahr die Linie gehalten. Ruhige Stärke wird zu deinem Alltag.' },
    'streak-365': { title: 'Ein Ganzes Jahr', description: 'Ein volles Jahr frei und fokussiert gelebt.', celebrationMessage: 'Dreihundertfünfundsechzig Tage — ein ganzes Jahr in neu gewonnener Freiheit.' },
  },
  it: {
    'streak-3': { title: 'Primo Traguardo', description: 'Tre giorni consecutivi spezzando il vecchio schema.', celebrationMessage: 'Hai superato le prime 72 ore più difficili. Continua a custodire la tua mente.' },
    'streak-7': { title: 'Una Settimana Intera', description: 'Saldo lungo un intero ritmo di sette giorni.', celebrationMessage: 'Sette giorni di fila — hai dimostrato di poter mantenere costanza per una settimana intera.' },
    'streak-14': { title: 'Due Settimane Forti', description: 'Quattordici giorni di attenzione e autocontrollo.', celebrationMessage: 'Due settimane pulite. I vecchi stimoli perdono forza ogni volta che non li alimenti.' },
    'streak-30': { title: 'Reset di 30 Giorni', description: 'Un mese intero costruendo abitudini più serene.', celebrationMessage: 'Trenta giorni di disciplina e lucidità — una base più solida per il futuro.' },
    'streak-60': { title: 'Sessanta Giorni Saldi', description: 'Costanza attraverso noia e stress.', celebrationMessage: 'Sessanta giorni in piedi. Hai imparato a resistere alla pressione senza voltarti indietro.' },
    'streak-90': { title: 'Rinnovo di 90 Giorni', description: 'Tre mesi interi trasformando le abitudini profonde.', celebrationMessage: 'Novanta giorni saldo — un’intera stagione di concentrazione disciplinata e rinnovo.' },
    'streak-100': { title: 'Traguardo dei 100', description: 'Cento giorni di disciplina ininterrotta.', celebrationMessage: 'Cento giorni forti — una testimonianza quotidiana di fedeltà e padronanza di sé.' },
    'streak-180': { title: 'Ancora di Sei Mesi', description: 'Sei mesi scegliendo chiarezza sopra l’impulso.', celebrationMessage: 'Mezzo anno tenendo la rotta. La forza calma è diventata la tua normalità.' },
    'streak-365': { title: 'Un Anno Pieno', description: 'Un anno intero vivendo libero e concentrato.', celebrationMessage: 'Trecentosessantacinque giorni — un anno intero camminando nella libertà.' },
  },
  nl: {
    'streak-3': { title: 'Eerste Standplaats', description: 'Drie dagen op rij de oude cyclus doorbroken.', celebrationMessage: 'Je bent door de zwaarste eerste 72 uur gekomen. Blijf je aandacht bewaken.' },
    'streak-7': { title: 'Eén Volle Week', description: 'Zeven dagen achtereen standgehouden.', celebrationMessage: 'Zeven dagen op rij vastberaden — je hebt bewezen een hele week vast te houden.' },
    'streak-14': { title: 'Twee Weken Sterk', description: 'Veertien dagen van gerichte zelfbeheersing.', celebrationMessage: 'Twee volle weken helder. Oude prikkels verliezen gezag telkens als je niet voedt.' },
    'streak-30': { title: 'Dertig Dagen Reset', description: 'Een hele maand voor rustigere hersenpatronen.', celebrationMessage: 'Dertig dagen discipline — een sterke nieuwe basis opgebouwd.' },
    'streak-60': { title: 'Zestig Dagen Vast', description: 'Blijvende standvastigheid bij stress en verveling.', celebrationMessage: 'Zestig dagen sterk. Je hebt geleerd druk uit te zitten zonder om te kijken.' },
    'streak-90': { title: 'Negentig Dagen Vernieuwing', description: 'Drie volle maanden bouwen aan duurzame gewoonten.', celebrationMessage: 'Negentig dagen standvastig — een heel seizoen van gerichte helderheid en herstel.' },
    'streak-100': { title: 'Eeuw-mijlpaal', description: 'Honderd dagen onafgebroken discipline.', celebrationMessage: 'Honderd dagen sterk — een prachtig getuigenis van dagelijkse zelfbeheersing.' },
    'streak-180': { title: 'Halfjaar-anker', description: 'Zes maanden lang helderheid boven impuls verkozen.', celebrationMessage: 'Een half jaar op koers. Stille kracht wordt jouw nieuwe normaal.' },
    'streak-365': { title: 'Volledig Jaar Vrij', description: 'Een heel jaar vrij en gefocust geleefd.', celebrationMessage: 'Driehonderdvijfenzestig dagen — een heel jaar wandelen in vrijheid.' },
  },
  pl: {
    'streak-3': { title: 'Pierwszy Opór', description: 'Trzy dni z rzędu przerwanej starej pętli.', celebrationMessage: 'Pokonałeś najtrudniejsze pierwsze 72 godziny. Dalej chroń swoją uwagę.' },
    'streak-7': { title: 'Pełny Tydzień', description: 'Wytrwałość przez pełny siedmiodniowy rytm.', celebrationMessage: 'Siedem dni pod rząd — udowodniłeś, że potrafisz utrzymać stałość przez cały tydzień.' },
    'streak-14': { title: 'Dwa Tygodnie Siły', description: 'Czternaście dni świadomego skupienia i opanowania.', celebrationMessage: 'Dwa pełne tygodnie wolności. Stare wyzwalacze słabną z każdą odmową.' },
    'streak-30': { title: 'Reset 30 Dni', description: 'Pełny miesiąc budowania spokojniejszych nawyków.', celebrationMessage: 'Trzydzieści dni dyscypliny — pełny miesiąc umacniania nowego fundamentu.' },
    'streak-60': { title: 'Sześćdziesiąt Dni', description: 'Stałość mimo stresu i nudy.', celebrationMessage: 'Sześćdziesiąt dni wierności. Nauczyłeś się przetrwać presję bez oglądania się wstecz.' },
    'streak-90': { title: 'Odnowa 90 Dni', description: 'Trzy pełne miesiące budowania trwałych nawyków.', celebrationMessage: 'Dziewięćdziesiąt dni wierności — cały sezon zdyscyplinowanej jasności umysłu.' },
    'streak-100': { title: 'Kamień Stulecia', description: 'Sto dni nieprzerwanej dyscypliny.', celebrationMessage: 'Sto dni siły — trzycyfrowe świadectwo codziennego panowania nad sobą.' },
    'streak-180': { title: 'Kotwica Półrocza', description: 'Sześć miesięcy wyboru jasności ponad impulsem.', celebrationMessage: 'Pół roku na kursie. Cicha siła staje się Twoją nową codziennością.' },
    'streak-365': { title: 'Pełny Rok Wolności', description: 'Cały rok życia w skupieniu i wolności.', celebrationMessage: 'Trzysta sześćdziesiąt pięć dni — pełny rok odzyskanej wolności.' },
  },
  ru: {
    'streak-3': { title: 'Первый рубеж', description: 'Три дня подряд вне старого замкнутого круга.', celebrationMessage: 'Ты прошёл самые сложные первые 72 часа. Продолжай беречь своё внимание.' },
    'streak-7': { title: 'Полная неделя', description: 'Семь дней подряд в твёрдости и ясности.', celebrationMessage: 'Семь дней стойкости — ты доказал, что способен удерживать ритм всю неделю.' },
    'streak-14': { title: 'Две недели силы', description: 'Четырнадцать дней осознанности и сдержанности.', celebrationMessage: 'Две полные недели чистоты. Прежние триггеры теряют власть без подпитки.' },
    'streak-30': { title: 'Перезагрузка 30 дней', description: 'Целый месяц формирования спокойных привычек.', celebrationMessage: 'Тридцать дней дисциплины и ясности — прочная основа новой жизни.' },
    'streak-60': { title: 'Шестьдесят дней', description: 'Устойчивость перед стрессом и скукой.', celebrationMessage: 'Шестьдесят дней верности. Ты научился выдерживать давление без оглядки назад.' },
    'streak-90': { title: 'Обновление 90 дней', description: 'Три полных месяца укрепления новых жизненных привычек.', celebrationMessage: 'Девяносто дней стойкости — целый сезон собранного внимания и внутреннего обновления.' },
    'streak-100': { title: 'Сотня дней', description: 'Сто дней непрерывного самообладания.', celebrationMessage: 'Сто дней силы — трёхзначное свидетельство ежедневного мужества.' },
    'streak-180': { title: 'Якорь полугодия', description: 'Шесть месяцев выбора ясности вместо импульса.', celebrationMessage: 'Полгода твёрдости. Тихая внутренняя сила становится твоей нормой.' },
    'streak-365': { title: 'Целый год свободы', description: 'Целый год жизни в фокусе и свободе.', celebrationMessage: 'Триста шестьдесят пять дней — целый год в обретённой свободе.' },
  },
  tr: {
    'streak-3': { title: 'İlk Duruş', description: 'Eski döngüyü kırarak geçirilen üç gün.', celebrationMessage: 'En zorlu ilk 72 saati geçtin. Dikkatini korumaya devam et.' },
    'streak-7': { title: 'Tam Bir Hafta', description: 'Yedi günlük tam bir döngü boyunca kararlı.', celebrationMessage: 'Üst üste yedi gün — bir haftayı kararlılıkla taşıyabileceğini kanıtladın.' },
    'streak-14': { title: 'İki Hafta Güçlü', description: 'On dört gün bilinçli odak ve özdenetim.', celebrationMessage: 'İki tam hafta berraklık. Beslemediğin her an eski tetikleyiciler gücünü yitirir.' },
    'streak-30': { title: 'Otuz Günlük Yenilenme', description: 'Daha sakin alışkanlıklar için tam bir ay.', celebrationMessage: 'Otuz gün disiplin ve berraklık — daha sağlam bir temel inşa edildi.' },
    'streak-60': { title: 'Altmış Gün Kararlı', description: 'Stres ve can sıkıntısına rağmen süren istikrar.', celebrationMessage: 'Altmış gün ayakta. Baskıyı geriye bakmadan atlatmayı öğrendin.' },
    'streak-90': { title: '90 Günlük Yenilenme', description: 'Kalıcı alışkanlıklar ve zihin berraklığı için üç tam ay.', celebrationMessage: 'Doksan gün kararlı — disiplinli odaklanma ve yenilenmeyle geçen koca bir mevsim.' },
    'streak-100': { title: 'Yüzüncü Gün', description: 'Kesintisiz yüz günlük özdenetim.', celebrationMessage: 'Yüz gün güçlü — günlük sadakat ve iradenin üç haneli kanıtı.' },
    'streak-180': { title: 'Yarım Yıl Çıpası', description: 'Altı ay boyunca dürtü yerine berraklık seçildi.', celebrationMessage: 'Altı ay çizgiyi korudun. Sakin güç artık yeni normalin.' },
    'streak-365': { title: 'Tam Bir Yıl', description: 'Özgür ve odaklı geçirilen tam bir yıl.', celebrationMessage: 'Üç yüz altmış beş gün — özgürlük içinde kazanılmış tam bir yıl.' },
  },
  ar: {
    'streak-3': { title: 'الثبات الأول', description: 'ثلاثة أيام متتالية لكسر الحلقة القديمة.', celebrationMessage: 'لقد تخطيت أصعب 72 ساعة أولى. واصل حماية تركيزك لحظة بلحظة.' },
    'streak-7': { title: 'أسبوع كامل', description: 'ثبات على مدار أسبوع كامل من سبعة أيام.', celebrationMessage: 'سبعة أيام متصلة من الثبات — لقد أثبت قدرتك على حمل الإيقاع لأسبوع كامل.' },
    'streak-14': { title: 'أسبوعان من القوة', description: 'أربعة عشر يوماً من الانتباه وضبط النفس.', celebrationMessage: 'أسبوعان كاملان في نقاء. تفقد المحفزات القديمة سلطتها كلما رفضت تغذيتها.' },
    'streak-30': { title: 'تجديد ثلاثين يوماً', description: 'شهر كامل لبناء عادات ذهنية أهدأ.', celebrationMessage: 'ثلاثون يوماً من الانضباط والصفاء — أساس جديد أقوى لحياتك.' },
    'streak-60': { title: 'ستون يوماً بثبات', description: 'استقرار مستمر رغم التوتر والملل.', celebrationMessage: 'ستون يوماً صامداً. تمرنت على تجاوز الضغط دون التراجع.' },
    'streak-90': { title: 'تجدد تسعين يوماً', description: 'ثلاثة أشهر كاملة لإعادة تشكيل العادات والصفاء.', celebrationMessage: 'تسعون يوماً من الثبات — موسم كامل من التركيز المنضبط والتجدد الذهني.' },
    'streak-100': { title: 'مئوية الثبات', description: 'مئة يوم من الانضباط المتواصل.', celebrationMessage: 'مئة يوم من القوة — شهادة عظيمة على الأمانة اليومية وضبط النفس.' },
    'streak-180': { title: 'مرساة نصف عام', description: 'ستة أشهر من اختيار الصفاء على الاندفاع.', celebrationMessage: 'نصف عام في الثبات. القوة الهادئة تصبح طبيعتك الجديدة.' },
    'streak-365': { title: 'سنة كاملة في حرية', description: 'عام كامل من التركيز والحرية.', celebrationMessage: 'ثلاثمائة وخمسة وستون يوماً — عام كامل استعدت فيه تركيزك ومشيت في حرية.' },
  },
  hi: {
    'streak-3': { title: 'पहला दृढ़ कदम', description: 'पुरानी लत को तोड़ते हुए लगातार तीन दिन।', celebrationMessage: 'आपने सबसे कठिन पहले 72 घंटे पार कर लिए। पल-दर-पल अपना ध्यान बचाए रखें।' },
    'streak-7': { title: 'एक पूरा सप्ताह', description: 'पूरे सात दिनों की लय में स्थिर बने रहे।', celebrationMessage: 'लगातार सात दिन अडिग — आपने साबित किया कि आप पूरे सप्ताह स्थिर रह सकते हैं।' },
    'streak-14': { title: 'दो सप्ताह मज़बूत', description: 'चौदह दिनों का सचेत ध्यान और आत्म-संयम।', celebrationMessage: 'दो पूरे सप्ताह साफ़। जब आप उन्हें पोषण नहीं देते, पुराने ट्रिगर शक्ति खो देते हैं।' },
    'streak-30': { title: 'तीस-दिन का रीसेट', description: 'शांत मानसिक आदतें बनाने का एक पूरा महीना।', celebrationMessage: 'तीस दिन अनुशासन और स्पष्टता — एक मज़बूत आधार तैयार हुआ।' },
    'streak-60': { title: 'साठ दिन अटल', description: 'तनाव और बोरियत के बावजूद निरंतर स्थिरता।', celebrationMessage: 'साठ दिन अडिग। आपने बिना पीछे देखे दबाव पार करना सीख लिया है।' },
    'streak-90': { title: 'नब्बे-दिन का नवीनीकरण', description: 'दीर्घकालिक आदतें और स्पष्टता गढ़ने के पूरे तीन महीने।', celebrationMessage: 'नब्बे दिन अडिग — अनुशासित ध्यान और स्थायी मानसिक नवीनीकरण का पूरा मौसम।' },
    'streak-100': { title: 'शतक मील का पत्थर', description: 'अटूट अनुशासन के सौ दिन।', celebrationMessage: 'सौ दिन मज़बूत — दैनिक निष्ठा और आत्म-नियंत्रण का जीवंत प्रमाण।' },
    'streak-180': { title: 'अर्ध-वर्ष आधार', description: 'आवेग पर स्पष्टता को चुनते हुए छह महीने।', celebrationMessage: 'आधा साल सफ़र जारी रहा। शांत शक्ति अब आपका नया स्वभाव बन रही है।' },
    'streak-365': { title: 'पूरा वर्ष स्वतंत्र', description: 'ध्यान और स्वतंत्रता में बिताया एक पूरा वर्ष।', celebrationMessage: 'तीन सौ पैंसठ दिन — अपना ध्यान वापस पाकर स्वतंत्रता में चलने का एक पूरा वर्ष।' },
  },
  zh: {
    'streak-3': { title: '首次站稳', description: '连续三天打断旧的习惯循环。', celebrationMessage: '你突破了最艰难的前 72 小时。请继续一次次守护你的专注力。' },
    'streak-7': { title: '完整一周', description: '稳稳走过完整的七天节律。', celebrationMessage: '连续七天保持坚定 — 你已经证明自己可以稳住整整一周。' },
    'streak-14': { title: '两周强健', description: '十四天刻意的清醒与克制。', celebrationMessage: '整整两周保持清澈。每次拒绝喂养旧诱因，它们都会失去掌控力。' },
    'streak-30': { title: '三十天重置', description: '整整一个月建立更平静的习惯基线。', celebrationMessage: '三十天的自律与清明 — 一个月打造出更沉稳的自己。' },
    'streak-60': { title: '六十天坚守', description: '在压力与无聊中依然保持稳定。', celebrationMessage: '六十天站稳脚跟。你已经学会不回头地挺过心理压力。' },
    'streak-90': { title: '九十天重塑', description: '整整三个月重塑长期习惯与内在清明。', celebrationMessage: '九十天坚定同行 — 一整个季度的专注自律与持久更新。' },
    'streak-100': { title: '百日里程碑', description: '一百天从未间断的坚持。', celebrationMessage: '一百天强健前行 — 每天忠实与自制力的三位数见证。' },
    'streak-180': { title: '半年之锚', description: '六个月选择长远清明而非一时冲动。', celebrationMessage: '半年来始终守住底线。安静而强大的定力正在成为你的常态。' },
    'streak-365': { title: '整年自由', description: '在清醒与专注中走过完整一年。', celebrationMessage: '三百六十五天 — 用整整一年的时间重夺专注并走在自由之中。' },
  },
  ja: {
    'streak-3': { title: '最初の踏ん張り', description: '3日連続で古いループを断ち切りました。', celebrationMessage: '最も厳しい最初の72時間を乗り越えました。この調子で今この瞬間の注意を守りましょう。' },
    'streak-7': { title: '丸一週間達成', description: '7日間のリズムを崩さずやり遂げました。', celebrationMessage: '7日連続達成 — 一週間を安定して歩み切る力を証明しました。' },
    'streak-14': { title: '2週間継続', description: '14日間の意識的な集中と自制心。', celebrationMessage: '2週間のクリアな歩み。反応しないたびに古い引き金は力を失います。' },
    'streak-30': { title: '30日リセット', description: '穏やかな思考習慣を築く丸1か月。', celebrationMessage: '30日間の規律と明晰さ — 揺るがない土台が育っています。' },
    'streak-60': { title: '60日堅守', description: '退屈やストレスの中でも揺るがない安定感。', celebrationMessage: '60日間踏みとどまりました。後ろを振り返らず重圧をやり過ごす力を身につけました。' },
    'streak-90': { title: '90日刷新', description: '長期的な習慣と明晰さを定着させる丸3か月。', celebrationMessage: '90日間揺るがずに歩みました — 規律ある集中と持続的な刷新の一季節です。' },
    'streak-100': { title: '100日マイルストーン', description: '100日間の途切れない自己規律。', celebrationMessage: '100日達成 — 毎日の誠実さと自制を証しする3桁の記録です。' },
    'streak-180': { title: '半年の錨', description: '6か月間、衝動ではなく明晰さを選び続けました。', celebrationMessage: '半年間の継続。静かな強さがあなたの新しい日常になっています。' },
    'streak-365': { title: '1年間の完全達成', description: '自由と集中の中で歩んだ丸1年。', celebrationMessage: '365日 — 集中力を取り戻し自由の中を歩み抜いた1年間です。' },
  },
  ko: {
    'streak-3': { title: '첫 번째 버팀', description: '사흘 연속 낡은 굴레를 끊어냈습니다.', celebrationMessage: '가장 힘든 첫 72시간을 돌파했습니다. 계속 한 순간씩 마음을 지키세요.' },
    'streak-7': { title: '온전한 한 주', description: '일주일의 리듬 전체를 흔들리지 않고 지켰습니다.', celebrationMessage: '7일 연속 승리 — 한 주 전체를 꾸준히 지켜낼 수 있음을 증명했습니다.' },
    'streak-14': { title: '2주 돌파', description: '열나흘 동안 이어진 절제와 깨어 있는 집중.', celebrationMessage: '2주 연속 맑은 걸음. 먹이를 주지 않을수록 옛 유혹은 힘을 잃습니다.' },
    'streak-30': { title: '30일 리셋', description: '한 달 동안 차분한 새로운 기준을 세웠습니다.', celebrationMessage: '30일간의 절제와 맑음 — 더욱 단단해진 내면의 토대를 쌓았습니다.' },
    'streak-60': { title: '60일 굳건함', description: '지루함과 스트레스 속에서도 지킨 안정감.', celebrationMessage: '60일 연속 굳게 섰습니다. 뒤돌아보지 않고 압박을 견디는 힘을 길렀습니다.' },
    'streak-90': { title: '90일 새로워짐', description: '장기적인 습관과 맑음을 다진 온전한 석 달.', celebrationMessage: '90일 굳건한 걸음 — 절제된 집중과 지속적인 회복을 이룬 한 계절입니다.' },
    'streak-100': { title: '100일 마일스톤', description: '백 일 동안 끊어지지 않은 자기 절제.', celebrationMessage: '100일 승리 — 매일의 신실함과 절제를 증언하는 세 자릿수 기록입니다.' },
    'streak-180': { title: '반년의 닻', description: '여섯 달 동안 충동 대신 명료함을 선택했습니다.', celebrationMessage: '반년 동안 선을 지켜냈습니다. 고요한 힘이 당신의 일상이 되어가고 있습니다.' },
    'streak-365': { title: '온전한 1년', description: '자유롭고 집중된 삶으로 채운 1년.', celebrationMessage: '365일 — 집중력을 되찾고 자유롭게 걸어온 온전한 한 해입니다.' },
  },
  id: {
    'streak-3': { title: 'Langkah Pertama', description: 'Tiga hari berturut-turut memutus siklus lama.', celebrationMessage: 'Kamu melewati 72 jam pertama yang paling berat. Terus jaga perhatianmu setiap saat.' },
    'streak-7': { title: 'Satu Minggu Penuh', description: 'Bertahan teguh sepanjang satu minggu penuh.', celebrationMessage: 'Tujuh hari berturut-turut — kamu membuktikan mampu menjaga ritme sepanjang minggu.' },
    'streak-14': { title: 'Dua Minggu Kuat', description: 'Empat belas hari fokus dan pengendalian diri.', celebrationMessage: 'Dua minggu penuh bersih. Pemicu lama kehilangan kuasa setiap kali tidak dituruti.' },
    'streak-30': { title: 'Reset 30 Hari', description: 'Satu bulan penuh membangun kebiasaan batin yang tenang.', celebrationMessage: 'Tiga puluh hari disiplin dan kejernihan — dasar yang lebih kokoh telah terbangun.' },
    'streak-60': { title: 'Enam Puluh Hari Teguh', description: 'Keteguhan yang terjaga saat bosan maupun stres.', celebrationMessage: 'Enam puluh hari berdiri teguh. Kamu terlatih melewati tekanan tanpa menoleh ke belakang.' },
    'streak-90': { title: 'Pembaruan 90 Hari', description: 'Tiga bulan penuh membentuk kebiasaan jangka panjang dan kejernihan.', celebrationMessage: 'Sembilan puluh hari berdiri teguh — satu musim penuh fokus terdisiplin dan pembaruan batin.' },
    'streak-100': { title: 'Tonggak 100 Hari', description: 'Seratus hari disiplin tanpa putus.', celebrationMessage: 'Seratus hari kuat — bukti kesetiaan harian dan penguasaan diri.' },
    'streak-180': { title: 'Jangkar Setengah Tahun', description: 'Enam bulan memilih kejernihan daripada dorongan sesaat.', celebrationMessage: 'Setengah tahun menjaga batas. Kekuatan yang tenang kini menjadi kebiasaan barumu.' },
    'streak-365': { title: 'Satu Tahun Penuh', description: 'Satu tahun penuh hidup bebas dan fokus.', celebrationMessage: 'Tiga ratus enam puluh lima hari — setahun penuh merebut kembali fokus dan kebebasanmu.' },
  },
  vi: {
    'streak-3': { title: 'Bước Đứng Đầu Tiên', description: 'Ba ngày liên tiếp cắt đứt vòng lặp cũ.', celebrationMessage: 'Bạn đã vượt qua 72 giờ đầu tiên khó khăn nhất. Hãy tiếp tục canh giữ sự chú tâm từng phút.' },
    'streak-7': { title: 'Trọn Một Tuần', description: 'Đứng vững qua suốt nhịp điệu bảy ngày.', celebrationMessage: 'Bảy ngày liên tiếp vững vàng — bạn đã chứng minh mình giữ được sự ổn định cả tuần.' },
    'streak-14': { title: 'Hai Tuần Mạnh Mẽ', description: 'Mười bốn ngày tự chủ và tỉnh thức.', celebrationMessage: 'Hai tuần trọn vẹn trong sạch. Tác nhân cũ mất dần quyền lực mỗi lần bạn không nuôi dưỡng nó.' },
    'streak-30': { title: 'Tái Thiết 30 Ngày', description: 'Một tháng trọn vẹn tạo lập nếp sống bình an hơn.', celebrationMessage: 'Ba mươi ngày kỷ luật và sáng suốt — nền tảng vững chắc hơn đang thành hình.' },
    'streak-60': { title: 'Sáu Mươi Ngày Vững', description: 'Bền bỉ ngay cả giữa căng thẳng và buồn chán.', celebrationMessage: 'Sáu mươi ngày đứng vững. Bạn đã rèn được khả năng đi qua áp lực mà không ngoái lại.' },
    'streak-90': { title: 'Đổi Mới 90 Ngày', description: 'Ba tháng trọn vẹn định hình thói quen bền vững và tâm trí sáng suốt.', celebrationMessage: 'Chín mươi ngày đứng vững — một mùa trọn vẹn của kỷ luật tập trung và đổi mới sâu sắc.' },
    'streak-100': { title: 'Cột Mốc Một Trăm Ngày', description: 'Một trăm ngày kỷ luật không gián đoạn.', celebrationMessage: 'Một trăm ngày mạnh mẽ — minh chứng rõ ràng cho sự trung tín và tự chủ mỗi ngày.' },
    'streak-180': { title: 'Neo Giữ Nửa Năm', description: 'Sáu tháng chọn sự sáng suốt thay vì bốc đồng.', celebrationMessage: 'Nửa năm giữ vững ranh giới. Sức mạnh tĩnh lặng đang trở thành bình thường mới của bạn.' },
    'streak-365': { title: 'Trọn Một Năm Tự Do', description: 'Một năm trọn vẹn sống tự do và tập trung.', celebrationMessage: 'Ba trăm sáu mươi lăm ngày — trọn một năm giành lại sự tập trung và bước đi trong tự do.' },
  },
  af: {
    'streak-3': { title: 'Eerste Standvastigheid', description: 'Drie agtereenvolgende dae wat die ou kringloop verbreek.', celebrationMessage: 'Jy het deur die moeilikste eerste 72 uur gebreek. Bly jou aandag beskerm.' },
    'streak-7': { title: 'Een Volle Week', description: 'Vasgestaan oor ’n volledige sewedaagse ritme.', celebrationMessage: 'Sewe dae agtereenvolgend vas — jy het bewys jy kan ’n hele week lank standvastig bly.' },
    'streak-14': { title: 'Twee Weke Sterk', description: 'Veertien dae van doelgerigte aandag en selfbeheersing.', celebrationMessage: 'Twee volle weke skoon. Ou snellers verloor gesag elke keer wat jy hulle nie voed nie.' },
    'streak-30': { title: 'Dertig-dae Herstel', description: 'Een volle maand om kalmer gewoontes te bou.', celebrationMessage: 'Dertig dae dissipline en helderheid — ’n sterker basis vir elke dag.' },
    'streak-60': { title: 'Sestig Dae Vas', description: 'Volgehoue stabiliteit te midde van verveling en stres.', celebrationMessage: 'Sestig dae staande. Jy het geoefen om druk te oorwin sonder om terug te kyk.' },
    'streak-90': { title: 'Negentig-dae Vernuwing', description: 'Drie volle maande wat langtermyn-gewoontes en helderheid hervorm.', celebrationMessage: 'Negentig dae vasgestaan — ’n volle seisoen van gedissiplineerde fokus en vernuwing.' },
    'streak-100': { title: 'Eeu-mylpaal', description: 'Honderd dae van ongebroke dissipline.', celebrationMessage: 'Honderd dae sterk — ’n driesyfer-getuienis van daaglikse getrouheid en selfbeheersing.' },
    'streak-180': { title: 'Halfjaar-anker', description: 'Ses maande lank helderheid bo impuls verkies.', celebrationMessage: '’n Halwe jaar op koers. Stil krag word jou nuwe normaal.' },
    'streak-365': { title: 'Volle Jaar Vry', description: '’n Volledige jaar vry en gefokus geleef.', celebrationMessage: 'Driehonderd vyf-en-sestig dae — ’n volle jaar in herwonne vryheid.' },
  },
  zu: {
    'streak-3': { title: 'Ukuma Kokuqala', description: 'Izinsuku ezintathu zilandelana zokuphula umkhuba omdala.', celebrationMessage: 'Unqobe amahora angama-72 okuqala anzima kakhulu. Qhubeka uqapha ingqondo yakho.' },
    'streak-7': { title: 'Isonto Elilodwa Eligcwele', description: 'Ume uqinile isonto lonke lezinsuku eziyisikhombisa.', celebrationMessage: 'Izinsuku eziyisikhombisa zilandelana — ubonisile ukuthi ungakwazi ukuma isonto lonke.' },
    'streak-14': { title: 'Amaviki Amabili Eqinile', description: 'Izinsuku eziyishumi nane zokuzithiba nokugxila.', celebrationMessage: 'Amaviki amabili uhlanzekile. Izisusa ezindala ziphelelwa amandla uma ungazinaki.' },
    'streak-30': { title: 'Ukuqala Kabusha Kwama-30', description: 'Inyanga egcwele yakha imikhuba ezolile.', celebrationMessage: 'Izinsuku ezingama-30 zokuzithiba nokucaca — isisekelo esiqinile sesakhiwe.' },
    'streak-60': { title: 'Izinsuku Ezingama-60 Uqinile', description: 'Ukuqina okuqhubekayo naphezu kokukhathala nengcindezi.', celebrationMessage: 'Izinsuku ezingama-60 ume isibindi. Usufunde ukunqoba ingcindezi ngaphandle kokubheka emuva.' },
    'streak-90': { title: 'Ukuvuselelwa Kwezinsuku Ezingama-90', description: 'Izinyanga ezintathu ezigcwele ezakha imikhuba emisha nokucaca.', celebrationMessage: 'Izinsuku ezingama-90 ume uqinile — isizini egcwele yokugxila nokuvuseleleka kwengqondo.' },
    'streak-100': { title: 'Ikhulu Lezinsuku', description: 'Izinsuku eziyikhulu zokuzithiba okungaphazamiseki.', celebrationMessage: 'Izinsuku eziyikhulu uqinile — ubufakazi obukhulu bokwethembeka nsuku zonke.' },
    'streak-180': { title: 'Ihange Lenyanga Eziyisithupha', description: 'Izinyanga eziyisithupha ukhetha ukucaca kunesifiso.', celebrationMessage: 'Uhafu wonyaka ugcinile. Amandla athule aba indlela yakho entsha yokuphila.' },
    'streak-365': { title: 'Unyaka Ogcwele Wenkululeko', description: 'Unyaka wonke uphila ukhululekile futhi ugxilile.', celebrationMessage: 'Izinsuku ezingama-365 — unyaka ogcwele uhamba enkululekweni.' },
  },
  sw: {
    'streak-3': { title: 'Msimamo wa Kwanza', description: 'Siku tatu mfululizo za kuvunja mzunguko wa zamani.', celebrationMessage: 'Umeshinda saa 72 za kwanza ngumu zaidi. Endelea kulinda umakini wako.' },
    'streak-7': { title: 'Wiki Moja Kamili', description: 'Umesimama imara kwa siku saba mfululizo.', celebrationMessage: 'Siku saba mfululizo — umethibitisha unaweza kudumisha uthabiti wiki nzima.' },
    'streak-14': { title: 'Wiki Mbili Imara', description: 'Siku kumi na nne za uangalifu na kiasi.', celebrationMessage: 'Wiki mbili kamili safi. Vichocheo vya zamani hupoteza nguvu unapokataa kuvilisha.' },
    'streak-30': { title: 'Upya wa Siku 30', description: 'Mwezi mmoja kamili wa kujenga mazoea tulivu.', celebrationMessage: 'Siku thelathini za nidhamu na uwazi — msingi imara umejengwa.' },
    'streak-60': { title: 'Siku Sitini Imara', description: 'Uthabiti unaodumu hata katika msongo na uchovu.', celebrationMessage: 'Siku sitini umesimama imara. Umejizoeza kushinda shinikizo bila kurudi nyuma.' },
    'streak-90': { title: 'Upya wa Siku 90', description: 'Miezi mitatu kamili ya kuimarisha mazoea ya muda mrefu na uwazi.', celebrationMessage: 'Siku tisini imara — msimu mzima wa umakini wenye nidhamu na upya wa kudumu.' },
    'streak-100': { title: 'Hatua ya Siku Mia', description: 'Siku mia moja za nidhamu isiyokatika.', celebrationMessage: 'Siku mia imara — ushuhuda wa uaminifu wa kila siku na kujitawala.' },
    'streak-180': { title: 'Nanga ya Nusu Mwaka', description: 'Miezi sita ya kuchagua uwazi badala ya tamaa.', celebrationMessage: 'Nusu mwaka ukishikilia mstari. Nguvu tulivu inakuwa kawaida yako mpya.' },
    'streak-365': { title: 'Mwaka Kamili Huru', description: 'Mwaka mzima wa kuishi huru na kwa umakini.', celebrationMessage: 'Siku mia tatu sitini na tano — mwaka mzima ukirejesha umakini wako na kutembea kwa uhuru.' },
  },
};

const ROUTINE_TRANSLATIONS: Partial<Record<Exclude<LanguageCode, 'en'>, EmergencyRoutineItem[]>> = {
  es: [
    { id: 'sigh', title: 'Reinicio con Suspiro Fisiológico', steps: ['Haz dos inhalaciones rápidas por la nariz seguidas, sin exhalar en medio.', 'Suelta una exhalación larga y lenta por la boca durante 6–8 segundos.', 'Repite 5 ciclos para bajar la activación física de inmediato.'] },
    { id: 'exit', title: 'Salir del Cuarto y Agua Fría', steps: ['Deja el teléfono boca abajo fuera del alcance de tu mano.', 'Ponte de pie, ve a una sala iluminada o lávate la cara con agua fría.', 'Haz 20 sentadillas o flexiones lentas para cambiar la energía y el enfoque.'] },
    { id: 'ground', title: 'Ancla Sensorial 5-4-3-2-1', steps: ['Nombra en voz alta 5 objetos y toca 4 texturas físicas distintas.', 'Escucha 3 sonidos, percibe 2 aromas y toma 1 respiración lenta.', 'Lee tu Escritura ancla despacio antes de volver a tocar una pantalla.'] },
  ],
  fr: [
    { id: 'sigh', title: 'Soupir Physiologique', steps: ['Prends deux inspirations rapides par le nez sans expirer entre les deux.', 'Relâche une longue expiration lente par la bouche pendant 6 à 8 secondes.', 'Répète 5 cycles pour calmer immédiatement la tension corporelle.'] },
    { id: 'exit', title: 'Sortie de Pièce & Eau Froide', steps: ['Pose ton téléphone face cachée hors de portée de main.', 'Lève-toi, va dans une pièce éclairée ou passe-toi de l’eau fraîche sur le visage.', 'Fais 20 squats ou pompes lentes pour déplacer ton énergie et ton attention.'] },
    { id: 'ground', title: 'Ancrage Sensoriel 5-4-3-2-1', steps: ['Nomme 5 objets à voix haute, puis touche 4 textures différentes.', 'Écoute 3 sons, perçois 2 odeurs et prends 1 inspiration profonde.', 'Relis lentement ton verset ancre avant de retoucher un appareil.'] },
  ],
  pt: [
    { id: 'sigh', title: 'Suspiro Fisiológico', steps: ['Faça duas inspirações rápidas pelo nariz seguidas, sem soltar o ar no meio.', 'Solte uma expiração longa e lenta pela boca por 6 a 8 segundos.', 'Repita 5 ciclos para reduzir a agitação imediatamente.'] },
    { id: 'exit', title: 'Sair do Quarto e Água Fria', steps: ['Deixe o celular virado para baixo longe do alcance das mãos.', 'Levante-se, vá para um cômodo iluminado ou jogue água fria no rosto.', 'Faça 20 agachamentos ou flexões lentas para mudar o fluxo de energia.'] },
    { id: 'ground', title: 'Âncora Sensorial 5-4-3-2-1', steps: ['Nomeie 5 objetos em voz alta e toque em 4 texturas físicas diferentes.', 'Ouça 3 sons, perceba 2 cheiros e faça 1 respiração lenta.', 'Leia seu versículo âncora devagar antes de tocar qualquer tela.'] },
  ],
  de: [
    { id: 'sigh', title: 'Physiologischer Seufzer', steps: ['Atme zweimal kurz hintereinander durch die Nase ein, ohne dazwischen auszuatmen.', 'Atme 6–8 Sekunden lang langsam und vollständig durch den Mund aus.', 'Wiederhole 5 Zyklen, um Unruhe sofort zu senken.'] },
    { id: 'exit', title: 'Raumwechsel & Kälte-Reset', steps: ['Lege dein Handy mit dem Display nach unten außer Reichweite ab.', 'Steh auf, geh in einen hellen Raum oder spritze kaltes Wasser ins Gesicht.', 'Mache 20 langsame Kniebeugen oder Liegestütze zur Neuausrichtung.'] },
    { id: 'ground', title: '5-4-3-2-1 Sinnes-Anker', steps: ['Benenne 5 Dinge laut und berühre 4 greifbare Oberflächen.', 'Höre auf 3 Geräusche, nimm 2 Düfte wahr und atme einmal tief ein.', 'Lies langsam dein Anker-Bibelwort, bevor du ein Gerät anfasst.'] },
  ],
  it: [
    { id: 'sigh', title: 'Sospiro Fisiologico', steps: ['Fai due inspirazioni rapide dal naso di seguito, senza espirare nel mezzo.', 'Espirazione lunga e lenta dalla bocca per 6–8 secondi.', 'Ripeti per 5 cicli per calmare subito il sistema nervoso.'] },
    { id: 'exit', title: 'Cambio Stanza & Acqua Fredda', steps: ['Metti il telefono a faccia in giù lontano dalla tua portata.', 'Alzati, vai in una stanza luminosa o rinfrescati il viso con acqua fredda.', 'Fai 20 piegamenti o squat lenti per spostare energia e attenzione.'] },
    { id: 'ground', title: 'Ancoraggio Sensoriale 5-4-3-2-1', steps: ['Nomina 5 oggetti a voce alta e tocca 4 superfici diverse.', 'Ascolta 3 suoni, percepisci 2 odori e fai 1 respiro profondo.', 'Leggi lentamente il tuo versetto ancora prima di toccare schermi.'] },
  ],
  nl: [
    { id: 'sigh', title: 'Fysiologische Zucht', steps: ['Adem twee keer kort achter elkaar in door je neus zonder tussendoor uit te ademen.', 'Blaas 6–8 seconden langzaam uit door je mond.', 'Herhaal 5 cycli om spanning direct te verlagen.'] },
    { id: 'exit', title: 'Kamer Verlaten & Koud Water', steps: ['Leg je telefoon met het scherm omlaag buiten handbereik.', 'Sta op, ga naar een lichte ruimte of spat koud water in je gezicht.', 'Doe 20 rustige squats of push-ups om je focus te verleggen.'] },
    { id: 'ground', title: '5-4-3-2-1 Zintuig-anker', steps: ['Noem 5 voorwerpen hardop en voel 4 verschillende texturen.', 'Luister naar 3 geluiden, merk 2 geuren op en adem 1 keer diep in.', 'Lees rustig je ankertekst voordat je een scherm aanraakt.'] },
  ],
  pl: [
    { id: 'sigh', title: 'Westchnienie Fizjologiczne', steps: ['Weź dwa szybkie wdechy nosem jeden po drugim, bez wydechu pomiędzy.', 'Wypuść powolny wydech ustami przez 6–8 sekund.', 'Powtórz 5 cykli, aby natychmiast obniżyć napięcie.'] },
    { id: 'exit', title: 'Wyjście z Pokoju i Zimna Woda', steps: ['Odłóż telefon ekranem do dołu poza zasięg ręki.', 'Wstań, przejdź do jasnego pokoju lub opłucz twarz zimną wodą.', 'Zrób 20 spokojnych przysiadów lub pompek, by zmienić skupienie.'] },
    { id: 'ground', title: 'Kotwica Zmysłów 5-4-3-2-1', steps: ['Nazwij na głos 5 przedmiotów i dotknij 4 różnych faktur.', 'Wsłuchaj się w 3 dźwięki, wyczuj 2 zapachy i weź 1 głęboki oddech.', 'Przeczytaj powoli swój werset przed ponownym dotknięciem ekranu.'] },
  ],
  ru: [
    { id: 'sigh', title: 'Физиологический вздох', steps: ['Сделай два быстрых вдоха носом подряд без выдоха между ними.', 'Выдохни медленно и протяжно через рот в течение 6–8 секунд.', 'Повтори 5 циклов, чтобы быстро снизить напряжение.'] },
    { id: 'exit', title: 'Выход из комнаты и холод', steps: ['Положи телефон экраном вниз вне зоны досягаемости.', 'Встань, выйди в светлую комнату или умойся холодной водой.', 'Сделай 20 медленных приседаний или отжиманий для переключения.'] },
    { id: 'ground', title: 'Сенсорный якорь 5-4-3-2-1', steps: ['Назови вслух 5 предметов и потрогай 4 разные текстуры.', 'Прислушайся к 3 звукам, заметь 2 запаха и сделай 1 глубокий вдох.', 'Медленно прочитай свой опорный стих перед тем, как брать телефон.'] },
  ],
  tr: [
    { id: 'sigh', title: 'Fizyolojik İç Çekiş', steps: ['Araya nefes vermeden burundan art arda iki hızlı nefes al.', 'Ağzından 6–8 saniye boyunca uzun ve yavaş bir nefes ver.', 'Uyarımı hızla düşürmek için 5 kez tekrarla.'] },
    { id: 'exit', title: 'Odadan Çık ve Soğuk Su', steps: ['Telefonu ekranı aşağı gelecek şekilde erişemeyeceğin bir yere koy.', 'Ayağa kalk, aydınlık bir odaya geç veya yüzünü soğuk suyla yıka.', 'Kan akışını ve odağı değiştirmek için 20 yavaş squat ya da şınav yap.'] },
    { id: 'ground', title: '5-4-3-2-1 Duyu Çıpası', steps: ['Odadaki 5 nesneyi yüksek sesle söyle ve 4 farklı dokuya dokun.', '3 sesi dinle, 2 kokuyu fark et ve 1 yavaş nefes al.', 'Cihazlara dokunmadan önce dayanak ayetini yavaşça oku.'] },
  ],
  ar: [
    { id: 'sigh', title: 'إعادة ضبط بالتنفس الفسيولوجي', steps: ['خذ شهيقين سريعين متتاليين من الأنف دون زفير بينهما.', 'أخرج زفيراً طويلاً وبطيئاً من الفم لمدة 6–8 ثوانٍ.', 'كرر 5 دورات لخفض التوتر فوراً.'] },
    { id: 'exit', title: 'مغادرة الغرفة والماء البارد', steps: ['ضع الهاتف مقلوباً على طاولة بعيداً عن متناول يدك.', 'قف وامشِ إلى غرفة مضاءة أو اغسل وجهك بالماء البارد.', 'قم بـ 20 تمرين قرفصاء أو ضغط لتغيير التركيز.'] },
    { id: 'ground', title: 'مرساة الحواس 5-4-3-2-1', steps: ['اذكر 5 أشياء بصوت مسموع ثم المس 4 خامات مختلفة.', 'استمع لـ 3 أصوات ولاحظ رائحتين وخذ نفساً عميقاً واحداً.', 'اقرأ آية الارتكاز ببطء قبل لمس أي شاشة مجدداً.'] },
  ],
  hi: [
    { id: 'sigh', title: 'फिजियोलॉजिकल साई रीसेट', steps: ['बीच में सांस छोड़े बिना नाक से लगातार दो तेज़ सांसें अंदर लें।', 'मुंह से 6–8 सेकंड तक एक लंबी और धीमी सांस बाहर छोड़ें।', 'तनाव तुरंत कम करने के लिए 5 बार दोहराएं।'] },
    { id: 'exit', title: 'कमरा छोड़ें और ठंडा पानी', steps: ['फ़ोन को हाथ की पहुंच से दूर मेज पर उल्टा रख दें।', 'खड़े हों, उजाले वाले कमरे में जाएं या चेहरे पर ठंडा पानी डालें।', 'ध्यान बदलने के लिए 20 धीमे स्क्वाट्स या पुश-अप्स करें।'] },
    { id: 'ground', title: '5-4-3-2-1 संवेदी एंकर', steps: ['कमरे की 5 चीज़ें ज़ोर से बोलें और 4 बनावटों को छुएं।', '3 आवाज़ें सुनें, 2 गंध पहचानें और 1 गहरी सांस लें।', 'किसी भी डिवाइस को छूने से पहले अपना आधार वचन धीरे-धीरे पढ़ें।'] },
  ],
  zh: [
    { id: 'sigh', title: '生理性叹息重置', steps: ['用鼻子连续吸气两次，中间不呼气。', '用嘴缓慢而悠长地呼气 6–8 秒。', '重复 5 个循环，迅速降低身体紧张感。'] },
    { id: 'exit', title: '离开房间与冷水重置', steps: ['将手机屏幕朝下放在伸手够不到的桌面上。', '站起来走到明亮的公共空间，或用冷水洗脸。', '做 20 个慢速深蹲或俯卧撑，转移血流与注意力。'] },
    { id: 'ground', title: '5-4-3-2-1 感官锚定', steps: ['大声说出房间里的 5 件物品，再触摸 4 种不同质感。', '倾听 3 种声音，分辨 2 种气味，做 1 次深呼吸。', '在再次碰触屏幕前，慢慢读一遍你的锚定经文。'] },
  ],
  ja: [
    { id: 'sigh', title: '生理的ため息リセット', steps: ['途中で吐かずに鼻から素早く2回連続で息を吸います。', '口から6〜8秒かけて細く長く息を吐き切ります。', '高ぶりをすぐ鎮めるため5サイクル繰り返します。'] },
    { id: 'exit', title: '退室と冷水リセット', steps: ['スマホを画面を下にして手の届かないテーブルに置きます。', '立ち上がり明るい共有スペースへ行くか、冷水で顔を洗います。', 'ゆっくり20回スクワットか腕立て伏せをして意識を切り替えます。'] },
    { id: 'ground', title: '5-4-3-2-1 五感アンカー', steps: ['目に見える物を5つ声に出し、手で4つの質感を確かめます。', '3つの音を聴き、2つの香りを感じ、1回ゆっくり深呼吸します。', '端末に触れる前に支えの聖句をゆっくり読みましょう。'] },
  ],
  ko: [
    { id: 'sigh', title: '생리적 한숨 리셋', steps: ['중간에 내쉬지 않고 코로 빠르게 두 번 연속 숨을 들이마십니다.', '입으로 6~8초 동안 길고 천천히 숨을 내쉽니다.', '각성 상태를 즉시 가라앉히기 위해 5회 반복합니다.'] },
    { id: 'exit', title: '방 나가기 & 찬물 리셋', steps: ['휴대폰 화면을 아래로 향하게 해 손이 닿지 않는 곳에 둡니다.', '일어나 밝은 거실로 나가거나 찬물로 세수합니다.', '혈류와 집중을 돌리기 위해 스쿼트나 푸시업 20회를 천천히 합니다.'] },
    { id: 'ground', title: '5-4-3-2-1 감각 앵커', steps: ['주변 사물 5가지를 소리 내어 말하고, 4가지 촉감을 만져봅니다.', '3가지 소리를 듣고, 2가지 냄새를 맡고, 1번 천천히 호흡합니다.', '기기를 만지기 전에 붙드는 말씀을 천천히 읽어보세요.'] },
  ],
  id: [
    { id: 'sigh', title: 'Reset Napas Fisiologis', steps: ['Tarik napas dua kali cepat lewat hidung berturut-turut tanpa menghembuskan di antaranya.', 'Hembuskan perlahan dan panjang lewat mulut selama 6–8 detik.', 'Ulangi 5 siklus untuk segera menenangkan ketegangan.'] },
    { id: 'exit', title: 'Keluar Ruangan & Air Dingin', steps: ['Letakkan ponsel menghadap ke bawah di luar jangkauan tangan.', 'Berdiri, jalan ke ruangan terang atau basuh wajah dengan air dingin.', 'Lakukan 20 squat atau push-up perlahan untuk mengalihkan fokus.'] },
    { id: 'ground', title: 'Jangkar Sensori 5-4-3-2-1', steps: ['Sebutkan 5 benda di ruangan dengan keras, lalu sentuh 4 tekstur berbeda.', 'Dengarkan 3 suara, kenali 2 aroma, dan tarik 1 napas panjang.', 'Baca ayat jangkar Anda perlahan sebelum menyentuh layar lagi.'] },
  ],
  vi: [
    { id: 'sigh', title: 'Hít Thở Thở Dài Sinh Lý', steps: ['Hít nhanh hai lần liên tiếp bằng mũi mà không thở ra ở giữa.', 'Thở ra chậm và dài bằng miệng trong 6–8 giây.', 'Lặp lại 5 chu kỳ để hạ ngay trạng thái căng thẳng.'] },
    { id: 'exit', title: 'Rời Khỏi Phòng & Nước Lạnh', steps: ['Đặt úp điện thoại xuống bàn ngoài tầm với của tay.', 'Đứng dậy, bước ra phòng sáng hoặc tạt nước lạnh lên mặt.', 'Tập chậm 20 động tác squat hoặc chống đẩy để chuyển hướng năng lượng.'] },
    { id: 'ground', title: 'Neo Giác Quan 5-4-3-2-1', steps: ['Đọc to 5 đồ vật trong phòng, rồi chạm vào 4 bề mặt khác nhau.', 'Lắng nghe 3 âm thanh, nhận ra 2 mùi hương và hít sâu 1 hơi.', 'Đọc chậm câu Kinh Thánh neo giữ trước khi chạm vào thiết bị.'] },
  ],
  af: [
    { id: 'sigh', title: 'Fisiologiese Sug-herstel', steps: ['Asem twee keer vinnig ná mekaar deur jou neus in sonder om tussenin uit te asem.', 'Blaas een lang, stadige uitaseming vir 6–8 sekondes deur jou mond uit.', 'Herhaal 5 siklusse om spanning dadelik te laat sak.'] },
    { id: 'exit', title: 'Kamer Verlaat & Koue Water', steps: ['Sit jou foon gesig-ondertoe buite armbereik neer.', 'Staan op, loop na ’n helder vertrek of spat koue water op jou gesig.', 'Doen 20 stadige squats of opstote om bloedvloei en fokus te verskuif.'] },
    { id: 'ground', title: '5-4-3-2-1 Sintuiglike Anker', steps: ['Noem 5 voorwerpe hardop en voel aan 4 fisiese teksture.', 'Luister na 3 klanke, merk 2 geure op en haal 1 keer stadig asem.', 'Lees jou anker-Skrifgedeelte stadig voordat jy weer aan ’n skerm raak.'] },
  ],
  zu: [
    { id: 'sigh', title: 'Ukubuyisela Ngomoya', steps: ['Donsa umoya ngamakhala kabili ngokushesha ngaphandle kokukhipha phakathi.', 'Khipha umoya kancane ngomlomo imizuzwana eyi-6 kuya kweyi-8.', 'Phinda izikhathi ezi-5 ukuze wehlise ukwethuka ngokushesha.'] },
    { id: 'exit', title: 'Phuma Egumbini & Amanzi Abandayo', steps: ['Beka ifoni yakho ibheke phansi lapho ungafinyeleli khona.', 'Sukuma uye egumbini elikhanyayo noma uzigeze ubuso ngamanzi abandayo.', 'Yenza ama-squat noma ama-push-up angama-20 kancane ukuze ushintshe ingqondo.'] },
    { id: 'ground', title: 'Ukugxila Kwezinzwa 5-4-3-2-1', steps: ['Biza izinto ezi-5 ngokuzwakalayo, uthinte imihlobo emi-4.', 'Lalela imisindo emi-3, uzwe amaphunga ama-2, uphinde udonse umoya kanye.', 'Funda ivesi lakho kancane ngaphambi kokuthinta ifoni futhi.'] },
  ],
  sw: [
    { id: 'sigh', title: 'Pumzi ya Kutuliza Mwili', steps: ['Vuta pumzi mbili fupi kwa pua mfululizo bila kutoa katikati.', 'Toa pumzi ndefu taratibu kupitia mdomo kwa sekunde 6–8.', 'Rudia mizunguko 5 ili kushusha msisimko wa mwili mara moja.'] },
    { id: 'exit', title: 'Toka Chumbani & Maji Baridi', steps: ['Weka simu yako kichwa chini mbali na ufikio wa mkono.', 'Simama, nenda chumba chenye mwanga au jipake maji baridi usoni.', 'Fanya squat au push-up 20 taratibu ili kubadili mwelekeo wa mwili.'] },
    { id: 'ground', title: 'Nanga ya Fahamu 5-4-3-2-1', steps: ['Taja vitu 5 kwa sauti kubwa, kisha gusa nyuso 4 tofauti.', 'Sikiliza sauti 3, tambua harufu 2, na vuta pumzi 1 ya taratibu.', 'Soma andiko lako la nanga polepole kabla ya kugusa skrini tena.'] },
  ],
};

const INTENTION_TRANSLATIONS: Partial<Record<Exclude<LanguageCode, 'en'>, string[]>> = {
  es: [
    'Dejar mi teléfono fuera del dormitorio esta noche',
    'Salir a caminar 10 minutos si aumenta el estrés',
    'Hacer una pausa de 2 minutos en Superar Impulso antes de reaccionar',
    'Reemplazar la navegación nocturna por lectura u oración',
  ],
  fr: [
    'Laisser mon téléphone hors de la chambre ce soir',
    'Sortir marcher 10 minutes si le stress monte',
    'Prendre 2 minutes dans Calmer la Pulsion avant de réagir',
    'Remplacer le défilement du soir par de la lecture ou la prière',
  ],
  pt: [
    'Deixar o celular fora do quarto hoje à noite',
    'Sair ao ar livre por 10 minutos se o estresse aumentar',
    'Pausar por 2 minutos em Superar Impulso antes de reagir',
    'Trocar o uso noturno do celular por leitura ou oração',
  ],
  de: [
    'Mein Handy heute Nacht außerhalb des Schlafzimmers lassen',
    'Bei Stress für 10 Minuten nach draußen gehen',
    'Vor einer Reaktion 2 Minuten den Drang-Timer öffnen',
    'Abendliches Scrollen durch Lesen oder Gebet ersetzen',
  ],
  it: [
    'Lasciare il telefono fuori dalla camera stasera',
    'Uscire 10 minuti se lo stress aumenta',
    'Fare 2 minuti nel Timer Impulsi prima di reagire',
    'Sostituire lo scorrimento serale con lettura o preghiera',
  ],
  nl: [
    'Mijn telefoon vanavond buiten de slaapkamer houden',
    '10 minuten naar buiten gaan als de stress oploopt',
    '2 minuten Drang-timer pauzeren voordat ik reageer',
    'Avondscrollen vervangen door lezen of gebed',
  ],
  pl: [
    'Zostawić telefon dziś wieczorem poza sypialnią',
    'Wyjść na 10 minut na zewnątrz, gdy wzrośnie stres',
    'Zatrzymać się na 2 minuty z minutnikiem przed reakcją',
    'Zastąpić wieczorne przeglądanie czytaniem lub modlitwą',
  ],
  ru: [
    'Оставить телефон заряжаться вне спальни на ночь',
    'Выйти на 10 минут на улицу при росте стресса',
    'Открыть таймер преодоления на 2 минуты перед действием',
    'Заменить вечерний скроллинг чтением или молитвой',
  ],
  tr: [
    'Bu gece telefonumu yatak odasının dışında bırakmak',
    'Stres arttığında 10 dakika dışarı çıkmak',
    'Tepki vermeden önce 2 dakika Dürtü Zamanlayıcısını açmak',
    'Akşam ekran süresini okuma veya dua ile değiştirmek',
  ],
  ar: [
    'إبقاء هاتفي خارج غرفة النوم الليلة',
    'الخروج للمشي 10 دقائق إذا زاد التوتر',
    'التوقف دقيقتين في مؤقت التجاوز قبل أي تصرف',
    'استبدال التصفح الليلي بالقراءة أو الصلاة',
  ],
  hi: [
    'आज रात अपना फ़ोन बेडरूम से बाहर रखना',
    'तनाव बढ़ने पर 10 मिनट बाहर टहलना',
    'प्रतिक्रिया देने से पहले 2 मिनट आवेग टाइमर रोकना',
    'शाम की स्क्रॉलिंग को पढ़ने या प्रार्थना से बदलना',
  ],
  zh: [
    '今晚把手机留在卧室外充电',
    '压力升高时去户外走动 10 分钟',
    '反应之前先使用 2 分钟冲动计时器停一停',
    '用阅读或祷告代替晚间刷手机',
  ],
  ja: [
    '今夜はスマホを寝室の外に置いておく',
    'ストレスが高まったら10分間外に出る',
    '反応する前に衝動タイマーで2分間立ち止まる',
    '夜のスマホ閲覧を読書や祈りに置き換える',
  ],
  ko: [
    '오늘 밤 휴대폰을 침실 밖에 두기',
    '스트레스가 오르면 10분간 바깥 바람 쐬기',
    '반응하기 전에 충동 타이머 2분 동안 멈추기',
    '저녁 스마트폰 대신 독서나 기도로 채우기',
  ],
  id: [
    'Menjauhkan ponsel dari kamar tidur malam ini',
    'Keluar ruangan 10 menit jika stres meningkat',
    'Berhenti 2 menit di timer dorongan sebelum bereaksi',
    'Mengganti scroll malam dengan membaca atau berdoa',
  ],
  vi: [
    'Để điện thoại ngoài phòng ngủ tối nay',
    'Ra ngoài đi bộ 10 phút nếu căng thẳng tăng lên',
    'Dừng lại 2 phút với bộ đếm trước khi phản ứng',
    'Thay việc lướt màn hình buổi tối bằng đọc sách hoặc cầu nguyện',
  ],
  af: [
    'Hou my foon vannag uit die slaapkamer uit',
    'Stap 10 minute buite rond as stres styg',
    'Pouseer 2 minute met Drang-tydhouer voor ek reageer',
    'Vervang aand-blaai met lees of gebed',
  ],
  zu: [
    'Gcina ifoni yami ngaphandle kwegumbi lokulala namuhla ebusuku',
    'Phuma uhambe imizuzu eyi-10 uma ingcindezi ikhula',
    'Misa imizuzu emi-2 ngesibali sesilingo ngaphambi kokusabela',
    'Shintsha ukuskrola kwasebusuku ngokufunda noma umthandazo',
  ],
  sw: [
    'Kuacha simu yangu nje ya chumba cha kulala usiku huu',
    'Kutoka nje dakika 10 msongo ukiongezeka',
    'Kusimama dakika 2 kwenye Kipima Muda kabla ya kuchukua hatua',
    'Kubadilisha kutazama simu jioni kwa kusoma au kuomba',
  ],
};

const VOICE_PROMPTS_TRANSLATIONS: Partial<
  Record<Exclude<LanguageCode, 'en'>, VoicePromptsBundle>
> = {
  es: {
    quickPrompts: [
      'Siento una tentación muy fuerte ahora. Ayúdame a mantenerme firme.',
      'Recuérdame por qué vale la pena esta lucha.',
      'Ora conmigo para que mi mente recupere la paz.',
    ],
    defaultInitialPrompt:
      'Enfrento una tentación fuerte ahora mismo y me cuesta mantenerme firme. Háblame con palabras amables y valientes para superar este momento.',
  },
  fr: {
    quickPrompts: [
      'Je ressens une forte tentation en ce moment. Aide-moi à tenir bon.',
      'Rappelle-moi pourquoi ce combat en vaut la peine.',
      'Prie avec moi pour que mon esprit retrouve la paix.',
    ],
    defaultInitialPrompt:
      'Je traverse une forte pulsion en ce moment et j’ai du mal à tenir bon. Parle-moi avec douceur et courage pour surmonter cet instant.',
  },
  pt: {
    quickPrompts: [
      'Estou sentindo uma tentação forte agora. Ajude-me a permanecer firme.',
      'Lembre-me por que essa luta vale a pena.',
      'Ore comigo para que minha mente se acalme.',
    ],
    defaultInitialPrompt:
      'Estou enfrentando um impulso forte agora e lutando para permanecer firme. Fale comigo palavras mansas e corajosas para atravessar este momento.',
  },
  de: {
    quickPrompts: [
      'Ich spüre gerade ein starkes Verlangen. Hilf mir, standhaft zu bleiben.',
      'Erinnere mich daran, warum sich dieser Kampf lohnt.',
      'Bete mit mir, damit mein Geist zur Ruhe kommt.',
    ],
    defaultInitialPrompt:
      'Ich stehe gerade vor einer starken Versuchung und kämpfe darum, fest zu bleiben. Sprich mir sanfte, mutige Worte zu.',
  },
  it: {
    quickPrompts: [
      'Sento una forte tentazione adesso. Aiutami a restare saldo.',
      'Ricordami perché vale la pena combattere.',
      'Prega con me affinché la mia mente si plachi.',
    ],
    defaultInitialPrompt:
      'Sto affrontando un forte impulso adesso e fatico a restare saldo. Rivolgimi parole gentili e coraggiose per superare questo momento.',
  },
  nl: {
    quickPrompts: [
      'Ik voel nu een sterke drang. Help mij stand te houden.',
      'Herinner mij eraan waarom deze strijd de moeite waard is.',
      'Bid met mij zodat mijn gedachten tot rust komen.',
    ],
    defaultInitialPrompt:
      'Ik ervaar nu een sterke drang en vind het moeilijk vol te houden. Spreek milde, moedige woorden om dit moment door te komen.',
  },
  pl: {
    quickPrompts: [
      'Czuję teraz silną pokusę. Pomóż mi wytrwać.',
      'Przypomnij mi, dlaczego ta walka ma sens.',
      'Módl się ze mną, aby mój umysł się uspokoił.',
    ],
    defaultInitialPrompt:
      'Zmagam się teraz z silną pokusą i trudno mi wytrwać. Przemów do mnie łagodnymi, odważnymi słowami.',
  },
  ru: {
    quickPrompts: [
      'Сейчас я чувствую сильное искушение. Помоги мне устоять.',
      'Напомни мне, ради чего стоит эта борьба.',
      'Помолись со мной, чтобы ум обрел покой.',
    ],
    defaultInitialPrompt:
      'Прямо сейчас я сталкиваюсь с сильным порывом и мне трудно удержаться. Скажи мне добрые и ободряющие слова, чтобы пережить этот миг.',
  },
  tr: {
    quickPrompts: [
      'Şu an çok güçlü bir istek hissediyorum. Kararlı kalmama yardım et.',
      'Bu mücadelenin neden buna değdiğini bana hatırlat.',
      'Zihnimin sakinleşmesi için benimle dua et.',
    ],
    defaultInitialPrompt:
      'Şu anda güçlü bir dürtüyle yüzleşiyorum ve direnmekte zorlanıyorum. Bu anı atlatmam için bana şefkatli ve cesaret verici sözler söyle.',
  },
  ar: {
    quickPrompts: [
      'أشعر برغبة قوية الآن. ساعدني على الثبات.',
      'ذكّرني لماذا يستحق هذا الجهاد الصمود.',
      'صلِّ معي حتى يهدأ قلبي وفكري.',
    ],
    defaultInitialPrompt:
      'أواجه رغبة قوية الآن وأجد صعوبة في الثبات. تحدّث إليّ بكلمات دافئة ومشجعة لأتجاوز هذه اللحظة.',
  },
  hi: {
    quickPrompts: [
      'मैं अभी बहुत तीव्र आवेग महसूस कर रहा हूँ। स्थिर रहने में मेरी मदद करें।',
      'मुझे याद दिलाएं कि यह संघर्ष क्यों सार्थक है।',
      'मेरे साथ प्रार्थना करें ताकि मेरा मन शांत हो जाए।',
    ],
    defaultInitialPrompt:
      'मैं अभी एक तीव्र प्रलोभन का सामना कर रहा हूँ। कृपया मुझे इस पल से पार पाने के लिए शांत और साहस भरे शब्द बोलें।',
  },
  zh: {
    quickPrompts: [
      '我现在感受到很强烈的冲动，请帮助我站稳。',
      '请提醒我为什么这场坚持值得下去。',
      '请与我一同祷告，让我的心安静下来。',
    ],
    defaultInitialPrompt:
      '我现在面对很强的诱惑，很难独自站稳。请对我说温和而坚定有力的话，帮助我度过这一刻。',
  },
  ja: {
    quickPrompts: [
      '今とても強い衝動を感じています。踏みとどまれるよう助けてください。',
      'なぜこの戦いに価値があるのか思い出させてください。',
      '心が静まるように一緒に祈ってください。',
    ],
    defaultInitialPrompt:
      '今、強い誘惑に直面して踏みとどまるのが苦しいです。この瞬間を乗り越えるための優しく力強い言葉を語ってください。',
  },
  ko: {
    quickPrompts: [
      '지금 강한 충동이 밀려옵니다. 굳게 설 수 있도록 도와주세요.',
      '이 싸움이 왜 가치 있는지 다시 떠올리게 해주세요.',
      '제 마음이 평안해지도록 함께 기도해주세요.',
    ],
    defaultInitialPrompt:
      '지금 강한 유혹 앞에 서 있어 버티기가 힘듭니다. 이 순간을 잘 이겨낼 수 있도록 따뜻하고 용기 있는 말씀을 들려주세요.',
  },
  id: {
    quickPrompts: [
      'Saya merasakan dorongan kuat sekarang. Bantu saya bertahan teguh.',
      'Ingatkan saya mengapa perjuangan ini sangat berarti.',
      'Berdoalah bersama saya agar pikiran saya menjadi tenang.',
    ],
    defaultInitialPrompt:
      'Saya sedang menghadapi godaan berat sekarang dan berjuang untuk bertahan. Ucapkan kata-kata yang lembut dan menguatkan untuk melewati momen ini.',
  },
  vi: {
    quickPrompts: [
      'Con đang cảm thấy cơn thôi thúc rất mạnh lúc này. Xin giúp con đứng vững.',
      'Xin nhắc con nhớ vì sao cuộc chiến này đáng giá.',
      'Xin cầu nguyện cùng con để tâm trí được bình an.',
    ],
    defaultInitialPrompt:
      'Con đang đối diện với một cơn cám dỗ mạnh và cố gắng đứng vững. Xin phán cùng con những lời dịu dàng và đầy sức mạnh để vượt qua lúc này.',
  },
  af: {
    quickPrompts: [
      'Ek ervaar nou ’n sterk drang. Help my om vas te staan.',
      'Herinner my hoekom hierdie stryd die moeite werd is.',
      'Bid saam met my sodat my gemoed tot rus kom.',
    ],
    defaultInitialPrompt:
      'Ek staar nou ’n sterk versoeking in die gesig en sukkel om vas te staan. Spreek asseblief sagte, moedige woorde om my deur hierdie oomblik te help.',
  },
  zu: {
    quickPrompts: [
      'Ngizwa isilingo esinamandla manje. Ngisize ngime ngiqinile.',
      'Ngikhumbuze ukuthi kungani lo mzabalazo ubalulekile.',
      'Khuleka nami ukuze ingqondo yami izole.',
    ],
    defaultInitialPrompt:
      'Ngibhekene nesilingo esinamandla manje futhi kunzima ukuma ngiqinile. Ngicela ukhulume nami amazwi athambile nanesibindi angisize ngidlule kulo mzuzu.',
  },
  sw: {
    quickPrompts: [
      'Nahisi msukumo mkali sasa hivi. Nisaidie kusimama imara.',
      'Nikumbushe kwa nini pambano hili lina thamani kubwa.',
      'Omba pamoja nami ili akili yangu itulie.',
    ],
    defaultInitialPrompt:
      'Ninakabiliwa na jaribu kali sasa hivi na nahangaika kusimama imara. Tafadhali sema maneno ya upole na ujasiri yanisaidie kushinda wakati huu.',
  },
};

export function getLocalizedMilestones(lang: LanguageCode): MilestoneBadge[] {
  if (lang === 'en') return MILESTONE_BADGES;
  const map = MILESTONE_TRANSLATIONS[lang];
  if (!map) return MILESTONE_BADGES;
  return MILESTONE_BADGES.map((badge) => {
    const ov = map[badge.id];
    return ov
      ? {
          ...badge,
          title: ov.title,
          description: ov.description,
          celebrationMessage: ov.celebrationMessage,
        }
      : badge;
  });
}

export function getLocalizedEmergencyRoutines(
  lang: LanguageCode
): EmergencyRoutineItem[] {
  if (lang === 'en') return EN_ROUTINES;
  return ROUTINE_TRANSLATIONS[lang] ?? EN_ROUTINES;
}

export function getLocalizedPresetIntentions(lang: LanguageCode): string[] {
  if (lang === 'en') return EN_INTENTIONS;
  return INTENTION_TRANSLATIONS[lang] ?? EN_INTENTIONS;
}

export function getLocalizedVoicePrompts(
  lang: LanguageCode
): VoicePromptsBundle {
  if (lang === 'en') return EN_VOICE_PROMPTS;
  return VOICE_PROMPTS_TRANSLATIONS[lang] ?? EN_VOICE_PROMPTS;
}
