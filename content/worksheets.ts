// Answer sheets: participants choose first (saved on their device), then the trainer reveals the answers.
// Statements follow the trainer team's Norwegian handout (four NVC skills, based on Rosenberg's exercises).
// Order of languages in L(): en, no, fr, ro, sw, am, pa. Translations by Claude — to be reviewed by native speakers.
import type { Localized } from "@/app/lib/language";

const L = (en: string, no: string, fr: string, ro: string, sw: string, am: string, pa: string): Localized => ({
  en, no, fr, ro, sw, am, pa,
});

export type Choice = "a" | "b";

export type WorksheetItem = { text: Localized; answer: Choice; why: Localized };

export type WorksheetPart = {
  id: string;
  title: Localized;
  instruction: Localized;
  /** Labels of the two choices */
  a: Localized;
  b: Localized;
  items: WorksheetItem[];
};

export type Worksheet = { id: string; title: Localized; parts: WorksheetPart[] };

const it = (text: Localized, answer: Choice, why: Localized): WorksheetItem => ({ text, answer, why });

const YES = L("Yes", "Ja", "Oui", "Da", "Ndiyo", "አዎ", "ہاں");
const NO = L("No", "Nei", "Non", "Nu", "Hapana", "አይ", "نئیں");

const fourSkills: Worksheet = {
  id: "four-skills",
  title: L("Revision: four NVC skills", "Repetisjon: fire IVK-ferdigheter", "Révision : quatre compétences de la CNV", "Recapitulare: patru abilități CNV", "Marudio: stadi nne za NVC", "ክለሳ፦ አራት የNVC ክህሎቶች", "دہرائی: NVC دیاں چار مہارتاں"),
  parts: [
    {
      id: "observation",
      title: L("1. Observation or evaluation", "1. Observasjon eller vurdering", "1. Observation ou évaluation", "1. Observație sau evaluare", "1. Uchunguzi au tathmini", "1. ምልከታ ወይስ ግምገማ", "1. مشاہدہ یا جانچ"),
      instruction: L(
        "Mark the statements that are observations only, with no evaluation or interpretation.",
        "Merk av de utsagnene som kun er en observasjon, helt uten vurderinger og tolkninger.",
        "Indiquez les phrases qui sont uniquement des observations, sans évaluation ni interprétation.",
        "Marchează afirmațiile care sunt doar observații, fără evaluări sau interpretări.",
        "Weka alama kwenye kauli ambazo ni uchunguzi tu, bila tathmini wala tafsiri.",
        "ምንም ግምገማና ትርጓሜ የሌላቸው፣ ምልከታ ብቻ የሆኑትን አረፍተ ነገሮች ምልክት አድርጉ።",
        "اوہ گلاں چُنو جو صرف مشاہدہ نیں، بغیر کسے جانچ یا تعبیر دے۔",
      ),
      a: L("Observation", "Observasjon", "Observation", "Observație", "Uchunguzi", "ምልከታ", "مشاہدہ"),
      b: L("Evaluation", "Vurdering", "Évaluation", "Evaluare", "Tathmini", "ግምገማ", "جانچ"),
      items: [
        it(
          L("Jon was angry with me yesterday, for no reason.", "Jon var sint på meg i går, men uten at han hadde noen grunn til det.", "Jon était en colère contre moi hier, sans aucune raison.", "Jon a fost supărat pe mine ieri, fără niciun motiv.", "Jon alinikasirikia jana, bila sababu yoyote.", "ጆን ትናንት ያለ ምንም ምክንያት ተናዶብኝ ነበር።", "جون کل بغیر کسے وجہ دے میرے نال غصے سی۔"),
          "b",
          L("“Angry” is a guess, and “for no reason” is an evaluation.", "«Sint» er en gjetning, og «uten grunn» er en vurdering.", "« En colère » est une supposition, et « sans raison » est une évaluation.", "„Supărat” este o presupunere, iar „fără motiv” este o evaluare.", "“Alikasirika” ni kisio, na “bila sababu” ni tathmini.", "«ተናዶ» ግምት ነው፣ «ያለ ምክንያት» ደግሞ ግምገማ ነው።", "“غصے” اک اندازہ اے، تے “بغیر وجہ” اک جانچ اے۔"),
        ),
        it(
          L("Per didn't ask for my opinion in the meeting we had.", "Per spurte ikke om min mening på møtet vi hadde.", "Per ne m'a pas demandé mon avis pendant notre réunion.", "Per nu m-a întrebat părerea la ședința pe care am avut-o.", "Per hakuniuliza maoni yangu kwenye mkutano tuliokuwa nao.", "ፔር ባደረግነው ስብሰባ ላይ ሐሳቤን አልጠየቀኝም።", "پیر نے ساڈی میٹنگ وچ میری رائے نئیں پچھی۔"),
          "a",
          L("A camera could record this: no question was asked.", "Et kamera kunne tatt opp dette: det ble ikke stilt noe spørsmål.", "Une caméra pourrait l'enregistrer : aucune question n'a été posée.", "O cameră ar putea înregistra asta: nu s-a pus nicio întrebare.", "Kamera ingeweza kurekodi hili: hakuna swali lililoulizwa.", "ካሜራ ይህንን ሊቀርጽ ይችላል፦ ምንም ጥያቄ አልተጠየቀም።", "کیمرہ ایہہ ریکارڈ کر سکدا اے: کوئی سوال نئیں پچھیا گیا۔"),
        ),
        it(
          L("My father is a good man.", "Faren min er en god mann.", "Mon père est un homme bon.", "Tatăl meu este un om bun.", "Baba yangu ni mtu mwema.", "አባቴ ጥሩ ሰው ነው።", "میرا پیو اک چنگا بندہ اے۔"),
          "b",
          L("“A good man” is an evaluation.", "«En god mann» er en vurdering.", "« Un homme bon » est une évaluation.", "„Un om bun” este o evaluare.", "“Mtu mwema” ni tathmini.", "«ጥሩ ሰው» ግምገማ ነው።", "“چنگا بندہ” اک جانچ اے۔"),
        ),
        it(
          L("Janne works far too much.", "Janne jobber alt for mye.", "Janne travaille beaucoup trop.", "Janne muncește mult prea mult.", "Janne anafanya kazi kupita kiasi.", "ያኔ ከመጠን በላይ ትሠራለች።", "جانے حد توں ودھ کم کردی اے۔"),
          "b",
          L("“Far too much” is an evaluation. An observation: “Janne worked until 9 pm every day this week.”", "«Alt for mye» er en vurdering. En observasjon: «Janne jobbet til klokka 21 hver dag denne uken.»", "« Beaucoup trop » est une évaluation. Une observation : « Janne a travaillé jusqu'à 21 h tous les jours cette semaine. »", "„Mult prea mult” este o evaluare. O observație: „Janne a lucrat până la ora 21 în fiecare zi săptămâna aceasta.”", "“Kupita kiasi” ni tathmini. Uchunguzi: “Janne alifanya kazi hadi saa tatu usiku kila siku wiki hii.”", "«ከመጠን በላይ» ግምገማ ነው። ምልከታ፦ «ያኔ በዚህ ሳምንት በየቀኑ እስከ ምሽቱ 3 ሰዓት ሠርታለች።»", "“حد توں ودھ” اک جانچ اے۔ مشاہدہ: “جانے ایس ہفتے ہر روز رات 9 وجے تک کم کیتا۔”"),
        ),
        it(
          L("Henry is quite aggressive.", "Henry er ganske aggressiv av seg.", "Henry est plutôt agressif.", "Henry este destul de agresiv.", "Henry ni mkali kiasi.", "ሄንሪ ትንሽ ጠበኛ ነው።", "ہنری کافی غصیلا اے۔"),
          "b",
          L("“Aggressive” is a label, not something a camera sees.", "«Aggressiv» er en merkelapp, ikke noe et kamera ser.", "« Agressif » est une étiquette, pas quelque chose que voit une caméra.", "„Agresiv” este o etichetă, nu ceva ce vede o cameră.", "“Mkali” ni lebo, si kitu ambacho kamera inaona.", "«ጠበኛ» ስያሜ ነው፣ ካሜራ የሚያየው ነገር አይደለም።", "“غصیلا” اک لیبل اے، کیمرہ ایہہ نئیں ویکھدا۔"),
        ),
        it(
          L("Pia was the first to arrive at work every day this week.", "Pia kom først til jobben hver dag denne uken.", "Pia est arrivée la première au travail tous les jours cette semaine.", "Pia a ajuns prima la serviciu în fiecare zi săptămâna aceasta.", "Pia alikuwa wa kwanza kufika kazini kila siku wiki hii.", "ፒያ በዚህ ሳምንት በየቀኑ ቀድማ ሥራ ደርሳለች።", "پیا ایس ہفتے ہر روز سب توں پہلاں کم تے آئی۔"),
          "a",
          L("Days and arrival times a camera could record.", "Dager og tidspunkter et kamera kunne tatt opp.", "Des jours et des heures d'arrivée qu'une caméra pourrait enregistrer.", "Zile și ore de sosire pe care o cameră le-ar putea înregistra.", "Siku na nyakati za kufika ambazo kamera ingeweza kurekodi.", "ካሜራ ሊቀርጻቸው የሚችሉ ቀናትና የመድረሻ ሰዓቶች።", "دن تے آن دا ویلا جو کیمرہ ریکارڈ کر سکدا اے۔"),
        ),
        it(
          L("My son often doesn't brush his teeth.", "Sønnen min lar ofte være å pusse tennene.", "Mon fils oublie souvent de se brosser les dents.", "Fiul meu adesea nu se spală pe dinți.", "Mwanangu mara nyingi hapigi mswaki.", "ልጄ ብዙ ጊዜ ጥርሱን አይቦርሽም።", "میرا پُتر اکثر دند صاف نئیں کردا۔"),
          "b",
          L("“Often” is a generalisation. An observation: “twice this week”.", "«Ofte» er en generalisering. En observasjon: «to ganger denne uken».", "« Souvent » est une généralisation. Une observation : « deux fois cette semaine ».", "„Adesea” este o generalizare. O observație: „de două ori săptămâna aceasta”.", "“Mara nyingi” ni ujumla. Uchunguzi: “mara mbili wiki hii”.", "«ብዙ ጊዜ» ማጠቃለያ ነው። ምልከታ፦ «በዚህ ሳምንት ሁለት ጊዜ»።", "“اکثر” اک عام بیان اے۔ مشاہدہ: “ایس ہفتے دو واری”۔"),
        ),
        it(
          L("Lukas told me that yellow doesn't suit me.", "Lukas sa til meg at jeg ikke kler gult.", "Lukas m'a dit que le jaune ne me va pas.", "Lukas mi-a spus că galbenul nu mi se potrivește.", "Lukas aliniambia kwamba rangi ya njano hainipendezi.", "ሉካስ ቢጫ እንደማይስማማኝ ነገረኝ።", "لوکاس نے مینوں آکھیا کہ پیلا رنگ مینوں نئیں جچدا۔"),
          "a",
          L("It repeats what was said: a microphone could record it.", "Det gjengir det som ble sagt: en mikrofon kunne tatt det opp.", "Cela répète ce qui a été dit : un micro pourrait l'enregistrer.", "Repetă ce s-a spus: un microfon ar putea înregistra asta.", "Inarudia kilichosemwa: kipaza sauti kingeweza kurekodi.", "የተባለውን ይደግማል፦ ማይክሮፎን ሊቀርጸው ይችላል።", "ایہہ آکھی گل دہراندا اے: مائیکروفون ایہہ ریکارڈ کر سکدا اے۔"),
        ),
        it(
          L("My aunt complains all the time when I talk to her.", "Tanta mi klager hele tiden når jeg snakker med henne.", "Ma tante se plaint tout le temps quand je lui parle.", "Mătușa mea se plânge tot timpul când vorbesc cu ea.", "Shangazi yangu analalamika kila wakati ninapozungumza naye.", "አክስቴ ሳናግራት ሁልጊዜ ታማርራለች።", "میری ماسی جدوں میں اوہدے نال گل کردا آں تاں ہر ویلے شکایت کردی اے۔"),
          "b",
          L("“Complains” and “all the time” are evaluations.", "«Klager» og «hele tiden» er vurderinger.", "« Se plaint » et « tout le temps » sont des évaluations.", "„Se plânge” și „tot timpul” sunt evaluări.", "“Analalamika” na “kila wakati” ni tathmini.", "«ታማርራለች» እና «ሁልጊዜ» ግምገማዎች ናቸው።", "“شکایت کردی” تے “ہر ویلے” جانچاں نیں۔"),
        ),
      ],
    },
    {
      id: "feelings",
      title: L("2. Expressing feelings", "2. Å uttrykke følelser", "2. Exprimer des sentiments", "2. Exprimarea sentimentelor", "2. Kueleza hisia", "2. ስሜትን መግለጽ", "2. احساس دسنا"),
      instruction: L(
        "Mark the statements where a feeling is actually put into words.",
        "Merk av de utsagnene der det uttrykkes konkrete følelser verbalt.",
        "Indiquez les phrases où un sentiment est vraiment exprimé en mots.",
        "Marchează afirmațiile în care un sentiment este exprimat în cuvinte.",
        "Weka alama kwenye kauli ambazo hisia inaelezwa kwa maneno.",
        "ስሜት በቃላት የተገለጸባቸውን አረፍተ ነገሮች ምልክት አድርጉ።",
        "اوہ گلاں چُنو جنہاں وچ کوئی احساس لفظاں وچ دسیا گیا اے۔",
      ),
      a: L("Feeling", "Følelse", "Sentiment", "Sentiment", "Hisia", "ስሜት", "احساس"),
      b: L("Not a feeling", "Ikke følelse", "Pas un sentiment", "Nu e sentiment", "Si hisia", "ስሜት አይደለም", "احساس نئیں"),
      items: [
        it(
          L("I feel that you don't love me.", "Jeg føler at du ikke elsker meg.", "Je sens que tu ne m'aimes pas.", "Simt că nu mă iubești.", "Ninahisi kwamba hunipendi.", "እንደማትወደኝ ይሰማኛል።", "مینوں لگدا اے کہ تسیں مینوں پیار نئیں کردے۔"),
          "b",
          L("“I feel that…” introduces a thought, not a feeling.", "«Jeg føler at…» innleder en tanke, ikke en følelse.", "« Je sens que… » introduit une pensée, pas un sentiment.", "„Simt că…” introduce un gând, nu un sentiment.", "“Ninahisi kwamba…” inaanzisha wazo, si hisia.", "«…እንደሆነ ይሰማኛል» ሐሳብን ያስጀምራል እንጂ ስሜትን አይደለም።", "“مینوں لگدا اے کہ…” اک خیال شروع کردا اے، احساس نئیں۔"),
        ),
        it(
          L("I'm sad that you have to go.", "Jeg er lei meg for at du må gå.", "Je suis triste que tu doives partir.", "Sunt trist că trebuie să pleci.", "Nina huzuni kwamba lazima uondoke.", "መሄድ ስላለብህ አዝኛለሁ።", "مینوں دکھ اے کہ تہانوں جانا پینا اے۔"),
          "a",
          L("Sad is a feeling.", "Lei seg er en følelse.", "Triste est un sentiment.", "Trist este un sentiment.", "Huzuni ni hisia.", "ሐዘን ስሜት ነው።", "دکھ اک احساس اے۔"),
        ),
        it(
          L("I get scared when you talk like that.", "Jeg blir redd når du snakker slik.", "J'ai peur quand tu parles comme ça.", "Mă sperii când vorbești așa.", "Ninaogopa unapozungumza hivyo.", "እንደዚያ ስትናገር እፈራለሁ።", "جدوں تسیں ایداں گل کردے او تاں مینوں ڈر لگدا اے۔"),
          "a",
          L("Scared is a feeling.", "Redd er en følelse.", "La peur est un sentiment.", "Frica este un sentiment.", "Hofu ni hisia.", "ፍርሃት ስሜት ነው።", "ڈر اک احساس اے۔"),
        ),
        it(
          L("I feel ignored when you don't greet me.", "Jeg føler meg oversett når du ikke hilser på meg.", "Je me sens ignoré quand tu ne me salues pas.", "Mă simt ignorat când nu mă saluți.", "Ninahisi kupuuzwa usiponisalimia.", "ሰላም ሳትለኝ ችላ እንደተባልኩ ይሰማኛል።", "جدوں تسیں مینوں سلام نئیں کردے تاں مینوں نظرانداز ہون دا احساس ہوندا اے۔"),
          "b",
          L("“Ignored” says what we think the other person is doing: a faux feeling.", "«Oversett» sier hva vi tror den andre gjør: en falsk følelse.", "« Ignoré » dit ce que nous pensons que l'autre fait : un pseudo-sentiment.", "„Ignorat” spune ce credem că face celălalt: un pseudo-sentiment.", "“Kupuuzwa” kunasema tunachofikiri mwingine anafanya: hisia bandia.", "«ችላ መባል» ሌላው ሰው ያደርጋል ብለን የምናስበውን ይናገራል፦ ሐሰተኛ ስሜት።", "“نظرانداز” دسدا اے کہ اسیں سوچدے آں دوجا کی کر رہیا اے: اک نقلی احساس۔"),
        ),
        it(
          L("I'm glad that you can come.", "Jeg er glad for at du kan komme.", "Je suis content que tu puisses venir.", "Mă bucur că poți veni.", "Nina furaha kwamba unaweza kuja.", "መምጣት በመቻልህ ደስ ብሎኛል።", "مینوں خوشی اے کہ تسیں آ سکدے او۔"),
          "a",
          L("Glad is a feeling.", "Glad er en følelse.", "Content est un sentiment.", "Bucuria este un sentiment.", "Furaha ni hisia.", "ደስታ ስሜት ነው።", "خوشی اک احساس اے۔"),
        ),
        it(
          L("I feel like hitting you.", "Jeg har lyst til å slå deg.", "J'ai envie de te frapper.", "Îmi vine să te lovesc.", "Ninahisi kukupiga.", "ልመታህ ይዳዳኛል።", "میرا دل کردا اے تہانوں ماراں۔"),
          "b",
          L("An urge to act, not a feeling. The feeling underneath might be anger.", "En impuls til å handle, ikke en følelse. Følelsen under kan være sinne.", "Une envie d'agir, pas un sentiment. Le sentiment dessous pourrait être la colère.", "Un impuls de a acționa, nu un sentiment. Dedesubt poate fi furia.", "Msukumo wa kutenda, si hisia. Hisia iliyo chini yake inaweza kuwa hasira.", "ለመሥራት መገፋፋት ነው እንጂ ስሜት አይደለም። ከስሩ ያለው ስሜት ቁጣ ሊሆን ይችላል።", "ایہہ کجھ کرن دی خواہش اے، احساس نئیں۔ تھلے والا احساس غصہ ہو سکدا اے۔"),
        ),
        it(
          L("I feel misunderstood.", "Jeg føler meg misforstått.", "Je me sens incompris.", "Mă simt neînțeles.", "Ninahisi sieleweki.", "እንዳልተረዱኝ ይሰማኛል።", "مینوں لگدا اے مینوں غلط سمجھیا گیا اے۔"),
          "b",
          L("“Misunderstood” is a thought about how the other person understands us.", "«Misforstått» er en tanke om hvordan den andre forstår oss.", "« Incompris » est une pensée sur la façon dont l'autre nous comprend.", "„Neînțeles” este un gând despre cum ne înțelege celălalt.", "“Kutoeleweka” ni wazo kuhusu jinsi mwingine anavyotuelewa.", "«አልተረዱኝም» ሌላው ሰው እንዴት እንደሚረዳን የሚያሳይ ሐሳብ ነው።", "“غلط سمجھیا” اک خیال اے کہ دوجا سانوں کداں سمجھدا اے۔"),
        ),
        it(
          L("I feel good after what you did for me.", "Jeg har det bra etter det du gjorde for meg.", "Je me sens bien après ce que tu as fait pour moi.", "Mă simt bine după ce ai făcut pentru mine.", "Ninajisikia vizuri baada ya ulichonifanyia.", "ካደረግህልኝ ነገር በኋላ ጥሩ ስሜት ይሰማኛል።", "تسیں میرے لئی جو کیتا اوہدے بعد میں چنگا محسوس کردا آں۔"),
          "a",
          L("“Good” is a feeling, though a vague one. Words like grateful or relieved say more.", "«Bra» er en følelse, men vag. Ord som takknemlig eller lettet sier mer.", "« Bien » est un sentiment, mais vague. Reconnaissant ou soulagé en disent plus.", "„Bine” este un sentiment, dar vag. Cuvinte ca recunoscător sau ușurat spun mai mult.", "“Vizuri” ni hisia, ingawa si wazi. Maneno kama shukrani au nafuu yanasema zaidi.", "«ጥሩ» ስሜት ነው፣ ግን ግልጽ አይደለም። እንደ ምስጋና ወይም እፎይታ ያሉ ቃላት የበለጠ ይናገራሉ።", "“چنگا” اک احساس اے، پر دھندلا۔ شکر گزار یا سکون والے لفظ ودھ دسدے نیں۔"),
        ),
        it(
          L("I feel useless.", "Jeg føler meg udugelig.", "Je me sens nul.", "Mă simt inutil.", "Ninajiona sina maana.", "ዋጋ ቢስ እንደሆንኩ ይሰማኛል።", "مینوں لگدا اے میں کسے کم دا نئیں۔"),
          "b",
          L("A thought about oneself. The feeling might be disappointed or discouraged.", "En tanke om seg selv. Følelsen kan være skuffet eller motløs.", "Une pensée sur soi. Le sentiment pourrait être déçu ou découragé.", "Un gând despre sine. Sentimentul poate fi dezamăgire sau descurajare.", "Wazo kuhusu nafsi. Hisia inaweza kuwa kukatishwa tamaa au kuvunjika moyo.", "ስለ ራስ የሆነ ሐሳብ ነው። ስሜቱ ቅሬታ ወይም ተስፋ መቁረጥ ሊሆን ይችላል።", "اپنے بارے اک خیال۔ احساس مایوسی یا دل ٹُٹنا ہو سکدا اے۔"),
        ),
      ],
    },
    {
      id: "responsibility",
      title: L("3. Responsibility for feelings and needs", "3. Ansvar for egne behov og følelser", "3. Assumer ses sentiments et ses besoins", "3. Responsabilitate pentru sentimente și nevoi", "3. Kuwajibika kwa hisia na mahitaji", "3. ለስሜቶችና ለፍላጎቶች ኃላፊነት", "3. اپنے احساساں تے لوڑاں دی ذمہ داری"),
      instruction: L(
        "Mark the statements where the speaker takes responsibility for their feelings and links them to a met or unmet need.",
        "Merk av de utsagnene der den som taler tar ansvar for sine følelser, og setter det i relasjon til et dekket eller udekket behov.",
        "Indiquez les phrases où la personne assume ses sentiments et les relie à un besoin satisfait ou non.",
        "Marchează afirmațiile în care vorbitorul își asumă sentimentele și le leagă de o nevoie împlinită sau neîmplinită.",
        "Weka alama kwenye kauli ambazo msemaji anawajibika kwa hisia zake na kuziunganisha na hitaji lililotimizwa au ambalo halijatimizwa.",
        "ተናጋሪው ለስሜቱ ኃላፊነት ወስዶ ከተሟላ ወይም ካልተሟላ ፍላጎት ጋር ያገናኘባቸውን አረፍተ ነገሮች ምልክት አድርጉ።",
        "اوہ گلاں چُنو جنہاں وچ بولن والا اپنے احساساں دی ذمہ داری لیندا اے تے اوہناں نوں پوری یا ادھوری لوڑ نال جوڑدا اے۔",
      ),
      a: YES,
      b: NO,
      items: [
        it(
          L("You irritate me when you leave company papers on the conference room floor.", "Du irriterer meg når du lar firmaets papirer bli liggende på gulvet i konferanserommet.", "Tu m'irrites quand tu laisses les papiers de l'entreprise par terre dans la salle de réunion.", "Mă irită când lași documentele firmei pe jos în sala de ședințe.", "Unanikera unapoacha karatasi za kampuni sakafuni katika chumba cha mikutano.", "የድርጅቱን ወረቀቶች በስብሰባ አዳራሹ ወለል ላይ ስትተዋቸው ታበሳጨኛለህ።", "جدوں تسیں کمپنی دے کاغذ میٹنگ روم دے فرش تے چھڈ دیندے او تاں تسیں مینوں چِڑاندے او۔"),
          "b",
          L("The other person is named as the cause, and no need is named.", "Den andre utpekes som årsaken, og ingen behov nevnes.", "L'autre est désigné comme la cause, et aucun besoin n'est nommé.", "Celălalt este numit drept cauză și nu se numește nicio nevoie.", "Mtu mwingine anatajwa kama chanzo, na hakuna hitaji linalotajwa.", "ሌላው ሰው እንደ ምክንያት ተጠቅሷል፣ ምንም ፍላጎት አልተጠቀሰም።", "دوجے بندے نوں وجہ آکھیا گیا اے، تے کوئی لوڑ نئیں دسی گئی۔"),
        ),
        it(
          L("I get frustrated when you arrive late.", "Jeg blir frustrert når du kommer for sent.", "Je suis frustré quand tu arrives en retard.", "Mă frustrez când întârzii.", "Ninakerwa unapochelewa kufika.", "ዘግይተህ ስትመጣ እበሳጫለሁ።", "جدوں تسیں دیر نال آؤندے او تاں مینوں جھنجھلاہٹ ہوندی اے۔"),
          "b",
          L("A feeling, but linked to the other's action, not to a need. For example: “…because I was hoping we'd have time together.”", "En følelse, men knyttet til den andres handling, ikke til et behov. For eksempel: «…fordi jeg hadde håpet vi skulle få tid sammen.»", "Un sentiment, mais relié à l'action de l'autre, pas à un besoin. Par exemple : « …parce que j'espérais qu'on aurait du temps ensemble. »", "Un sentiment, dar legat de acțiunea celuilalt, nu de o nevoie. De exemplu: „…pentru că speram să avem timp împreună.”", "Hisia, lakini imeunganishwa na kitendo cha mwingine, si hitaji. Kwa mfano: “…kwa sababu nilitarajia tupate muda pamoja.”", "ስሜት ነው፣ ግን ከሌላው ሰው ተግባር ጋር እንጂ ከፍላጎት ጋር አልተገናኘም። ለምሳሌ፦ «…ምክንያቱም አብረን ጊዜ እንደምናሳልፍ ተስፋ አድርጌ ነበር።»", "اک احساس اے، پر دوجے دے کم نال جُڑیا، لوڑ نال نئیں۔ مثال: “…کیوں جے مینوں اُمید سی کہ اسیں اکٹھے ویلا گزاراں گے۔”"),
        ),
        it(
          L("I need you to pull yourself together and do the dishes.", "Jeg trenger at du skjerper deg og tar oppvasken.", "J'ai besoin que tu te reprennes et que tu fasses la vaisselle.", "Am nevoie să te aduni și să speli vasele.", "Ninahitaji ujirekebishe na uoshe vyombo.", "ራስህን አስተካክለህ ዕቃ እንድታጥብ ያስፈልገኛል።", "مینوں لوڑ اے کہ تسیں سدھر جاؤ تے برتن دھو دیو۔"),
          "b",
          L("This names a strategy for the other person, not a need; no feeling is named.", "Dette nevner en strategi for den andre, ikke et behov; ingen følelse nevnes.", "Cela nomme une stratégie pour l'autre, pas un besoin ; aucun sentiment n'est nommé.", "Aceasta numește o strategie pentru celălalt, nu o nevoie; nu se numește niciun sentiment.", "Hii inataja mkakati kwa mtu mwingine, si hitaji; hakuna hisia inayotajwa.", "ይህ ለሌላው ሰው ስልትን ይጠቅሳል እንጂ ፍላጎትን አይደለም፤ ምንም ስሜት አልተጠቀሰም።", "ایہہ دوجے لئی اک طریقہ دسدا اے، لوڑ نئیں؛ کوئی احساس نئیں دسیا گیا۔"),
        ),
        it(
          L("I'm sad that you can't come to dinner, because I was hoping we could spend the evening together.", "Jeg er lei meg for at du ikke kan komme til middag, for jeg hadde håpet at vi kunne tilbringe kvelden sammen.", "Je suis triste que tu ne puisses pas venir dîner, parce que j'espérais qu'on passe la soirée ensemble.", "Sunt trist că nu poți veni la cină, pentru că speram să petrecem seara împreună.", "Nina huzuni kwamba huwezi kuja kwa chakula cha jioni, kwa sababu nilitarajia tutumie jioni pamoja.", "ለእራት መምጣት ስለማትችል አዝኛለሁ፣ ምክንያቱም ምሽቱን አብረን እንደምናሳልፍ ተስፋ አድርጌ ነበር።", "مینوں دکھ اے کہ تسیں رات دے کھانے تے نئیں آ سکدے، کیوں جے مینوں اُمید سی کہ اسیں شام اکٹھے گزاراں گے۔"),
          "a",
          L("The feeling is linked to the speaker's own hope: a need for connection.", "Følelsen knyttes til talerens eget håp: et behov for fellesskap.", "Le sentiment est relié à l'espoir de la personne : un besoin de lien.", "Sentimentul este legat de speranța vorbitorului: nevoia de conectare.", "Hisia imeunganishwa na matumaini ya msemaji mwenyewe: hitaji la muunganiko.", "ስሜቱ ከተናጋሪው የራሱ ተስፋ ጋር ተገናኝቷል፦ የግንኙነት ፍላጎት።", "احساس بولن والے دی اپنی اُمید نال جُڑیا اے: تعلق دی لوڑ۔"),
        ),
        it(
          L("I'm disappointed because you said you would do it, and then you didn't.", "Jeg er skuffet fordi du sa at du skulle gjøre det, men så gjorde du det ikke.", "Je suis déçu parce que tu as dit que tu le ferais, et tu ne l'as pas fait.", "Sunt dezamăgit pentru că ai spus că o vei face, iar apoi nu ai făcut-o.", "Nimekatishwa tamaa kwa sababu ulisema utafanya, kisha hukufanya.", "እንደምታደርገው ተናግረህ ስላላደረግኸው ቅር ብሎኛል።", "میں مایوس آں کیوں جے تسیں آکھیا سی کہ کر دیو گے، پر نئیں کیتا۔"),
          "b",
          L("The cause is placed in the other's action. For example: “…because I want to be able to rely on what we agree.”", "Årsaken legges i den andres handling. For eksempel: «…fordi jeg vil kunne stole på det vi avtaler.»", "La cause est placée dans l'action de l'autre. Par exemple : « …parce que je veux pouvoir compter sur ce dont nous convenons. »", "Cauza este pusă în acțiunea celuilalt. De exemplu: „…pentru că vreau să mă pot baza pe ce stabilim.”", "Chanzo kinawekwa katika kitendo cha mwingine. Kwa mfano: “…kwa sababu nataka kuweza kutegemea tunachokubaliana.”", "ምክንያቱ በሌላው ሰው ተግባር ላይ ተቀምጧል። ለምሳሌ፦ «…ምክንያቱም በምንስማማበት ላይ መተማመን እፈልጋለሁ።»", "وجہ دوجے دے کم وچ رکھی گئی اے۔ مثال: “…کیوں جے میں چاہندا آں کہ ساڈی گل بات تے بھروسا کر سکاں۔”"),
        ),
        it(
          L("I feel discouraged, because I wish I had come further with the work.", "Jeg føler meg motløs, for jeg skulle ønske jeg var kommet lenger med arbeidet.", "Je me sens découragé, parce que j'aurais aimé avoir plus avancé dans le travail.", "Mă simt descurajat, pentru că mi-aș fi dorit să fi avansat mai mult cu lucrul.", "Nimevunjika moyo, kwa sababu ningetamani ningekuwa nimeendelea zaidi na kazi.", "በሥራው የበለጠ ብገፋ ብዬ ስለምመኝ ተስፋ ቆርጫለሁ።", "میرا دل ٹُٹیا اے، کیوں جے میں چاہندا سی کہ کم وچ ہور اگے ہوندا۔"),
          "a",
          L("The feeling is linked to the speaker's own wish: a need for progress or effectiveness.", "Følelsen knyttes til talerens eget ønske: et behov for framdrift eller mestring.", "Le sentiment est relié au souhait de la personne : un besoin d'avancer.", "Sentimentul este legat de dorința vorbitorului: nevoia de progres.", "Hisia imeunganishwa na tamanio la msemaji: hitaji la maendeleo.", "ስሜቱ ከተናጋሪው ምኞት ጋር ተገናኝቷል፦ የእድገት ፍላጎት።", "احساس بولن والے دی اپنی خواہش نال جُڑیا اے: اگے ودھن دی لوڑ۔"),
        ),
        it(
          L("I sometimes get hurt by small things people say to me.", "Jeg blir av og til såret av små ting folk sier til meg.", "Je suis parfois blessé par de petites choses que les gens me disent.", "Uneori mă rănesc lucruri mici pe care mi le spun oamenii.", "Wakati mwingine naumizwa na mambo madogo ambayo watu huniambia.", "አንዳንድ ጊዜ ሰዎች በሚነግሩኝ ትናንሽ ነገሮች እጎዳለሁ።", "کدی کدی لوکاں دیاں نکیاں گلاں نال مینوں دکھ ہوندا اے۔"),
          "b",
          L("Others' words are named as the cause; no need is named.", "Andres ord utpekes som årsaken; ingen behov nevnes.", "Les paroles des autres sont désignées comme la cause ; aucun besoin n'est nommé.", "Cuvintele altora sunt numite drept cauză; nu se numește nicio nevoie.", "Maneno ya wengine yanatajwa kama chanzo; hakuna hitaji linalotajwa.", "የሌሎች ቃላት እንደ ምክንያት ተጠቅሰዋል፤ ምንም ፍላጎት አልተጠቀሰም።", "دوجیاں دیاں گلاں نوں وجہ آکھیا گیا اے؛ کوئی لوڑ نئیں دسی گئی۔"),
        ),
        it(
          L("I'm glad that you're done with the exam and that it went so well.", "Jeg er glad for at du er ferdig med eksamen og at det gikk så bra.", "Je suis content que tu aies fini l'examen et que ça se soit si bien passé.", "Mă bucur că ai terminat examenul și că a mers atât de bine.", "Nina furaha kwamba umemaliza mtihani na kwamba ulienda vizuri sana.", "ፈተናውን ስለጨረስክና በጣም ጥሩ ስለሄደ ደስ ብሎኛል።", "مینوں خوشی اے کہ تسیں امتحان مکا لیا تے ایہہ بہت چنگا گیا۔"),
          "b",
          L("A feeling, but no need is named. For example: “…because I care about you and wanted it to go well.”", "En følelse, men ingen behov nevnes. For eksempel: «…fordi jeg bryr meg om deg og ønsket at det skulle gå bra.»", "Un sentiment, mais aucun besoin n'est nommé. Par exemple : « …parce que je tiens à toi et je voulais que ça se passe bien. »", "Un sentiment, dar nu se numește nicio nevoie. De exemplu: „…pentru că țin la tine și voiam să meargă bine.”", "Hisia, lakini hakuna hitaji linalotajwa. Kwa mfano: “…kwa sababu nakujali na nilitaka iende vizuri.”", "ስሜት ነው፣ ግን ምንም ፍላጎት አልተጠቀሰም። ለምሳሌ፦ «…ምክንያቱም ስለአንተ ግድ ይለኛልና ጥሩ እንዲሄድ ፈልጌ ነበር።»", "اک احساس اے، پر کوئی لوڑ نئیں دسی گئی۔ مثال: “…کیوں جے مینوں تہاڈی پرواہ اے تے میں چاہندا سی کہ چنگا ہووے۔”"),
        ),
        it(
          L("I get scared when you raise your voice.", "Jeg blir redd når du hever stemmen.", "J'ai peur quand tu hausses la voix.", "Mă sperii când ridici vocea.", "Ninaogopa unapopaza sauti.", "ድምፅህን ከፍ ስታደርግ እፈራለሁ።", "جدوں تسیں آواز اُچی کردے او تاں مینوں ڈر لگدا اے۔"),
          "b",
          L("A feeling linked to the other's action, not to a need such as safety.", "En følelse knyttet til den andres handling, ikke til et behov som trygghet.", "Un sentiment relié à l'action de l'autre, pas à un besoin comme la sécurité.", "Un sentiment legat de acțiunea celuilalt, nu de o nevoie precum siguranța.", "Hisia imeunganishwa na kitendo cha mwingine, si hitaji kama usalama.", "ስሜቱ ከሌላው ሰው ተግባር ጋር ተገናኝቷል እንጂ እንደ ደህንነት ካለ ፍላጎት ጋር አይደለም።", "احساس دوجے دے کم نال جُڑیا اے، حفاظت ورگی لوڑ نال نئیں۔"),
        ),
      ],
    },
    {
      id: "requests",
      title: L("4. Clear requests", "4. Klare og tydelige ønsker", "4. Des demandes claires", "4. Cereri clare", "4. Maombi yaliyo wazi", "4. ግልጽ ጥያቄዎች", "4. صاف بینتیاں"),
      instruction: L(
        "Mark the statements that express a clear and concrete request.",
        "Merk av de setningene hvor det uttrykkes en klar og tydelig anmodning/et ønske.",
        "Indiquez les phrases qui expriment une demande claire et concrète.",
        "Marchează afirmațiile care exprimă o cerere clară și concretă.",
        "Weka alama kwenye kauli zinazoeleza ombi lililo wazi na mahususi.",
        "ግልጽና ተጨባጭ ጥያቄ የሚገልጹትን አረፍተ ነገሮች ምልክት አድርጉ።",
        "اوہ گلاں چُنو جنہاں وچ صاف تے ٹھوس بینتی کیتی گئی اے۔",
      ),
      a: YES,
      b: NO,
      items: [
        it(
          L("I'd like you to understand me.", "Jeg vil gjerne at du skal forstå meg.", "J'aimerais que tu me comprennes.", "Aș vrea să mă înțelegi.", "Ningependa unielewe.", "እንድትረዳኝ እፈልጋለሁ።", "میں چاہندا آں کہ تسیں مینوں سمجھو۔"),
          "b",
          L("Not concrete: what could the person actually do?", "Ikke konkret: hva kan personen faktisk gjøre?", "Pas concret : que pourrait faire la personne ?", "Nu e concret: ce ar putea face persoana?", "Si mahususi: mtu huyo anaweza kufanya nini hasa?", "ተጨባጭ አይደለም፦ ሰውየው በእርግጥ ምን ሊያደርግ ይችላል?", "ٹھوس نئیں: اوہ بندہ اصل وچ کی کر سکدا اے؟"),
        ),
        it(
          L("When you say you don't like my behaviour, I'd like you to name one concrete thing I did that you didn't like.", "Når du sier at du ikke liker oppførselen min, så vil jeg at du nevner én konkret ting jeg har gjort, som du ikke likte.", "Quand tu dis que tu n'aimes pas mon comportement, j'aimerais que tu nommes une chose concrète que j'ai faite et que tu n'as pas aimée.", "Când spui că nu-ți place comportamentul meu, aș vrea să numești un lucru concret pe care l-am făcut și care nu ți-a plăcut.", "Unaposema hupendi tabia yangu, ningependa utaje kitu kimoja mahususi nilichofanya ambacho hukukipenda.", "ባሕሪዬን እንደማትወደው ስትናገር፣ ያደረግሁትንና ያልወደድከውን አንድ ተጨባጭ ነገር እንድትጠቅስልኝ እፈልጋለሁ።", "جدوں تسیں آکھدے او کہ تہانوں میرا رویہ پسند نئیں، تاں میں چاہندا آں کہ تسیں اک ٹھوس گل دسو جو میں کیتی تے تہانوں پسند نئیں آئی۔"),
          "a",
          L("Clear and doable: the person knows exactly what to do.", "Klart og gjennomførbart: personen vet nøyaktig hva hun eller han kan gjøre.", "Clair et réalisable : la personne sait exactement quoi faire.", "Clar și realizabil: persoana știe exact ce să facă.", "Wazi na linawezekana: mtu anajua hasa la kufanya.", "ግልጽና ሊፈጸም የሚችል ነው፦ ሰውየው ምን ማድረግ እንዳለበት በትክክል ያውቃል።", "صاف تے کرن جوگی: بندے نوں پتہ اے کہ کی کرنا اے۔"),
        ),
        it(
          L("I wish you had more faith in yourself.", "Jeg skulle ønske at du hadde større tro på deg selv.", "J'aimerais que tu aies plus confiance en toi.", "Mi-aș dori să ai mai multă încredere în tine.", "Ningetamani uwe na imani zaidi kwako mwenyewe.", "በራስህ የበለጠ እምነት ቢኖርህ እመኛለሁ።", "کاش تہانوں اپنے آپ تے ہور بھروسا ہوندا۔"),
          "b",
          L("Vague: which action would show this?", "Vagt: hvilken handling ville vist dette?", "Vague : quelle action le montrerait ?", "Vag: ce acțiune ar arăta asta?", "Si wazi: ni kitendo gani kingeonyesha hili?", "ግልጽ አይደለም፦ ይህንን የሚያሳየው የትኛው ተግባር ነው?", "دھندلا: کیہڑا کم ایہہ وکھائے گا؟"),
        ),
        it(
          L("I want you to stop drinking.", "Jeg vil at du skal slutte å drikke.", "Je veux que tu arrêtes de boire.", "Vreau să te lași de băut.", "Nataka uache kunywa pombe.", "መጠጣት እንድታቆም እፈልጋለሁ።", "میں چاہندا آں کہ تسیں پینا چھڈ دیو۔"),
          "b",
          L("It says what we don't want. A request says what we do want: what could the person do instead?", "Det sier hva vi ikke ønsker. En anmodning sier hva vi ønsker: hva kan personen gjøre i stedet?", "Cela dit ce que nous ne voulons pas. Une demande dit ce que nous voulons : que pourrait faire la personne à la place ?", "Spune ce nu vrem. O cerere spune ce vrem: ce ar putea face persoana în schimb?", "Inasema tusichotaka. Ombi linasema tunachotaka: mtu huyo anaweza kufanya nini badala yake?", "የማንፈልገውን ይናገራል። ጥያቄ የምንፈልገውን ይናገራል፦ ሰውየው በምትኩ ምን ሊያደርግ ይችላል?", "ایہہ دسدا اے کہ اسیں کی نئیں چاہندے۔ بینتی دسدی اے کہ اسیں کی چاہندے آں: اوہدی تھاں اوہ کی کر سکدا اے؟"),
        ),
        it(
          L("I wish you could let me be myself.", "Jeg skulle ønske at du kunne la meg få være meg selv.", "J'aimerais que tu me laisses être moi-même.", "Mi-aș dori să mă lași să fiu eu însumi.", "Ningetamani uniache niwe mimi mwenyewe.", "ራሴን እንድሆን ብትፈቅድልኝ እመኛለሁ።", "کاش تسیں مینوں اپنے آپ ورگا رہن دیندے۔"),
          "b",
          L("Vague: what would the person do?", "Vagt: hva ville personen gjort?", "Vague : que ferait la personne ?", "Vag: ce ar face persoana?", "Si wazi: mtu huyo angefanya nini?", "ግልጽ አይደለም፦ ሰውየው ምን ያደርጋል?", "دھندلا: اوہ بندہ کی کرے گا؟"),
        ),
        it(
          L("I want you to be honest with me about the meeting yesterday.", "Jeg vil at du skal være oppriktig mot meg når det gjelder møtet i går.", "Je veux que tu sois honnête avec moi au sujet de la réunion d'hier.", "Vreau să fii sincer cu mine în privința ședinței de ieri.", "Nataka uwe mkweli kwangu kuhusu mkutano wa jana.", "ስለ ትናንቱ ስብሰባ ለእኔ ታማኝ እንድትሆን እፈልጋለሁ።", "میں چاہندا آں کہ تسیں کل دی میٹنگ بارے میرے نال سچے رہو۔"),
          "b",
          L("“Be honest” is vague. For example: “Would you tell me how you felt about what I said in the meeting?”", "«Være oppriktig» er vagt. For eksempel: «Vil du fortelle meg hvordan du opplevde det jeg sa på møtet?»", "« Être honnête » est vague. Par exemple : « Me dirais-tu ce que tu as ressenti par rapport à ce que j'ai dit à la réunion ? »", "„Să fii sincer” este vag. De exemplu: „Mi-ai spune ce ai simțit față de ce am spus la ședință?”", "“Kuwa mkweli” si wazi. Kwa mfano: “Ungeniambia ulijisikiaje kuhusu nilichosema kwenye mkutano?”", "«ታማኝ ሁን» ግልጽ አይደለም። ለምሳሌ፦ «በስብሰባው ላይ ስለተናገርኩት ምን እንደተሰማህ ትነግረኛለህ?»", "“سچے رہو” دھندلا اے۔ مثال: “کی تسیں دسو گے کہ میٹنگ وچ میری گل تہانوں کداں لگی؟”"),
        ),
        it(
          L("I'd prefer you to drive below the speed limit.", "Jeg ser helst at du kjører under fartsgrensa.", "Je préférerais que tu roules en dessous de la limite de vitesse.", "Aș prefera să conduci sub limita de viteză.", "Ningependelea uendeshe chini ya kikomo cha mwendo.", "ከፍጥነት ገደቡ በታች ብትነዳ እመርጣለሁ።", "میں چاہواں گا کہ تسیں رفتار دی حد توں تھلے چلاؤ۔"),
          "a",
          L("Clear and concrete: the person knows what to do.", "Klart og konkret: personen vet hva hun eller han kan gjøre.", "Clair et concret : la personne sait quoi faire.", "Clar și concret: persoana știe ce să facă.", "Wazi na mahususi: mtu anajua la kufanya.", "ግልጽና ተጨባጭ ነው፦ ሰውየው ምን ማድረግ እንዳለበት ያውቃል።", "صاف تے ٹھوس: بندے نوں پتہ اے کہ کی کرنا اے۔"),
        ),
        it(
          L("I'd like to get to know you better.", "Jeg vil gjerne bli bedre kjent med deg.", "J'aimerais mieux te connaître.", "Aș vrea să te cunosc mai bine.", "Ningependa kukufahamu zaidi.", "በተሻለ ላውቅህ እፈልጋለሁ።", "میں تہانوں ہور چنگی طرح جاننا چاہندا آں۔"),
          "b",
          L("Vague. For example: “Would you like to have coffee with me on Friday?”", "Vagt. For eksempel: «Vil du ta en kaffe med meg på fredag?»", "Vague. Par exemple : « Voudrais-tu prendre un café avec moi vendredi ? »", "Vag. De exemplu: „Ai vrea să bem o cafea vineri?”", "Si wazi. Kwa mfano: “Ungependa kunywa kahawa nami Ijumaa?”", "ግልጽ አይደለም። ለምሳሌ፦ «ዓርብ ከእኔ ጋር ቡና ልትጠጣ ትፈልጋለህ?»", "دھندلا۔ مثال: “کی تسیں جمعے نوں میرے نال کافی پینا چاہو گے؟”"),
        ),
        it(
          L("I want you to show respect for my privacy.", "Jeg vil at du viser respekt for mitt privatliv.", "Je veux que tu respectes ma vie privée.", "Vreau să-mi respecți intimitatea.", "Nataka uheshimu faragha yangu.", "የግል ሕይወቴን እንድታከብር እፈልጋለሁ።", "میں چاہندا آں کہ تسیں میری نجی زندگی دی عزت کرو۔"),
          "b",
          L("Vague. For example: “Would you knock before you come into my room?”", "Vagt. For eksempel: «Vil du banke på før du kommer inn på rommet mitt?»", "Vague. Par exemple : « Pourrais-tu frapper avant d'entrer dans ma chambre ? »", "Vag. De exemplu: „Ai putea să bați la ușă înainte să intri în camera mea?”", "Si wazi. Kwa mfano: “Ungeweza kubisha hodi kabla ya kuingia chumbani kwangu?”", "ግልጽ አይደለም። ለምሳሌ፦ «ወደ ክፍሌ ከመግባትህ በፊት በሩን ታንኳኳለህ?»", "دھندلا۔ مثال: “کی تسیں میرے کمرے وچ آن توں پہلاں بوہا کھڑکاؤ گے؟”"),
        ),
      ],
    },
  ],
};

const bySession: Record<number, Worksheet[]> = {
  10: [fourSkills],
};

export function worksheetsForSession(number: number): Worksheet[] {
  return bySession[number] ?? [];
}
