import { SCRIPTURES, DAILY_REFLECTIONS, URGE_SURF_PROMPTS } from '../../data/scriptures';
import { LanguageCode } from '../types';

export interface TranslatedVerseText {
  text: string;
  ref: string;
}

export const SCRIPTURE_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Record<string, TranslatedVerseText>
> = {
  es: {
    '1cor-10-13': {
      ref: '1 Corintios 10:13',
      text: 'No les ha sobrevenido ninguna tentación que no sea común a los hombres. Fiel es Dios, quien no permitirá que sean tentados más allá de lo que pueden soportar, sino que con la tentación dará también la salida.',
    },
    'psalm-101-3': {
      ref: 'Salmos 101:3',
      text: 'No pondré delante de mis ojos cosa indigna.',
    },
    'job-31-1': {
      ref: 'Job 31:1',
      text: 'Hice pacto con mis ojos de no mirar con lujuria.',
    },
    '2tim-2-22': {
      ref: '2 Timoteo 2:22',
      text: 'Huye de las pasiones juveniles y sigue la justicia, la fe, el amor y la paz.',
    },
    'james-4-7': {
      ref: 'Santiago 4:7',
      text: 'Sométanse, pues, a Dios. Resistan al diablo, y él huirá de ustedes.',
    },
    'matt-5-8': {
      ref: 'Mateo 5:8',
      text: 'Bienaventurados los de limpio corazón, porque ellos verán a Dios.',
    },
    'rom-13-14': {
      ref: 'Romanos 13:14',
      text: 'Revístanse del Señor Jesucristo y no piensen en cómo satisfacer los deseos de la carne.',
    },
    'gal-5-16': {
      ref: 'Gálatas 5:16',
      text: 'Vivan por el Espíritu, y así no satisfarán los deseos de la carne.',
    },
    'psalm-119-37': {
      ref: 'Salmos 119:37',
      text: 'Aparta mis ojos de cosas vanas; dame vida conforme a tu palabra.',
    },
    'prov-4-25': {
      ref: 'Proverbios 4:25',
      text: 'Miren tus ojos hacia adelante, y fíjese tu mirada en lo que está frente a ti.',
    },
    'isa-26-3': {
      ref: 'Isaías 26:3',
      text: 'Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera, porque en ti ha confiado.',
    },
    'phil-4-8': {
      ref: 'Filipenses 4:8',
      text: 'Todo lo que es verdadero, todo lo noble, todo lo justo, todo lo puro, todo lo amable, todo lo digno de admiración, en eso piensen.',
    },
  },
  fr: {
    '1cor-10-13': {
      ref: '1 Corinthiens 10:13',
      text: 'Aucune tentation ne vous est survenue qui n’ait été humaine, et Dieu est fidèle : il ne permettra pas que vous soyez tentés au-delà de vos forces, mais avec la tentation il préparera aussi le moyen d’en sortir.',
    },
    'psalm-101-3': {
      ref: 'Psaume 101:3',
      text: 'Je ne mettrai rien de mauvais devant mes yeux.',
    },
    'job-31-1': {
      ref: 'Job 31:1',
      text: 'J’avais fait un pacte avec mes yeux de ne pas arrêter mon regard avec convoitise.',
    },
    '2tim-2-22': {
      ref: '2 Timothée 2:22',
      text: 'Fuis les passions de la jeunesse et recherche la justice, la foi, l’amour et la paix.',
    },
    'james-4-7': {
      ref: 'Jacques 4:7',
      text: 'Soumettez-vous donc à Dieu ; résistez au diable, et il fuira loin de vous.',
    },
    'matt-5-8': {
      ref: 'Matthieu 5:8',
      text: 'Heureux ceux qui ont le cœur pur, car ils verront Dieu.',
    },
    'rom-13-14': {
      ref: 'Romains 13:14',
      text: 'Revêtez-vous du Seigneur Jésus-Christ et ne vous préoccupez pas de satisfaire les désirs de la chair.',
    },
    'gal-5-16': {
      ref: 'Galates 5:16',
      text: 'Marchez selon l’Esprit, et vous n’accomplirez pas les désirs de la chair.',
    },
    'psalm-119-37': {
      ref: 'Psaume 119:37',
      text: 'Détourne mes yeux de ce qui est vain ; fais-moi vivre dans ta voie.',
    },
    'prov-4-25': {
      ref: 'Proverbes 4:25',
      text: 'Que tes yeux regardent en face, et que ton regard se dirige droit devant toi.',
    },
    'isa-26-3': {
      ref: 'Ésaïe 26:3',
      text: 'À celui qui est ferme dans ses sentiments tu assures la paix, la paix, parce qu’il se confie en toi.',
    },
    'phil-4-8': {
      ref: 'Philippiens 4:8',
      text: 'Tout ce qui est vrai, honorable, juste, pur, aimable, digne de louange : voilà ce qui doit occuper vos pensées.',
    },
  },
  pt: {
    '1cor-10-13': {
      ref: '1 Coríntios 10:13',
      text: 'Não veio sobre vocês tentação que não fosse humana. Mas Deus é fiel e não permitirá que sejam tentados além do que podem suportar; junto com a tentação, providenciará o escape.',
    },
    'psalm-101-3': {
      ref: 'Salmos 101:3',
      text: 'Não porei coisa indigna diante dos meus olhos.',
    },
    'job-31-1': {
      ref: 'Jó 31:1',
      text: 'Fiz aliança com os meus olhos para não olhar com cobiça.',
    },
    '2tim-2-22': {
      ref: '2 Timóteo 2:22',
      text: 'Fuja das paixões da juventude e siga a justiça, a fé, o amor e a paz.',
    },
    'james-4-7': {
      ref: 'Tiago 4:7',
      text: 'Sujeitem-se a Deus. Resistam ao diabo, e ele fugirá de vocês.',
    },
    'matt-5-8': {
      ref: 'Mateus 5:8',
      text: 'Bem-aventurados os puros de coração, pois verão a Deus.',
    },
    'rom-13-14': {
      ref: 'Romanos 13:14',
      text: 'Revistam-se do Senhor Jesus Cristo e não fiquem planejando satisfazer os desejos da carne.',
    },
    'gal-5-16': {
      ref: 'Gálatas 5:16',
      text: 'Andem no Espírito e jamais satisfarão os desejos da carne.',
    },
    'psalm-119-37': {
      ref: 'Salmos 119:37',
      text: 'Desvia os meus olhos das coisas vãs; preserva-me a vida segundo a tua palavra.',
    },
    'prov-4-25': {
      ref: 'Provérbios 4:25',
      text: 'Olhem os teus olhos para frente, e a tua vista seja firme diante de ti.',
    },
    'isa-26-3': {
      ref: 'Isaías 26:3',
      text: 'Tu conservarás em perfeita paz aquele cuja mente está firme em ti, porque em ti confia.',
    },
    'phil-4-8': {
      ref: 'Filipenses 4:8',
      text: 'Tudo o que é verdadeiro, nobre, justo, puro, amável e de boa fama, seja isso o que ocupe o vosso pensamento.',
    },
  },
  de: {
    '1cor-10-13': {
      ref: '1. Korinther 10,13',
      text: 'Es hat euch bisher nur menschliche Versuchung getroffen. Gott ist treu: Er lässt euch nicht über eure Kraft versucht werden, sondern schafft mit der Versuchung auch den Ausweg.',
    },
    'psalm-101-3': {
      ref: 'Psalm 101,3',
      text: 'Ich nehme mir nichts Böses vor meine Augen.',
    },
    'job-31-1': {
      ref: 'Hiob 31,1',
      text: 'Ich habe einen Bund mit meinen Augen geschlossen, nicht begehrlich zu blicken.',
    },
    '2tim-2-22': {
      ref: '2. Timotheus 2,22',
      text: 'Fliehe die Begierden der Jugend; jage aber nach Gerechtigkeit, Glauben, Liebe und Frieden.',
    },
    'james-4-7': {
      ref: 'Jakobus 4,7',
      text: 'Ordnet euch Gott unter, widersteht dem Teufel, so flieht er von euch.',
    },
    'matt-5-8': {
      ref: 'Matthäus 5,8',
      text: 'Selig sind, die reinen Herzens sind; denn sie werden Gott schauen.',
    },
    'rom-13-14': {
      ref: 'Römer 13,14',
      text: 'Zieht den Herrn Jesus Christus an und pflegt das Fleisch nicht so, dass Begierden geweckt werden.',
    },
    'gal-5-16': {
      ref: 'Galater 5,16',
      text: 'Lebt im Geist, so werdet ihr das Begehren des Fleisches nicht vollbringen.',
    },
    'psalm-119-37': {
      ref: 'Psalm 119,37',
      text: 'Wende meine Augen ab vom Nichtigen; belebe mich durch dein Wort.',
    },
    'prov-4-25': {
      ref: 'Sprüche 4,25',
      text: 'Lass deine Augen geradeaus schauen und deinen Blick fest nach vorn gerichtet sein.',
    },
    'isa-26-3': {
      ref: 'Jesaja 26,3',
      text: 'Wer festen Sinnes ist, dem bewahrst du Frieden, weil er auf dich vertraut.',
    },
    'phil-4-8': {
      ref: 'Philipper 4,8',
      text: 'Alles, was wahr, ehrbar, gerecht, rein, liebenswert und lobenswert ist — darauf richtet eure Gedanken.',
    },
  },
  it: {
    '1cor-10-13': {
      ref: '1 Corinzi 10:13',
      text: 'Nessuna tentazione vi ha colto che non sia umana; Dio è fedele e non permetterà che siate tentati oltre le vostre forze, ma con la tentazione vi darà anche la via d’uscita.',
    },
    'psalm-101-3': {
      ref: 'Salmi 101:3',
      text: 'Non porrò davanti ai miei occhi alcuna cosa malvagia.',
    },
    'job-31-1': {
      ref: 'Giobbe 31:1',
      text: 'Ho stretto un patto con i miei occhi di non guardare con desiderio impuro.',
    },
    '2tim-2-22': {
      ref: '2 Timoteo 2:22',
      text: 'Fuggi le passioni giovanili e ricerca la giustizia, la fede, l’amore e la pace.',
    },
    'james-4-7': {
      ref: 'Giacomo 4:7',
      text: 'Sottomettetevi dunque a Dio; resistete al diavolo, ed egli fuggirà da voi.',
    },
    'matt-5-8': {
      ref: 'Matteo 5:8',
      text: 'Beati i puri di cuore, perché vedranno Dio.',
    },
    'rom-13-14': {
      ref: 'Romani 13:14',
      text: 'Rivestitevi del Signore Gesù Cristo e non preoccupatevi di soddisfare i desideri della carne.',
    },
    'gal-5-16': {
      ref: 'Galati 5:16',
      text: 'Camminate secondo lo Spirito e non soddisferete i desideri della carne.',
    },
    'psalm-119-37': {
      ref: 'Salmi 119:37',
      text: 'Distogli i miei occhi dalle cose vane; fammi vivere secondo la tua parola.',
    },
    'prov-4-25': {
      ref: 'Proverbi 4:25',
      text: 'I tuoi occhi guardino diritto davanti a te.',
    },
    'isa-26-3': {
      ref: 'Isaia 26:3',
      text: 'A chi ha mente salda tu conservi la pace perfetta, perché confida in te.',
    },
    'phil-4-8': {
      ref: 'Filippesi 4:8',
      text: 'Tutto ciò che è vero, nobile, giusto, puro, amabile e onorevole, sia oggetto dei vostri pensieri.',
    },
  },
  nl: {
    '1cor-10-13': {
      ref: '1 Korintiërs 10:13',
      text: 'U hebt geen verzoeking te verduren gehad die niet menselijk is. God is getrouw; Hij zal niet toelaten dat u boven uw krachten wordt verzocht, maar geeft met de verzoeking ook de uitweg.',
    },
    'psalm-101-3': {
      ref: 'Psalm 101:3',
      text: 'Ik zal niets wat verderfelijk is voor mijn ogen zetten.',
    },
    'job-31-1': {
      ref: 'Job 31:1',
      text: 'Ik heb een verbond gesloten met mijn ogen om niet begerig te kijken.',
    },
    '2tim-2-22': {
      ref: '2 Timoteüs 2:22',
      text: 'Ontvlucht de begeerten van de jeugd en jaag naar gerechtigheid, geloof, liefde en vrede.',
    },
    'james-4-7': {
      ref: 'Jakobus 4:7',
      text: 'Onderwerp u aan God. Bied weerstand aan de duivel, en hij zal van u wegvluchten.',
    },
    'matt-5-8': {
      ref: 'Matteüs 5:8',
      text: 'Zalig zijn de reinen van hart, want zij zullen God zien.',
    },
    'rom-13-14': {
      ref: 'Romeinen 13:14',
      text: 'Bekleed u met de Heere Jezus Christus en verzorg het vlees niet om begeerten op te wekken.',
    },
    'gal-5-16': {
      ref: 'Galaten 5:16',
      text: 'Wandel door de Geest en u zult de begeerte van het vlees zeker niet volbrengen.',
    },
    'psalm-119-37': {
      ref: 'Psalm 119:37',
      text: 'Wend mijn ogen af van wat waardeloos is; maak mij levend door uw woord.',
    },
    'prov-4-25': {
      ref: 'Spreuken 4:25',
      text: 'Laat uw ogen recht vooruit kijken en uw blik strak op wat voor u ligt richten.',
    },
    'isa-26-3': {
      ref: 'Jesaja 26:3',
      text: 'Wie standvastig is van zin bewaart U in volkomen vrede, omdat hij op U vertrouwt.',
    },
    'phil-4-8': {
      ref: 'Filippenzen 4:8',
      text: 'Al wat waar, eerbaar, rechtvaardig, rein, lieflijk en welluidend is — bedenk dat.',
    },
  },
  pl: {
    '1cor-10-13': {
      ref: '1 Koryntian 10:13',
      text: 'Nie nawiedziła was pokusa przekraczająca siły ludzkie; wierny jest Bóg i nie dopuści, abyście byli kuszeni ponad siły, lecz z pokusą da też wyjście.',
    },
    'psalm-101-3': {
      ref: 'Psalm 101:3',
      text: 'Nie postawię przed oczami mymi żadnej rzeczy niegodziwej.',
    },
    'job-31-1': {
      ref: 'Hioba 31:1',
      text: 'Zawarłem przymierze ze swymi oczami, by nie patrzeć pożądliwie.',
    },
    '2tim-2-22': {
      ref: '2 Tymoteusza 2:22',
      text: 'Uciekaj przed młodzieńczymi pożądliwościami, a zabiegaj o sprawiedliwość, wiarę, miłość i pokój.',
    },
    'james-4-7': {
      ref: 'Jakuba 4:7',
      text: 'Poddajcie się więc Bogu, przeciwstawcie się diabłu, a ucieknie od was.',
    },
    'matt-5-8': {
      ref: 'Mateusza 5:8',
      text: 'Błogosławieni czystego serca, albowiem oni Boga oglądać będą.',
    },
    'rom-13-14': {
      ref: 'Rzymian 13:14',
      text: 'Obleczcie się w Pana Jezusa Chrystusa i nie troszczcie się o ciało, by zaspokajać jego żądze.',
    },
    'gal-5-16': {
      ref: 'Galatów 5:16',
      text: 'Postępujcie według Ducha, a nie spełnicie pożądania ciała.',
    },
    'psalm-119-37': {
      ref: 'Psalm 119:37',
      text: 'Odwróć moje oczy od tego, co marne; zachowaj mnie przy życiu według Twojego słowa.',
    },
    'prov-4-25': {
      ref: 'Przysłów 4:25',
      text: 'Niech twoje oczy patrzą prosto przed siebie.',
    },
    'isa-26-3': {
      ref: 'Izajasza 26:3',
      text: 'Człowieka o niezłomnym umyśle zachowasz w pełnym pokoju, bo Tobie zaufał.',
    },
    'phil-4-8': {
      ref: 'Filipian 4:8',
      text: 'Wszystko, co prawdziwe, godne, sprawiedliwe, czyste, miłe i chwalebne — o tym rozmyślajcie.',
    },
  },
  ru: {
    '1cor-10-13': {
      ref: '1 Коринфянам 10:13',
      text: 'Вас постигло искушение не иное, как человеческое; и верен Бог, Который не попустит вам быть искушаемыми сверх сил, но при искушении даст и облегчение.',
    },
    'psalm-101-3': {
      ref: 'Псалом 100:3',
      text: 'Не положу пред очами моими вещи непотребной.',
    },
    'job-31-1': {
      ref: 'Иов 31:1',
      text: 'Завет положил я с глазами моими, чтобы не помышлять мне с вожделением.',
    },
    '2tim-2-22': {
      ref: '2 Тимофею 2:22',
      text: 'Юношеских похотей убегай, а держись правды, веры, любви, мира.',
    },
    'james-4-7': {
      ref: 'Иакова 4:7',
      text: 'Покоритесь Богу; противостаньте диаволу, и убежит от вас.',
    },
    'matt-5-8': {
      ref: 'Матфея 5:8',
      text: 'Блаженны чистые сердцем, ибо они Бога узрят.',
    },
    'rom-13-14': {
      ref: 'Римлянам 13:14',
      text: 'Облекитесь в Господа Иисуса Христа, и попечения о плоти не превращайте в похоти.',
    },
    'gal-5-16': {
      ref: 'Галатам 5:16',
      text: 'Поступайте по духу, и вы не будете исполнять вожделений плоти.',
    },
    'psalm-119-37': {
      ref: 'Псалом 118:37',
      text: 'Отврати очи мои, чтобы не видеть суеты; животвори меня на пути Твоем.',
    },
    'prov-4-25': {
      ref: 'Притчи 4:25',
      text: 'Глаза твои пусть прямо смотрят, и ресницы твои да направлены будут прямо пред тобою.',
    },
    'isa-26-3': {
      ref: 'Исаия 26:3',
      text: 'Твердого духом Ты хранишь в совершенном мире, ибо на Тебя уповает он.',
    },
    'phil-4-8': {
      ref: 'Филиппийцам 4:8',
      text: 'Что только истинно, что честно, что справедливо, что чисто, что любезно — о том помышляйте.',
    },
  },
  tr: {
    '1cor-10-13': {
      ref: '1. Korintliler 10:13',
      text: 'Karşılaştığınız her ayartma insanlara özgüdür. Tanrı sadıktır; gücünüzü aşan biçimde denenmenize izin vermez, ayartmayla birlikte çıkış yolunu da sağlar.',
    },
    'psalm-101-3': {
      ref: 'Mezmurlar 101:3',
      text: 'Gözlerimin önüne alçakça hiçbir şey koymam.',
    },
    'job-31-1': {
      ref: 'Eyüp 31:1',
      text: 'Gözlerimle antlaşma yaptım, şehvetle bakmamaya karar verdim.',
    },
    '2tim-2-22': {
      ref: '2. Timoteos 2:22',
      text: 'Gençlik tutkularından kaç; doğruluğun, imanın, sevginin ve esenliğin ardından koş.',
    },
    'james-4-7': {
      ref: 'Yakup 4:7',
      text: 'Tanrı’ya bağımlı olun. İblis’e karşı direnin, sizden kaçacaktır.',
    },
    'matt-5-8': {
      ref: 'Matta 5:8',
      text: 'Ne mutlu yüreği temiz olanlara! Çünkü onlar Tanrı’yı görecekler.',
    },
    'rom-13-14': {
      ref: 'Romalılar 13:14',
      text: 'Rab İsa Mesih’i kuşanın; benliğin tutkularını doyurmayı tasarlamayın.',
    },
    'gal-5-16': {
      ref: 'Galatyalılar 5:16',
      text: 'Ruh’la yürüyün, o zaman benliğin arzularını yerine getirmezsiniz.',
    },
    'psalm-119-37': {
      ref: 'Mezmurlar 119:37',
      text: 'Gözlerimi boş şeylerden çevir; yolunda bana yaşam ver.',
    },
    'prov-4-25': {
      ref: 'Özdeyişler 4:25',
      text: 'Gözlerin hep ileriye baksın, bakışların önüne odaklansın.',
    },
    'isa-26-3': {
      ref: 'Yeşaya 26:3',
      text: 'Sana güvenen, düşüncesinde sarsılmayan kişiyi tam esenlikte tutarsın.',
    },
    'phil-4-8': {
      ref: 'Filipililer 4:8',
      text: 'Doğru, soylu, adil, pak, sevimli ve övgüye değer ne varsa onu düşünün.',
    },
  },
  ar: {
    '1cor-10-13': {
      ref: '1 كورنثوس 10:13',
      text: 'لم تصبكم تجربة إلا بشرية. ولكن الله أمين، الذي لا يدعكم تجربون فوق ما تستطيعون، بل سيجعل مع التجربة أيضاً المنفذ لتستطيعوا أن تحتملوا.',
    },
    'psalm-101-3': {
      ref: 'مزمور 101:3',
      text: 'لا أضع قدام عيني أمراً رديئاً.',
    },
    'job-31-1': {
      ref: 'أيوب 31:1',
      text: 'عهداً قطعت لعيني، فكيف أتطلع بشهوة.',
    },
    '2tim-2-22': {
      ref: '2 تيموثاوس 2:22',
      text: 'أما الشهوات الشبابية فاهرب منها، واتبع البر والإيمان والمحبة والسلام.',
    },
    'james-4-7': {
      ref: 'يعقوب 4:7',
      text: 'فاخضعوا لله. قاوموا إبليس فيهرب منكم.',
    },
    'matt-5-8': {
      ref: 'متى 5:8',
      text: 'طوبى للأنقياء القلب، لأنهم يعاينون الله.',
    },
    'rom-13-14': {
      ref: 'رومية 13:14',
      text: 'البسوا الرب يسوع المسيح، ولا تصنعوا تدبيراً للجسد لأجل الشهوات.',
    },
    'gal-5-16': {
      ref: 'غلاطية 5:16',
      text: 'اسلكوا بالروح فلا تكملوا شهوة الجسد.',
    },
    'psalm-119-37': {
      ref: 'مزمور 119:37',
      text: 'حول عيني عن النظر إلى الباطل. في طريقك أحيني.',
    },
    'prov-4-25': {
      ref: 'أمثال 4:25',
      text: 'لتنظر عيناك إلى قدامك، وأجفانك إلى أمامك مستقيماً.',
    },
    'isa-26-3': {
      ref: 'إشعياء 26:3',
      text: 'ذو الرأي الممكن تحفظه سالماً سالماً، لأنه عليك متوكل.',
    },
    'phil-4-8': {
      ref: 'فيلبي 4:8',
      text: 'كل ما هو حق، كل ما هو جليل، كل ما هو عادل، كل ما هو طاهر، كل ما هو مسر... ففي هذه افتكروا.',
    },
  },
  hi: {
    '1cor-10-13': {
      ref: '1 कुरिन्थियों 10:13',
      text: 'तुम किसी ऐसी परीक्षा में नहीं पड़े, जो मनुष्य के सहने से बाहर हो; परमेश्वर विश्वासयोग्य है, वह तुम्हें सामर्थ्य से बाहर परीक्षा में न पड़ने देगा, वरन निकलने का मार्ग भी बनाएगा।',
    },
    'psalm-101-3': {
      ref: 'भजन संहिता 101:3',
      text: 'मैं अपनी आँखों के सामने कोई निकम्मी वस्तु न रखूँगा।',
    },
    'job-31-1': {
      ref: 'अय्यूब 31:1',
      text: 'मैंने अपनी आँखों से वाचा बाँधी है कि कुदृष्टि न डालूँगा।',
    },
    '2tim-2-22': {
      ref: '2 तीमुथियुस 2:22',
      text: 'जवानी की अभिलाषाओं से भाग; और धर्म, विश्वास, प्रेम और मेल-मिलाप का पीछा कर।',
    },
    'james-4-7': {
      ref: 'याकूब 4:7',
      text: 'परमेश्वर के आधीन हो जाओ; शैतान का सामना करो, तो वह तुम्हारे पास से भाग निकलेगा।',
    },
    'matt-5-8': {
      ref: 'मत्ती 5:8',
      text: 'धन्य हैं वे, जिनके मन शुद्ध हैं, क्योंकि वे परमेश्वर को देखेंगे।',
    },
    'rom-13-14': {
      ref: 'रोमियों 13:14',
      text: 'प्रभु यीशु मसीह को पहिन लो, और शरीर की अभिलाषाओं को पूरा करने का उपाय न करो।',
    },
    'gal-5-16': {
      ref: 'गलातियों 5:16',
      text: 'आत्मा के अनुसार चलो, तो तुम शरीर की लालसा किसी रीति से पूरी न करोगे।',
    },
    'psalm-119-37': {
      ref: 'भजन संहिता 119:37',
      text: 'मेरी आँखों को व्यर्थ वस्तुओं के देखने से फेर दे; अपने वचन के अनुसार मुझे जिलाए रख।',
    },
    'prov-4-25': {
      ref: 'नीतिवचन 4:25',
      text: 'तेरी आँखें सामने ही की ओर लगी रहें और तेरी पलकें आगे की ओर ही देखें।',
    },
    'isa-26-3': {
      ref: 'यशायाह 26:3',
      text: 'जिसका मन तुझ में धीरज धरे हुए है, उसकी तू पूर्ण शान्ति के साथ रक्षा करता है।',
    },
    'phil-4-8': {
      ref: 'फिलिप्पियों 4:8',
      text: 'जो बातें सत्य हैं, आदरणीय हैं, उचित हैं, पवित्र हैं, सुहावनी हैं और मनभावनी हैं — उन्हीं पर ध्यान लगाया करो।',
    },
  },
  zh: {
    '1cor-10-13': {
      ref: '哥林多前书 10:13',
      text: '你们所遇见的试探，无非是人所能受的。神是信实的，必不叫你们受试探过于所能受的；在受试探的时候，总要给你们开一条出路。',
    },
    'psalm-101-3': {
      ref: '诗篇 101:3',
      text: '邪僻的事，我都不摆在我眼前。',
    },
    'job-31-1': {
      ref: '约伯记 31:1',
      text: '我与眼睛立约，绝不以邪念瞻望。',
    },
    '2tim-2-22': {
      ref: '提摩太后书 2:22',
      text: '你要逃避少年的私欲，同那清心祷告主的人追求公义、信德、仁爱、和平。',
    },
    'james-4-7': {
      ref: '雅各书 4:7',
      text: '故此，你们要顺服神。务要抵挡魔鬼，魔鬼就必离开你们逃跑了。',
    },
    'matt-5-8': {
      ref: '马太福音 5:8',
      text: '清心的人有福了！因为他们必得见神。',
    },
    'rom-13-14': {
      ref: '罗马书 13:14',
      text: '总要披戴主耶稣基督，不要为肉体安排，去放纵私欲。',
    },
    'gal-5-16': {
      ref: '加拉太书 5:16',
      text: '你们当顺着圣灵而行，就不放纵肉体的情欲了。',
    },
    'psalm-119-37': {
      ref: '诗篇 119:37',
      text: '求你叫我转眼不看虚假，又叫我在你的道中生活。',
    },
    'prov-4-25': {
      ref: '箴言 4:25',
      text: '你的眼目要向前正看，你的眼睛当向前直观。',
    },
    'isa-26-3': {
      ref: '以赛亚书 26:3',
      text: '坚心倚赖你的，你必保守他十分平安，因为他倚靠你。',
    },
    'phil-4-8': {
      ref: '腓立比书 4:8',
      text: '凡是真实的、可敬的、公义的、清洁的、可爱的、有美名的，这些事你们都要思念。',
    },
  },
  ja: {
    '1cor-10-13': {
      ref: 'コリントの信徒への手紙一 10:13',
      text: 'あなたがたを襲った試練で、人間として耐えられないようなものはなかったはずです。神は真実な方です。あなたがたを耐えられないような試練に遭わせることはなさらず、試練と共に脱出の道も備えてくださいます。',
    },
    'psalm-101-3': {
      ref: '詩編 101:3',
      text: 'わたしは邪悪なことを目の前に置かない。',
    },
    'job-31-1': {
      ref: 'ヨブ記 31:1',
      text: 'わたしは自分の目と契約を結んだ。決して情欲を抱いて見つめないと。',
    },
    '2tim-2-22': {
      ref: 'テモテへの手紙二 2:22',
      text: '若いときの情欲を避け、義と信仰と愛と平和を追い求めなさい。',
    },
    'james-4-7': {
      ref: 'ヤコブの手紙 4:7',
      text: '神に従いなさい。悪魔に立ち向かいなさい。そうすれば、悪魔はあなたがたから逃げて行きます。',
    },
    'matt-5-8': {
      ref: 'マタイによる福音書 5:8',
      text: '心の清い人々は、幸いである、その人たちは神を見る。',
    },
    'rom-13-14': {
      ref: 'ローマの信徒への手紙 13:14',
      text: '主イエス・キリストを着なさい。肉の欲を満足させようと思い煩ってはなりません。',
    },
    'gal-5-16': {
      ref: 'ガラテヤの信徒への手紙 5:16',
      text: '霊の導きに従って歩みなさい。そうすれば、決して肉の欲望を満たすようなことはありません。',
    },
    'psalm-119-37': {
      ref: '詩編 119:37',
      text: 'むなしいものからわたしの目をそらせ、あなたの道によってわたしを生かしてください。',
    },
    'prov-4-25': {
      ref: '箴言 4:25',
      text: 'あなたの目をまっすぐ前方に向け、まぶたをあなたの前に向けよ。',
    },
    'isa-26-3': {
      ref: 'イザヤ書 26:3',
      text: '志の堅固な者を、あなたは全き平安のうちに守られます。あなたに信頼しているからです。',
    },
    'phil-4-8': {
      ref: 'フィリピの信徒への手紙 4:8',
      text: 'すべて真実なこと、すべて尊ぶべきこと、すべて正しいこと、すべて清いこと、すべて愛すべきこと、すべて名誉なことに心を留めなさい。',
    },
  },
  ko: {
    '1cor-10-13': {
      ref: '고린도전서 10:13',
      text: '사람이 감당할 시험 밖에는 너희가 당한 것이 없나니 오직 하나님은 미쁘사 너희가 감당하지 못할 시험 당함을 허락하지 아니하시고 시험 당할 즈음에 또한 피할 길을 내사 능히 감당하게 하시느니라.',
    },
    'psalm-101-3': {
      ref: '시편 101:3',
      text: '나는 비천한 것을 내 눈 앞에 두지 아니할 것이요.',
    },
    'job-31-1': {
      ref: '욥기 31:1',
      text: '내가 내 눈과 약속하였나니 어찌 처녀에게 음욕으로 주목하랴.',
    },
    '2tim-2-22': {
      ref: '디모데후서 2:22',
      text: '또한 너는 청년의 정욕을 피하고 의와 믿음과 사랑과 화평을 따르라.',
    },
    'james-4-7': {
      ref: '야고보서 4:7',
      text: '그런즉 너희는 하나님께 복종할지어다 마귀를 대적하라 그리하면 너희를 피하리라.',
    },
    'matt-5-8': {
      ref: '마태복음 5:8',
      text: '마음이 청결한 자는 복이 있나니 그들이 하나님을 볼 것임이요.',
    },
    'rom-13-14': {
      ref: '로마서 13:14',
      text: '오직 주 예수 그리스도로 옷 입고 정욕을 위하여 육신의 일을 도모하지 말라.',
    },
    'gal-5-16': {
      ref: '갈라디아서 5:16',
      text: '내가 이르노니 너희는 성령을 따라 행하라 그리하면 육체의 욕심을 이루지 아니하리라.',
    },
    'psalm-119-37': {
      ref: '시편 119:37',
      text: '내 눈을 돌이켜 허탄한 것을 보지 말게 하시고 주의 길에서 나를 살아나게 하소서.',
    },
    'prov-4-25': {
      ref: '잠언 4:25',
      text: '네 눈은 바로 보며 네 눈꺼풀은 네 앞을 곧게 살펴.',
    },
    'isa-26-3': {
      ref: '이사야 26:3',
      text: '주께서 심지가 견고한 자를 평강하고 평강하도록 지키시리니 이는 그가 주를 신뢰함이니이다.',
    },
    'phil-4-8': {
      ref: '빌립보서 4:8',
      text: '무엇에든지 참되며 무엇에든지 경건하며 무엇에든지 옳으며 무엇에든지 정결하며 무엇에든지 사랑 받을 만하며 칭찬 받을 만한 것들을 생각하라.',
    },
  },
  id: {
    '1cor-10-13': {
      ref: '1 Korintus 10:13',
      text: 'Pencobaan-pencobaan yang kamu alami ialah pencobaan-pencobaan biasa. Sebab Allah setia dan tidak membiarkan kamu dicobai melampaui kekuatanmu, melainkan memberikan jalan keluar.',
    },
    'psalm-101-3': {
      ref: 'Mazmur 101:3',
      text: 'Tiada kutaruh di depan mataku perkara dursila.',
    },
    'job-31-1': {
      ref: 'Ayub 31:1',
      text: 'Aku telah menetapkan syarat bagi mataku agar tidak memandang dengan birahi.',
    },
    '2tim-2-22': {
      ref: '2 Timotius 2:22',
      text: 'Jauhilah nafsu orang muda, kejarlah keadilan, kesetiaan, kasih dan damai.',
    },
    'james-4-7': {
      ref: 'Yakobus 4:7',
      text: 'Karena itu tunduklah kepada Allah, dan lawanlah Iblis, maka ia akan lari dari padamu.',
    },
    'matt-5-8': {
      ref: 'Matius 5:8',
      text: 'Berbahagialah orang yang suci hatinya, karena mereka akan melihat Allah.',
    },
    'rom-13-14': {
      ref: 'Roma 13:14',
      text: 'Kenakanlah Tuhan Yesus Kristus dan janganlah merawat tubuhmu untuk memuaskan keinginannya.',
    },
    'gal-5-16': {
      ref: 'Galatia 5:16',
      text: 'Hiduplah oleh Roh, maka kamu tidak akan menuruti keinginan daging.',
    },
    'psalm-119-37': {
      ref: 'Mazmur 119:37',
      text: 'Lalukanlah mataku dari pada melihat hal yang hampa, hidupkanlah aku dengan jalan-jalan yang Kautunjukkan.',
    },
    'prov-4-25': {
      ref: 'Amsal 4:25',
      text: 'Biarlah matamu memandang terus ke depan dan tatapan matamu tetap ke muka.',
    },
    'isa-26-3': {
      ref: 'Yesaya 26:3',
      text: 'Yang hatinya teguh Kaujagai dengan damai sejahtera, sebab kepada-Mulah ia percaya.',
    },
    'phil-4-8': {
      ref: 'Filipi 4:8',
      text: 'Semua yang benar, mulia, adil, suci, manis, dan sedap didengar — pikirkanlah semuanya itu.',
    },
  },
  vi: {
    '1cor-10-13': {
      ref: '1 Cô-rinh-tô 10:13',
      text: 'Những sự cám dỗ đến cho anh em chẳng có điều nào quá sức loài người. Đức Chúa Trời là thành tín, Ngài chẳng hề cho anh em bị cám dỗ quá sức mình đâu, nhưng luôn mở đường ra cho.',
    },
    'psalm-101-3': {
      ref: 'Thi-thiên 101:3',
      text: 'Tôi sẽ chẳng để sự gian ác nào ở trước mắt tôi.',
    },
    'job-31-1': {
      ref: 'Gióp 31:1',
      text: 'Tôi đã lập giao ước với mắt mình, chẳng hề nhìn ngắm điều ô uế.',
    },
    '2tim-2-22': {
      ref: '2 Ti-mô-thê 2:22',
      text: 'Hãy tránh khỏi tư dục của tuổi trẻ, mà tìm kiếm sự công bình, đức tin, yêu thương và hòa thuận.',
    },
    'james-4-7': {
      ref: 'Gia-cơ 4:7',
      text: 'Vậy hãy phục Đức Chúa Trời; hãy chống trả ma quỷ, thì nó sẽ lánh xa anh em.',
    },
    'matt-5-8': {
      ref: 'Ma-thi-ơ 5:8',
      text: 'Phước cho những kẻ có lòng trong sạch, vì sẽ thấy Đức Chúa Trời.',
    },
    'rom-13-14': {
      ref: 'Rô-ma 13:14',
      text: 'Hãy mặc lấy Đức Chúa Giê-su Christ, chớ chăm nom về xác thịt để làm trọn lòng dục nó.',
    },
    'gal-5-16': {
      ref: 'Ga-la-ti 5:16',
      text: 'Hãy bước đi theo Thánh Linh, chớ hề làm trọn những điều ưa muốn của xác thịt.',
    },
    'psalm-119-37': {
      ref: 'Thi-thiên 119:37',
      text: 'Xin xây mắt tôi khỏi xem những điều hư không, và làm cho tôi được sống trong đường lối Chúa.',
    },
    'prov-4-25': {
      ref: 'Châm-ngôn 4:25',
      text: 'Mắt con hãy ngó ngay trước mặt, và mí mắt con hãy xem thẳng tới trước.',
    },
    'isa-26-3': {
      ref: 'Ê-sai 26:3',
      text: 'Người nào có lòng nương cậy nơi Chúa, thì Ngài sẽ gìn giữ người trong sự bình yên trọn vẹn.',
    },
    'phil-4-8': {
      ref: 'Phi-líp 4:8',
      text: 'Hễ điều chi chân thật, đáng tôn, công bình, thanh sạch, đáng yêu chuộng và có tiếng tốt, thì anh em phải nghĩ đến.',
    },
  },
  af: {
    '1cor-10-13': {
      ref: '1 Korintiërs 10:13',
      text: 'Geen versoeking het julle aangegryp behalwe ’n menslike nie; maar God is getrou, wat nie sal toelaat dat julle bo julle kragte versoek word nie, maar saam met die versoeking ook die uitkoms sal gee.',
    },
    'psalm-101-3': {
      ref: 'Psalm 101:3',
      text: 'Ek sal geen skandelike ding voor my oë stel nie.',
    },
    'job-31-1': {
      ref: 'Job 31:1',
      text: 'Ek het ’n verbond met my oë gesluit om nie begerig op te kyk nie.',
    },
    '2tim-2-22': {
      ref: '2 Timoteus 2:22',
      text: 'Vlug vir die begeerlikhede van die jonkheid en jaag na geregtigheid, geloof, liefde en vrede.',
    },
    'james-4-7': {
      ref: 'Jakobus 4:7',
      text: 'Onderwerp julle dan aan God; weerstaan die duiwel, en hy sal van julle wegvlug.',
    },
    'matt-5-8': {
      ref: 'Matteus 5:8',
      text: 'Salig is die wat rein van hart is, want hulle sal God sien.',
    },
    'rom-13-14': {
      ref: 'Romeine 13:14',
      text: 'Beklee julle met die Here Jesus Christus, en maak geen voorsorg vir die vlees om sy begeerlikhede te bevredig nie.',
    },
    'gal-5-16': {
      ref: 'Galasiërs 5:16',
      text: 'Wandel deur die Gees, dan sal julle nooit die begeerlikheid van die vlees volbring nie.',
    },
    'psalm-119-37': {
      ref: 'Psalm 119:37',
      text: 'Wend my oë af, dat hulle geen nietigheid aanskou nie; maak my lewend deur u woord.',
    },
    'prov-4-25': {
      ref: 'Spreuke 4:25',
      text: 'Laat jou oë reguit kyk en jou ooglede reg voor jou uit.',
    },
    'isa-26-3': {
      ref: 'Jesaja 26:3',
      text: 'U sal iemand wat standvastig is, in volkome vrede bewaar, omdat hy op U vertrou.',
    },
    'phil-4-8': {
      ref: 'Filippense 4:8',
      text: 'Alles wat waar, eerbaar, regverdig, rein, lieflik en loflik is — bedink dit.',
    },
  },
  zu: {
    '1cor-10-13': {
      ref: '1 Korinte 10:13',
      text: 'Anifikelwanga ukulingwa okungenakuthwalwa ngumuntu; uNkulunkulu uthembekile, akayikuvuma ukuba nilingwe ngaphezu kwamandla enu, kodwa kanye nokulingwa uyakunenza nendlela yokuphuma.',
    },
    'psalm-101-3': {
      ref: 'Amahubo 101:3',
      text: 'Angiyikubeka phambi kwamehlo ami okubi.',
    },
    'job-31-1': {
      ref: 'Jobe 31:1',
      text: 'Ngenza isivumelwano namehlo ami ukuba ngingabheki ngokukhanuka.',
    },
    '2tim-2-22': {
      ref: '2 Thimothewu 2:22',
      text: 'Balekela izinkanuko zobusha, ulandele ukulunga, nokukholwa, nothando, nokuthula.',
    },
    'james-4-7': {
      ref: 'Jakobe 4:7',
      text: 'Ngakho-ke zithobeni kuNkulunkulu; melanani noSathane, khona uyakunibalekela.',
    },
    'matt-5-8': {
      ref: 'Mathewu 5:8',
      text: 'Babusisiwe abahlanzekileyo enhliziyweni, ngokuba bayakubona uNkulunkulu.',
    },
    'rom-13-14': {
      ref: 'Roma 13:14',
      text: 'Yembathani iNkosi uJesu Kristu, ninganakekeli inyama ukuba nanelise izinkanuko zayo.',
    },
    'gal-5-16': {
      ref: 'Galathiya 5:16',
      text: 'Hambani ngoMoya, khona anisoze nafeza izinkanuko zenyama.',
    },
    'psalm-119-37': {
      ref: 'Amahubo 119:37',
      text: 'Phendula amehlo ami angaboni okuyize; ngiphilise endleleni yakho.',
    },
    'prov-4-25': {
      ref: 'IzAga 4:25',
      text: 'Amehlo akho mawabheke phambili, nokubuka kwakho kuqonde ngqo phambi kwakho.',
    },
    'isa-26-3': {
      ref: 'Isaya 26:3',
      text: 'Onomqondo oqinileyo uyamlondoloza ekuthuleni okupheleleyo, ngokuba ethemba kuwe.',
    },
    'phil-4-8': {
      ref: 'Filipi 4:8',
      text: 'Konke okuyiqiniso, nokuhloniphekayo, nokulungileyo, nokuhlanzekileyo, nokuthandekayo, nokutusekayo — zindlani ngalokho.',
    },
  },
  sw: {
    '1cor-10-13': {
      ref: '1 Wakorintho 10:13',
      text: 'Jaribu halikuwapata ninyi, isipokuwa lililo kawaida ya wanadamu; ila Mungu ni mwaminifu; ambaye hatawaacha mjaribiwe kupita mwezavyo; lakini pamoja na lile jaribu atafanya na mlango wa kutokea.',
    },
    'psalm-101-3': {
      ref: 'Zaburi 101:3',
      text: 'Sitaweka mbele ya macho yangu neno la uovu.',
    },
    'job-31-1': {
      ref: 'Ayubu 31:1',
      text: 'Nilifanya agano na macho yangu kutotazama kwa tamaa mbaya.',
    },
    '2tim-2-22': {
      ref: '2 Timotheo 2:22',
      text: 'Zikimbie tamaa za ujanani; ukafuate haki, na imani, na upendo, na amani.',
    },
    'james-4-7': {
      ref: 'Yakobo 4:7',
      text: 'Basi mtiini Mungu. Mpingeni Shetani, naye atawakimbia.',
    },
    'matt-5-8': {
      ref: 'Mathayo 5:8',
      text: 'Heri wenye moyo safi; maana hao watamwona Mungu.',
    },
    'rom-13-14': {
      ref: 'Warumi 13:14',
      text: 'Bali mvaeni Bwana Yesu Kristo, wala msiuangalie mwili, hata kuwasha tamaa zake.',
    },
    'gal-5-16': {
      ref: 'Wagalatia 5:16',
      text: 'Enendeni kwa Roho, wala hamtazitimiza kamwe tamaa za mwili.',
    },
    'psalm-119-37': {
      ref: 'Zaburi 119:37',
      text: 'Unigeuze macho yangu nisitazame visivyofaa; unihuishe katika njia yako.',
    },
    'prov-4-25': {
      ref: 'Mithali 4:25',
      text: 'Macho yako yatazame mbele, na kope zako zitazame mbele yako sawasawa.',
    },
    'isa-26-3': {
      ref: 'Isaya 26:3',
      text: 'Utamlinda yeye ambaye moyo wake umekutegemea katika amani kamilifu.',
    },
    'phil-4-8': {
      ref: 'Wafilipi 4:8',
      text: 'Mambo yote yaliyo ya kweli, ya staha, ya haki, safi, yenye kupendeza na sifa njema — yatafakarini hayo.',
    },
  },
};

export const REFLECTIONS_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  string[]
> = {
  es: [
    'La disciplina es elegir entre lo que quieres ahora y lo que más anhelas.',
    'La tentación es como una ola: sube, alcanza su punto máximo y siempre rompe.',
    'No tienes que luchar para siempre. Solo tienes que superar el día de hoy.',
    'Cada vez que te mantienes firme, el viejo hábito se vuelve más silencioso.',
    'Tu atención es tu vida. Cuida dónde la pones.',
    'El aburrimiento no es una emergencia. Deja que la quietud haga su obra.',
    'Los registros pequeños y honestos construyen un respeto propio inquebrantable.',
    'Cuida tus últimas horas y tus mañanas; el resto del día seguirá el mismo camino.',
  ],
  fr: [
    'La discipline, c’est choisir entre ce que tu veux maintenant et ce que tu veux le plus.',
    'La pulsion est une vague. Elle monte, atteint son pic et finit toujours par se briser.',
    'Tu n’as pas à te battre pour toujours. Tu as seulement à tenir aujourd’hui.',
    'Chaque fois que tu tiens bon, l’ancien circuit s’apaise un peu plus.',
    'Ton attention est ta vie. Veille sur l’endroit où tu la déposes.',
    'L’ennui n’est pas une urgence. Laisse le calme faire son œuvre.',
    'De petits bilans honnêtes bâtissent un respect de soi inébranlable.',
    'Protège tes soirées et tes matins ; le reste de la journée suivra.',
  ],
  pt: [
    'Disciplina é escolher entre o que você quer agora e o que mais deseja na vida.',
    'O impulso é uma onda. Ondas sobem, chegam ao pico e sempre quebram.',
    'Você não precisa lutar para sempre. Só precisa vencer o dia de hoje.',
    'Cada vez que você permanece firme, o velho hábito fica mais silencioso.',
    'Sua atenção é sua vida. Proteja onde você a coloca.',
    'Tédio não é emergência. Deixe o silêncio fazer o seu trabalho.',
    'Pequenos registros honestos constroem um autorrespeito inabalável.',
    'Proteja suas noites e suas manhãs; o resto do dia seguirá o mesmo rumo.',
  ],
  de: [
    'Disziplin bedeutet die Wahl zwischen dem, was du jetzt willst, und dem, was du am meisten willst.',
    'Ein Drang ist wie eine Welle. Wellen steigen auf, gipfeln und brechen immer.',
    'Du musst nicht für immer kämpfen. Du musst nur heute standhalten.',
    'Jedes Mal, wenn du fest bleibst, wird das alte Muster leiser.',
    'Deine Aufmerksamkeit ist dein Leben. Schütze, worauf du sie richtest.',
    'Langeweile ist kein Notfall. Lass die Stille wirken.',
    'Kleine ehrliche Check-ins schaffen unerschütterliche Selbstachtung.',
    'Schütze deine späten Abende und Morgenstunden; der Rest des Tages folgt nach.',
  ],
  it: [
    'La disciplina è scegliere tra ciò che vuoi adesso e ciò che vuoi davvero di più.',
    'Lo stimolo è un’onda: sale, tocca il picco e poi si infrange sempre.',
    'Non devi combattere per sempre. Devi solo resistere oggi.',
    'Ogni volta che resti saldo, la vecchia spinta diventa più silenziosa.',
    'La tua attenzione è la tua vita. Custodisci dove la posi.',
    'La noia non è un’emergenza. Lascia agire la quiete.',
    'Piccoli bilanci onesti costruiscono un rispetto di sé incrollabile.',
    'Proteggi le tue sere e le tue mattine; il resto della giornata seguirà.',
  ],
  nl: [
    'Discipline is kiezen tussen wat je nu wilt en wat je het allerliefst wilt.',
    'Een drang is een golf. Golven stijgen, pieken en breken altijd.',
    'Je hoeft niet voor altijd te vechten. Je hoeft alleen vandaag vol te houden.',
    'Elke keer dat je standhoudt, wordt het oude patroon stiller.',
    'Je aandacht is je leven. Waak erover waar je die op richt.',
    'Verveling is geen noodgeval. Laat stilte haar werk doen.',
    'Kleine eerlijke check-ins bouwen onwankelbaar zelfrespect.',
    'Bescherm je late avonden en ochtenden; de rest van de dag volgt vanzelf.',
  ],
  pl: [
    'Dyscyplina to wybór między tym, czego chcesz teraz, a tym, czego pragniesz najbardziej.',
    'Pokusa jest jak fala: rośnie, osiąga szczyt i zawsze opada.',
    'Nie musisz walczyć wiecznie. Wystarczy, że przetrwasz dzisiejszy dzień.',
    'Za każdym razem, gdy stoisz twardo, dawny nawyk cichnie.',
    'Twoja uwaga to Twoje życie. Chroń to, na czym ją skupiasz.',
    'Nuda to nie stan nagły. Pozwól ciszy zadziałać.',
    'Małe, szczere podsumowania budują niezachwiany szacunek do siebie.',
    'Chroń późne wieczory i poranki; reszta dnia podąży tym śladem.',
  ],
  ru: [
    'Дисциплина — это выбор между тем, чего хочется сейчас, и тем, чего хочешь больше всего.',
    'Искушение подобно волне: поднимается, достигает пика и всегда спадает.',
    'Не нужно бороться вечно. Нужно лишь выстоять сегодня.',
    'Каждый раз, когда ты стоишь твёрдо, старая тяга становится тише.',
    'Твоё внимание — твоя жизнь. Береги то, куда его направляешь.',
    'Скука — не чрезвычайная ситуация. Дай тишине сделать своё дело.',
    'Маленькие честные отчёты строят непоколебимое самоуважение.',
    'Оберегай поздние вечера и утро — остальной день последует за ними.',
  ],
  tr: [
    'Disiplin, şimdi istediğin ile en çok istediğin şey arasında seçim yapmaktır.',
    'Dürtü bir dalga gibidir; yükselir, zirveye çıkar ve mutlaka kırılır.',
    'Sonsuza dek savaşmak zorunda değilsin. Sadece bugünü atlatman yeterli.',
    'Kararlı durduğun her seferde eski alışkanlık biraz daha sessizleşir.',
    'Dikkatin hayatındır. Onu nereye verdiğini koru.',
    'Can sıkıntısı acil bir durum değildir. Dinginliğin işini yapmasına izin ver.',
    'Küçük ve dürüst günlük notlar sarsılmaz bir özsaygı inşa eder.',
    'Gece geç saatlerini ve sabahlarını koru; günün kalanı bunu izleyecektir.',
  ],
  ar: [
    'الانضباط هو أن تختار بين ما تريده الآن وما تريده حقاً على المدى البعيد.',
    'الرغبة مثل الموجة: تعلو وتبلغ ذروتها ثم تنكسر دائماً.',
    'لست مضطراً للقتال إلى الأبد؛ يكفي أن تصمد اليوم فقط.',
    'في كل مرة تثبت فيها، يهدأ المسار القديم في داخلك أكثر.',
    'انتباهك هو حياتك؛ احفظ أين تضعه.',
    'الملل ليس حالة طوارئ؛ دع الهدوء يؤدي عمله.',
    'المراجعات الصغيرة الصادقة تبني احتراماً راسخاً للذات.',
    'احمِ ساعات ليلك المتأخرة وصباحاتك، وسيتبعها بقية يومك.',
  ],
  hi: [
    'अनुशासन का अर्थ है अभी की इच्छा और जीवन की सबसे बड़ी चाह के बीच चुनना।',
    'प्रलोभन एक लहर है। लहरें उठती हैं, चरम पर पहुँचती हैं और हमेशा टूटती हैं।',
    'आपको हमेशा के लिए नहीं लड़ना है। आपको बस आज डटे रहना है।',
    'हर बार जब आप अडिग रहते हैं, पुरानी आदत की आवाज धीमी पड़ती है।',
    'आपका ध्यान ही आपका जीवन है। इसे कहाँ लगाते हैं, इसकी रक्षा करें।',
    'बोरियत कोई आपातकाल नहीं है। शांति को अपना काम करने दें।',
    'छोटे और ईमानदार चेक-इन अटूट आत्म-सम्मान बनाते हैं।',
    'अपनी देर रात और सुबह की रक्षा करें; बाकी दिन अपने आप संभल जाएगा।',
  ],
  zh: [
    '自律就是在「此刻想要的」与「最渴望拥有的」之间做出选择。',
    '冲动就像一道海浪：升起、到达顶峰，然后必然消退。',
    '你不必永远战斗下去，你只需要稳稳赢下今天。',
    '每次你坚守立场，旧的神经冲动都会变得更加安静。',
    '你的注意力就是你的生命，请守护好它的去向。',
    '无聊不是紧急危机，让安静发挥它的力量。',
    '每天微小的诚实记录，会建立起不可动摇的自我尊重。',
    '守住深夜与清晨，这一天其余的时光也会安然有序。',
  ],
  ja: [
    '規律とは「今すぐ欲しいもの」と「本当に望む未来」のどちらかを選ぶことです。',
    '衝動は波のようなものです。高まり、頂点に達し、必ず崩れて消えます。',
    '永遠に戦い続ける必要はありません。ただ今日を耐え抜けばよいのです。',
    '踏みとどまるたびに、古い習慣の回路は静かになっていきます。',
    'あなたの注意を向ける先こそ、あなたの人生です。それを守りましょう。',
    '退屈は緊急事態ではありません。静けさに心を委ねましょう。',
    '日々の小さな正直な振り返りが、揺るがない自己尊重を育てます。',
    '夜遅くと朝の時間を守れば、一日の残りは自然と整います。',
  ],
  ko: [
    '절제란 지금 당장 원하는 것과 가장 간절히 바라는 것 사이에서 선택하는 것입니다.',
    '충동은 파도와 같습니다. 솟아오르고 정점에 달하지만 언제나 부서집니다.',
    '영원히 싸워야 하는 것이 아닙니다. 그저 오늘 하루만 버티면 됩니다.',
    '굳게 설 때마다 낡은 습관의 회로는 점점 더 조용해집니다.',
    '당신의 집중이 곧 당신의 삶입니다. 마음을 두는 곳을 지키세요.',
    '지루함은 비상사태가 아닙니다. 고요함이 일하게 두세요.',
    '작고 정직한 하루 점검이 흔들리지 않는 자존감을 세웁니다.',
    '늦은 밤과 아침 시간을 지키면 하루의 나머지가 따라옵니다.',
  ],
  id: [
    'Disiplin adalah memilih antara apa yang kamu inginkan sekarang dan apa yang paling kamu harapkan.',
    'Dorongan itu seperti gelombang: naik, memuncak, lalu selalu mereda.',
    'Kamu tidak harus berjuang selamanya. Kamu hanya perlu bertahan hari ini.',
    'Setiap kali kamu bertahan teguh, pola lama di pikiran semakin melemah.',
    'Perhatianmu adalah hidupmu. Jaga di mana kamu menempatkannya.',
    'Rasa bosan bukanlah keadaan darurat. Biarkan keheningan bekerja.',
    'Catatan jujur yang kecil membangun rasa hormat pada diri sendiri yang kokoh.',
    'Jaga malam hari dan pagimu; sisa harimu akan mengikuti.',
  ],
  vi: [
    'Kỷ luật là chọn giữa điều bạn muốn ngay lúc này và điều bạn khao khát nhất.',
    'Cơn thôi thúc giống như con sóng: dâng lên, đạt đỉnh rồi luôn tan vỡ.',
    'Bạn không phải chiến đấu mãi mãi. Bạn chỉ cần vượt qua ngày hôm nay.',
    'Mỗi lần bạn đứng vững, thói quen cũ lại lắng dịu thêm một chút.',
    'Sự chú tâm là cuộc đời bạn. Hãy canh giữ nơi bạn đặt nó vào.',
    'Buồn chán không phải tình huống khẩn cấp. Hãy để sự tĩnh lặng làm việc.',
    'Những ghi chép nhỏ bé và thành thật xây dựng lòng tự trọng vững bền.',
    'Hãy canh giữ buổi tối muộn và buổi sáng; phần còn lại của ngày sẽ thuận theo.',
  ],
  af: [
    'Dissipline is om te kies tussen wat jy nou wil hê en wat jy die meeste wil hê.',
    'Die drang is soos ’n golf: golwe styg, bereik ’n piek en breek altyd.',
    'Jy hoef nie vir ewig te veg nie. Jy hoef net vandag te oorleef.',
    'Elke keer wat jy vasstaan, raak die ou gewoonte stiller.',
    'Jou aandag is jou lewe. Waak waar jy dit rig.',
    'Verveling is nie ’n noodgeval nie. Laat stilte sy werk doen.',
    'Klein eerlike notas bou onwrikbare selfrespek.',
    'Beskerm jou laat ure en oggende; die res van die dag volg vanself.',
  ],
  zu: [
    'Ukuzithiba kuwukukhetha phakathi kwalokho okufunayo manje nalokho okufisa kakhulu.',
    'Isilingo sifana negagasi: liyakhula, lifike esicongweni, futhi lihlale lishabalala.',
    'Akudingeki ulwe phakade. Kudingeka unqobe namuhla kuphela.',
    'Njalo uma uqinisile, umkhuba omdala uba buthakathaka.',
    'Ukunaka kwakho kuyimpilo yakho. Qapha lapho okubeka khona.',
    'Isithukuthezi akusiyo inhlekelele. Vumela ukuthula kusebenze.',
    'Ukuzihlola okuncane nokuthembekile kwakha ukuzihlonipha okungenakunyakaziswa.',
    'Vikela amahora asebusuku nawasekuseni; okusele kosuku kuyokulandela.',
  ],
  sw: [
    'Nidhamu ni kuchagua kati ya unachotaka sasa na unachotaka zaidi maishani.',
    'Msukumo ni kama wimbi: hupanda, hufika kileleni, kisha huvunjika daima.',
    'Huna budi kupigana milele. Unahitaji tu kushinda leo.',
    'Kila mara unaposimama imara, mazoea ya zamani hunyamaza zaidi.',
    'Umakini wako ndio maisha yako. Linda unapouelekeza.',
    'Uchovu wa akili si dharura. Acha utulivu ufanye kazi yake.',
    'Kumbukumbu ndogo za ukweli hujenga heshima ya nafsi isiyotikisika.',
    'Linda saa zako za usiku na asubuhi; siku iliyobaki itafuata.',
  ],
};

export const URGE_PROMPTS_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  string[]
> = {
  es: [
    'La tentación es una ola: sube, llega a la cima y siempre rompe.',
    'No tienes que luchar para siempre. Solo tienes que superar este momento.',
    'La disciplina es elegir entre lo que quieres ahora y lo que más deseas.',
    'Cada vez que no cedes, el próximo impulso pierde fuerza.',
    'Tu atención es tu vida. Recupérala.',
    'El aburrimiento o el estrés no son una emergencia. Quédate en calma con ellos.',
    'El impulso dura minutos. El arrepentimiento dura días. La fuerza dura toda la vida.',
    'Deja el teléfono al terminar este temporizador. Ponte de pie y cambia de habitación.',
    'Observa la tensión física sin actuar. Mira cómo se suaviza.',
    'Tu versión futura al otro lado de esta racha ya te lo agradece.',
  ],
  fr: [
    'La tentation est une vague : elle monte, atteint un sommet et retombe toujours.',
    'Tu n’as pas à lutter pour toujours. Tu dois seulement tenir cet instant.',
    'La discipline, c’est choisir entre l’envie immédiate et ce que tu veux vraiment.',
    'Chaque refus affaiblit l’intensité du prochain assaut.',
    'Ton attention est ta vie. Reprends-en la maîtrise.',
    'L’ennui ou le stress ne sont pas des urgences. Traverse-les avec calme.',
    'L’envie dure quelques minutes. Le regret dure des jours. La force dure toute la vie.',
    'Pose ton téléphone à la fin du minuteur. Lève-toi et change de pièce.',
    'Observe la tension physique sans agir. Regarde-la s’apaiser.',
    'La personne que tu deviens de l’autre côté de cette victoire te remercie déjà.',
  ],
  pt: [
    'A tentação é uma onda: ela sobe, atinge o topo e sempre quebra.',
    'Você não precisa lutar para sempre. Só precisa atravessar este instante.',
    'Disciplina é escolher entre o desejo imediato e o que você mais quer.',
    'Cada vez que você não cede, a próxima tentativa fica mais fraca.',
    'Sua atenção é sua vida. Tome-a de volta.',
    'Tédio ou estresse não são emergências. Sente-se em paz com eles.',
    'O impulso dura minutos. O arrependimento dura dias. A força dura para sempre.',
    'Deixe o celular de lado ao fim deste tempo. Levante-se e mude de ambiente.',
    'Observe a tensão física sem agir. Veja como ela se dissolve.',
    'Quem você será do outro lado desta vitória já é grato a você.',
  ],
  de: [
    'Der Drang ist eine Welle. Wellen steigen auf, gipfeln und brechen immer.',
    'Du musst nicht für immer kämpfen. Übersteh einfach diesen Moment.',
    'Disziplin ist die Wahl zwischen dem Jetzt-Wollen und dem Am-meisten-Wollen.',
    'Jedes Mal, wenn du nicht nachgibst, wird das nächste Verlangen schwächer.',
    'Deine Aufmerksamkeit ist dein Leben. Hol sie dir zurück.',
    'Langeweile oder Stress sind kein Notfall. Bleib ruhig dabei.',
    'Verlangen dauert Minuten. Reue dauert Tage. Stärke hält ein Leben lang.',
    'Leg das Handy nach dem Timer weg. Steh auf und wechsle den Raum.',
    'Nimm die körperliche Anspannung wahr, ohne zu handeln. Sie klingt ab.',
    'Dein zukünftiges Ich auf der anderen Seite dieser Serie ist dir bereits dankbar.',
  ],
  it: [
    'Lo stimolo è un’onda: sale, tocca il picco e poi si infrange sempre.',
    'Non devi lottare per sempre. Devi solo superare questo momento.',
    'La disciplina è scegliere tra ciò che vuoi ora e ciò che desideri di più.',
    'Ogni volta che non cedi, la spinta successiva si indebolisce.',
    'La tua attenzione è la tua vita. Riprenditela.',
    'La noia o lo stress non sono emergenze. Resta calmo.',
    'La tentazione dura minuti. Il rimpianto giorni. La forza una vita.',
    'Metti giù il telefono alla fine del timer. Alzati e cambia stanza.',
    'Osserva la tensione fisica senza agire. Guardala attenuarsi.',
    'La versione migliore di te oltre questo traguardo ti ringrazia già.',
  ],
  nl: [
    'De drang is een golf. Golven komen op, pieken en breken altijd.',
    'Je hoeft niet voor altijd te vechten. Je hoeft alleen dit moment uit te zitten.',
    'Discipline is kiezen tussen wat je nu wilt en wat je het liefst wilt.',
    'Elke keer dat je niet toegeeft, wordt de volgende drang zwakker.',
    'Jouw aandacht is jouw leven. Neem het terug.',
    'Verveling of stress is geen noodgeval. Blijf er rustig bij.',
    'Drang duurt minuten. Spijt duurt dagen. Kracht duurt een leven lang.',
    'Leg je telefoon neer na deze timer. Sta op en ga naar een andere kamer.',
    'Merk de lichamelijke spanning op zonder te handelen en zie hoe ze zakt.',
    'Wie jij bent aan de overkant van deze reeks is je nu al dankbaar.',
  ],
  pl: [
    'Pokusa jest jak fala: rośnie, osiąga szczyt i zawsze opada.',
    'Nie musisz walczyć wiecznie. Musisz tylko przetrwać tę chwilę.',
    'Dyscyplina to wybór między zachcianką chwili a największym pragnieniem.',
    'Za każdym razem, gdy nie ulegasz, kolejna pokusa staje się słabsza.',
    'Twoja uwaga to Twoje życie. Odzyskaj ją.',
    'Nuda lub stres to nie nagły wypadek. Posiedź z nimi spokojnie.',
    'Pokusa trwa minuty. Żal trwa dni. Siła zostaje na całe życie.',
    'Po zakończeniu minutnika odłóż telefon. Wstań i zmień pokój.',
    'Obserwuj napięcie w ciele bez działania. Zobacz, jak słabnie.',
    'Przyszły Ty po drugiej stronie tej serii już jest Ci wdzięczny.',
  ],
  ru: [
    'Искушение — это волна. Волны поднимаются, доходят до пика и всегда спадают.',
    'Не нужно бороться вечно. Нужно лишь переждать этот миг.',
    'Дисциплина — выбор между сиюминутным и самым важным.',
    'С каждым отказом следующий порыв становится слабее.',
    'Твоё внимание — твоя жизнь. Верни его себе.',
    'Скука или стресс — не катастрофа. Побудь с ними спокойно.',
    'Искушение длится минуты. Сожаление — дни. Сила остаётся навсегда.',
    'После таймера отложи телефон. Встань и перейди в другую комнату.',
    'Наблюдай за физическим напряжением без действий — оно утихнет.',
    'Будущий ты по ту сторону этой серии уже благодарен тебе.',
  ],
  tr: [
    'Dürtü bir dalgadır; yükselir, zirve yapar ve mutlaka kırılır.',
    'Sonsuza dek savaşman gerekmiyor. Sadece bu anı atlatman yeterli.',
    'Disiplin, şimdi istediğinle en çok istediğin şey arasında seçim yapmaktır.',
    'Teslim olmadığın her an bir sonraki istek zayıflar.',
    'Dikkatin hayatındır. Onu geri al.',
    'Can sıkıntısı veya stres acil durum değildir. Sakin kal.',
    'Dürtü dakikalar sürer. Pişmanlık günler. Güç ise ömür boyu.',
    'Süre bitince telefonu bırak. Ayağa kalk ve oda değiştir.',
    'Harekete geçmeden bedensel gerginliği izle; nasıl yumuşadığını gör.',
    'Bu serinin ötesindeki gelecekteki sen şimdiden minnettar.',
  ],
  ar: [
    'الرغبة مثل الموجة: ترتفع وتصل للذروة ثم تنكسر دائماً.',
    'لست مضطراً للقتال للأبد؛ عليك فقط أن تتجاوز هذه اللحظة.',
    'الانضباط هو الاختيار بين ما تريده الآن وما تتوق إليه حقاً.',
    'كل مرة لا تستسلم فيها، تضعف الرغبة التالية.',
    'انتباهك هو حياتك؛ استعده الآن.',
    'الملل أو التوتر ليسا حالة طوارئ؛ اجلس معهما بهدوء.',
    'الرغبة تدوم دقائق، الندم يدوم أياماً، والقوة تدوم مدى الحياة.',
    'ضع الهاتف جانباً بعد انتهاء المؤقت، قف وغيّر الغرفة.',
    'لاحظ التوتر الجسدي دون أن تتصرف، وشاهده يهدأ.',
    'نسختك الأقوى على الجانب الآخر من هذه السلسلة ممتنة لك الآن.',
  ],
  hi: [
    'प्रलोभन एक लहर है: लहर उठती है, चरम पर जाती है और हमेशा टूटती है।',
    'आपको हमेशा के लिए नहीं लड़ना है। बस इस पल को पार करना है।',
    'अनुशासन अभी की इच्छा और जीवन की सबसे बड़ी चाह के बीच चुनना है।',
    'हर बार जब आप नहीं झुकते, अगली बार का आवेग कमजोर हो जाता है।',
    'आपका ध्यान ही आपका जीवन है। इसे वापस लें।',
    'बोरियत या तनाव कोई आपातकाल नहीं हैं। शांत रहकर इनके साथ बैठें।',
    'आवेग कुछ मिनट रहता है, पछतावा कई दिन, पर शक्ति जीवन भर रहती है।',
    'टाइमर खत्म होने पर फोन रख दें। खड़े हों और कमरा बदलें।',
    'बिना प्रतिक्रिया दिए शारीरिक तनाव को महसूस करें—वह धीरे-धीरे कम हो जाएगा।',
    'इस सफलता के पार आपका भविष्य का रूप अभी से आपका आभारी है।',
  ],
  zh: [
    '冲动是一道海浪：会升起、到达顶峰，并最终消退。',
    '你不必永远争战，你只需要撑过眼前这一刻。',
    '自律就是在当下所欲与心中最重之事之间做出选择。',
    '每当你拒绝屈服一次，下一次诱惑的力量就会减弱一分。',
    '你的注意力就是你的生命，把它收回来。',
    '无聊或压力都不是紧急事件，平静地与它共处即可。',
    '冲动只持续几分钟，懊悔持续几天，而力量属于一生。',
    '计时结束后放下手机，站起来换一个房间。',
    '觉察身体的紧绷感而不采取行动，看着它慢慢松弛下来。',
    '走过这段坚持后的那个自己，此刻已经对你心怀感激。',
  ],
  ja: [
    '衝動は波のようなものです。高まり、頂点を迎え、必ず崩れます。',
    '永遠に戦う必要はありません。ただこの一瞬をやり過ごせばよいのです。',
    '規律とは、今ほしいものと本当に望むものとの選択です。',
    '屈しなかった回数だけ、次の衝動は弱くなります。',
    'あなたの注意があなたの人生です。それを取り戻しましょう。',
    '退屈やストレスは緊急事態ではありません。穏やかに受け止めましょう。',
    '衝動は数分、後悔は数日、しかし強さは一生続きます。',
    'タイマー終了後はスマホを置き、立ち上がって部屋を移動しましょう。',
    '行動せずに体の緊張だけを見つめ、和らいでいくのを感じましょう。',
    'この継続の先にある未来のあなたは、すでにあなたに感謝しています。',
  ],
  ko: [
    '충동은 파도와 같습니다. 솟아오르고 정점에 이른 뒤 반드시 무너집니다.',
    '영원히 싸울 필요가 없습니다. 지금 이 순간만 넘기면 됩니다.',
    '절제는 지금 원하는 것과 가장 원하는 것 사이의 선택입니다.',
    '굴복하지 않을 때마다 다음 유혹은 더 약해집니다.',
    '당신의 시선과 집중이 곧 당신의 삶입니다. 되찾으세요.',
    '지루함이나 스트레스는 위급 상황이 아닙니다. 차분히 바라보세요.',
    '충동은 몇 분, 후회는 며칠, 힘은 평생 갑니다.',
    '타이머가 끝나면 휴대폰을 내려놓고 일어나 다른 방으로 이동하세요.',
    '행동하지 말고 몸의 긴장감만 느끼며 서서히 풀리는 것을 지켜보세요.',
    '이 연속 기록 너머의 미래의 당신은 이미 감사하고 있습니다.',
  ],
  id: [
    'Dorongan seperti ombak: naik, mencapai puncak, lalu selalu pecah.',
    'Kamu tidak perlu bertarung selamanya. Cukup lewati momen ini.',
    'Disiplin adalah memilih antara yang diinginkan sekarang dan yang paling bermakna.',
    'Setiap kali kamu bertahan, godaan berikutnya melemah.',
    'Perhatianmu adalah hidupmu. Ambil kembali kendalinya.',
    'Rasa bosan atau stres bukan kondisi darurat. Tetap tenang bersamanya.',
    'Dorongan bertahan hitungan menit. Penyesalan bertahan berhari-hari. Kekuatan bertahan seumur hidup.',
    'Letakkan ponsel setelah timer selesai. Berdiri dan pindah ruangan.',
    'Sadari ketegangan tubuh tanpa bertindak, dan saksikan mereda.',
    'Dirimu di masa depan sudah sangat berterima kasih atas pilihanmu hari ini.',
  ],
  vi: [
    'Cơn thôi thúc là con sóng: dâng cao, chạm đỉnh rồi luôn tan ra.',
    'Bạn không phải chiến đấu mãi mãi. Bạn chỉ cần đi qua khoảnh khắc này.',
    'Kỷ luật là lựa chọn giữa điều muốn ngay lập tức và điều bạn trân quý nhất.',
    'Mỗi lần không nhượng bộ, lần cám dỗ sau sẽ yếu hơn.',
    'Sự chú tâm chính là đời bạn. Hãy lấy lại quyền làm chủ.',
    'Buồn chán hay căng thẳng không phải chuyện khẩn cấp. Hãy ngồi yên với nó.',
    'Cơn thèm chỉ kéo dài vài phút. Hối tiếc kéo dài nhiều ngày. Sức mạnh bền vững cả đời.',
    'Đặt điện thoại xuống sau khi hết giờ. Đứng dậy và bước sang phòng khác.',
    'Nhận biết sự căng thẳng trong cơ thể mà không làm theo, rồi xem nó dịu đi.',
    'Phiên bản của bạn ở phía bên kia chuỗi ngày này đã thầm cảm ơn bạn rồi.',
  ],
  af: [
    'Die drang is ’n golf. Golwe rys, bereik ’n piek en breek altyd.',
    'Jy hoef nie vir ewig te veg nie. Oorwin net hierdie oomblik.',
    'Dissipline is om te kies tussen wat jy nou wil hê en wat jy die meeste wil hê.',
    'Elke keer wat jy nie toegee nie, word die volgende versoeking swakker.',
    'Jou aandag is jou lewe. Neem dit terug.',
    'Verveling of stres is nie ’n noodgeval nie. Sit rustig daarmee.',
    'Drange duur minute. Berou duur dae. Krag duur ’n leeftyd.',
    'Sit jou foon neer ná hierdie tydhouer. Staan op en gaan na ’n ander kamer.',
    'Let op die liggaamlike spanning sonder om te reageer. Kyk hoe dit versag.',
    'Die weergawe van jou aan die ander kant van hierdie reeks is reeds dankbaar.',
  ],
  zu: [
    'Isilingo siyigagasi: liyakhula, lifinyelele phezulu, bese liyaphuka njalo.',
    'Akudingeki ulwe phakade. Kudingeka nje udlule kulo mzuzu.',
    'Ukuzithiba kuwukukhetha phakathi kokufunayo manje nalokho okufisa kakhulu.',
    'Njalo uma ungavumi, isilingo esilandelayo siba buthakathaka.',
    'Ukunaka kwakho kuyimpilo yakho. Kubuyise.',
    'Isithukuthezi noma ingcindezi akusiyo inhlekelele. Hlala uzolile nakho.',
    'Isilingo sithatha imizuzu. Ukuzisola kuthatha izinsuku. Amandla ahlala impilo yonke.',
    'Beka ifoni phansi emva kwesikhathi. Sukuma uye kwelinye igumbi.',
    'Qaphela ukuqina komzimba ngaphandle kokwenza lutho; kuzodamba.',
    'Umuntu ozoba nguye ngale kwalolu hambo useyabonga kakade.',
  ],
  sw: [
    'Msukumo ni wimbi: mawimbi huinuka, hufika kileleni, kisha huvunjika daima.',
    'Huna budi kupigana milele. Unahitaji tu kushinda dakika hii.',
    'Nidhamu ni kuchagua kati ya unachotaka sasa na unachokitaka zaidi maishani.',
    'Kila unapokataa kusalimu amri, jaribu lijalo linakuwa dhaifu zaidi.',
    'Umakini wako ndio maisha yako. Uchukue tena mikononi mwako.',
    'Uchovu au msongo si hali ya dharura. Kaa nayo kwa utulivu.',
    'Msukumo hudumu dakika chache. Majuto hudumu siku. Nguvu hudumu maisha.',
    'Weka simu chini kipima muda kikiisha. Simama na ubadilishe chumba.',
    'Tambua mvutano wa mwili bila kutenda; utazame ukipungua.',
    'Wewe wa baadaye upande wa pili wa ushindi huu tayari anakushukuru.',
  ],
};

export function getLocalizedScriptures(lang: LanguageCode) {
  if (lang === 'en') return SCRIPTURES;
  const map = SCRIPTURE_TRANSLATIONS[lang];
  if (!map) return SCRIPTURES;
  return SCRIPTURES.map((v) => {
    const tr = map[v.id];
    return tr ? { ...v, text: tr.text, ref: tr.ref } : v;
  });
}

export function getLocalizedReflections(lang: LanguageCode): string[] {
  if (lang === 'en') return DAILY_REFLECTIONS;
  return REFLECTIONS_TRANSLATIONS[lang] ?? DAILY_REFLECTIONS;
}

export function getLocalizedUrgePrompts(lang: LanguageCode): string[] {
  if (lang === 'en') return URGE_SURF_PROMPTS;
  return URGE_PROMPTS_TRANSLATIONS[lang] ?? URGE_SURF_PROMPTS;
}
