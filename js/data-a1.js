/* كيفية إضافة درس:
   w: كل سطر = الكلمة بالألمانية | المعنى | بالفرنسية | مثال
   g: شرح القاعدة. ما بين {القوسين} يظهر كنص ألماني
   x: التمارين. ["c", جملة فيها ___, [الجواب الصحيح أولا, ...], شرح]  أو  ["o", جملة صحيحة, ترجمتها]
*/
window.LESSONS = [];

LESSONS.push({ id: "a1-1", level: "A1", de: "Guten Tag!", ar: "التحية والتعارف", gt: "الفعلان sein و heißen",
w: `Guten Tag|السلام، نهارك سعيد|bonjour|Guten Tag, Frau Weber!
der Name|الاسم|le nom|Mein Name ist Salma.
heißen|سميتو، يُسمّى|s'appeler|Ich heiße Youssef.
kommen|جاء|venir|Ich komme aus Marokko.
wohnen|سكن|habiter|Wir wohnen in Rabat.
sprechen|هضر، تكلم|parler|Sie spricht Arabisch und Französisch.
die Sprache|اللغة|la langue|Deutsch ist eine schöne Sprache.
das Land|البلد|le pays|Marokko ist ein schönes Land.
danke|شكرا|merci|Danke, sehr gut!
Auf Wiedersehen|بالسلامة|au revoir|Auf Wiedersehen, bis morgen!`,
g: `<p>بالدارجة كنقولو «أنا يوسف» بلا فعل. بالألمانية <b>ضروري الفعل</b> بحال الفرنسية: {Ich bin Youssef} مثل je suis Youssef.</p>
<table><tr><th></th><th>sein</th><th>heißen</th><th>kommen</th></tr>
<tr><td>ich</td><td>bin</td><td>heiße</td><td>komme</td></tr>
<tr><td>du</td><td>bist</td><td>heißt</td><td>kommst</td></tr>
<tr><td>er / sie / es</td><td>ist</td><td>heißt</td><td>kommt</td></tr>
<tr><td>wir</td><td>sind</td><td>heißen</td><td>kommen</td></tr>
<tr><td>ihr</td><td>seid</td><td>heißt</td><td>kommt</td></tr>
<tr><td>sie / Sie</td><td>sind</td><td>heißen</td><td>kommen</td></tr></table>
<p>{du} للصاحب والعائلة، و {Sie} بالحرف الكبير للاحترام، بحال tu و vous.</p>`,
x: [["c","Ich ___ Youssef.",["heiße","heißt","heißen"],"مع ich ينتهي الفعل بـ e-."],
["c","Woher ___ du?",["kommst","kommt","komme"],"مع du ينتهي الفعل بـ st-."],
["c","Wir ___ aus Marokko.",["sind","seid","bin"],"wir sind = nous sommes."],
["c","Frau Alami, ___ Sie Deutsch?",["sprechen","sprichst","spricht"],"Sie للاحترام تأخذ نفس شكل المصدر."],
["o","Ich komme aus Marokko","أنا من المغرب"],["o","Wie heißen Sie","ما اسمكم؟"]] });

LESSONS.push({ id: "a1-2", level: "A1", de: "Meine Familie", ar: "العائلة", gt: "der, die, das",
w: `die Familie|العائلة|la famille|Meine Familie ist groß.
der Vater|الأب|le père|Mein Vater heißt Hassan.
die Mutter|الأم|la mère|Meine Mutter kocht gern.
der Bruder|الأخ|le frère|Ich habe einen Bruder.
die Schwester|الأخت|la sœur|Meine Schwester ist Lehrerin.
das Kind|الطفل|l'enfant|Das Kind spielt.
die Eltern|الوالدان|les parents|Meine Eltern wohnen in Fes.
der Mann|الرجل، الزوج|l'homme, le mari|Ihr Mann arbeitet in Köln.
die Frau|المرأة، الزوجة|la femme|Die Frau ist nett.
verheiratet|متزوج|marié|Ich bin verheiratet.`,
g: `<p>عند الفرنسية جوج: le و la. الألمانية فيها <b>ثلاثة</b>: {der} مذكر، {die} مؤنث، {das} محايد. والجنس ما كيوافقش ديما العربية أو الفرنسية، لذلك <b>احفظ الكلمة مع أداتها</b> دائما.</p>
<table><tr><th></th><th>المعرفة</th><th>النكرة</th><th>ملكي</th></tr>
<tr><td>مذكر</td><td>der Vater</td><td>ein Vater</td><td>mein Vater</td></tr>
<tr><td>مؤنث</td><td>die Mutter</td><td>eine Mutter</td><td>meine Mutter</td></tr>
<tr><td>محايد</td><td>das Kind</td><td>ein Kind</td><td>mein Kind</td></tr>
<tr><td>جمع</td><td>die Eltern</td><td>–</td><td>meine Eltern</td></tr></table>
<p><b>حيلة:</b> الكلمات المنتهية بـ {-ung, -heit, -keit, -schaft, -ion} كلها {die}. والمنتهية بـ {-chen} كلها {das}.</p>`,
x: [["c","___ Mutter kommt aus Agadir.",["Die","Der","Das"],"die Mutter، وهنا الجنس كما في العربية."],
["c","Das ist ___ Schwester.",["meine","mein","meinen"],"Schwester مؤنث، إذن meine."],
["c","___ Kind ist fünf Jahre alt.",["Das","Der","Die"],"das Kind محايد، سواء كان ولدا أو بنتا."],
["c","___ Wohnung ist schön.",["Die","Der","Das"],"كل كلمة تنتهي بـ ung- هي die."],
["o","Meine Eltern wohnen in Fes","والداي يسكنان في فاس"],["o","Mein Bruder ist verheiratet","أخي متزوج"]] });

LESSONS.push({ id: "a1-3", level: "A1", de: "Wie spät ist es?", ar: "الأرقام والوقت", gt: "الأرقام والساعة وأيام الأسبوع",
w: `die Uhr|الساعة|l'heure, la montre|Es ist neun Uhr.
der Tag|اليوم، النهار|le jour|Der Tag ist lang.
die Woche|الأسبوع|la semaine|Die Woche hat sieben Tage.
der Monat|الشهر|le mois|Ein Monat hat vier Wochen.
das Jahr|السنة|l'année|Ich lerne seit einem Jahr Deutsch.
heute|اليوم|aujourd'hui|Heute ist Montag.
morgen|غدا|demain|Morgen habe ich frei.
gestern|البارح|hier|Gestern war Sonntag.
früh|بكري|tôt|Ich stehe früh auf.
spät|معطل، متأخر|tard|Es ist schon spät.`,
g: `<p>خبر زوين: الألمان كيحسبو <b>بحال العربية</b>، الآحاد قبل العشرات. 25 = {fünfundzwanzig} أي «خمسة وعشرون».</p>
<table><tr><th>الساعة</th><th>كتابة رسمية</th><th>في الكلام</th></tr>
<tr><td>8:00</td><td>acht Uhr</td><td>acht</td></tr>
<tr><td>8:15</td><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
<tr><td>8:30</td><td>acht Uhr dreißig</td><td>halb neun</td></tr>
<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr></table>
<p><b>فخ مشهور فالامتحان:</b> {halb neun} هي 8:30 وليست 9:30. معناها «نصف الطريق إلى التاسعة».</p>
<p>{um} مع الساعة، {am} مع اليوم، {im} مع الشهر: {am Montag um acht Uhr im Mai}.</p>`,
x: [["c","halb sieben = ___",["6:30","7:30","7:15"],"halb sieben تعني نصف ساعة قبل السابعة."],
["c","48 = ___",["achtundvierzig","vierundachtzig","vierzigacht"],"الآحاد أولا: acht-und-vierzig."],
["c","Der Kurs beginnt ___ neun Uhr.",["um","am","im"],"um مع الساعة."],
["c","___ Montag habe ich Deutschkurs.",["Am","Um","Im"],"am مع أيام الأسبوع."],
["c","___ August fahren wir ans Meer.",["Im","Am","Um"],"im مع الشهور."],
["o","Der Film beginnt um acht Uhr","يبدأ الفيلم على الثامنة"]] });

LESSONS.push({ id: "a1-4", level: "A1", de: "Essen und Trinken", ar: "الأكل والشرب", gt: "حالة النصب Akkusativ",
w: `das Brot|الخبز|le pain|Ich kaufe ein Brot.
das Wasser|الماء|l'eau|Ein Wasser, bitte!
der Tee|أتاي|le thé|Ich trinke einen Tee.
der Kaffee|القهوة|le café|Möchtest du einen Kaffee?
das Fleisch|اللحم|la viande|Er isst kein Fleisch.
das Gemüse|الخضرة|les légumes|Gemüse ist gesund.
der Apfel|التفاحة|la pomme|Der Apfel ist rot.
essen|أكل|manger|Wir essen um ein Uhr.
trinken|شرب|boire|Was trinken Sie?
die Rechnung|الفاتورة، لحساب|l'addition|Die Rechnung, bitte!`,
g: `<p>المفعول به كيبدل الأداة، ولكن <b>غير فالمذكر</b>: {der} كترجع {den}، و {ein} كترجع {einen}. المؤنث والمحايد والجمع ما كيتبدلوش.</p>
<table><tr><th></th><th>الفاعل</th><th>المفعول به</th></tr>
<tr><td>مذكر</td><td>der / ein Tee</td><td><b>den / einen</b> Tee</td></tr>
<tr><td>مؤنث</td><td>die / eine Suppe</td><td>die / eine Suppe</td></tr>
<tr><td>محايد</td><td>das / ein Brot</td><td>das / ein Brot</td></tr></table>
<p>مثال: {Der Tee ist heiß. Ich trinke den Tee.}</p>
<p>أفعال تأخذ Akkusativ: {haben, kaufen, essen, trinken, möchten, brauchen}.</p>`,
x: [["c","Ich trinke ___ Kaffee.",["einen","ein","eine"],"der Kaffee مذكر ومفعول به، إذن einen."],
["c","Möchten Sie ___ Suppe?",["eine","einen","ein"],"die Suppe مؤنث لا يتغير."],
["c","Wir kaufen ___ Brot.",["das","den","der"],"das Brot محايد لا يتغير."],
["c","Er isst ___ Apfel.",["den","der","das"],"der Apfel يصبح den Apfel."],
["o","Ich möchte einen Tee","أريد كأس شاي"],["o","Wir brauchen ein Brot","نحتاج خبزة"]] });

LESSONS.push({ id: "a1-5", level: "A1", de: "Meine Wohnung", ar: "السكن", gt: "النفي: nicht و kein",
w: `die Wohnung|الشقة|l'appartement|Die Wohnung hat drei Zimmer.
das Zimmer|البيت، الغرفة|la chambre, la pièce|Mein Zimmer ist klein.
die Küche|الكوزينة|la cuisine|Die Küche ist neu.
das Bad|الحمام|la salle de bain|Das Bad ist rechts.
der Tisch|الطبلة|la table|Der Tisch ist aus Holz.
der Stuhl|الكرسي|la chaise|Ich brauche einen Stuhl.
das Bett|السرير، الناموسية|le lit|Das Bett ist bequem.
die Miete|الكراء|le loyer|Die Miete kostet 600 Euro.
teuer|غالي|cher|Die Wohnung ist sehr teuer.
billig|رخيص|bon marché|Das Zimmer ist billig.`,
g: `<p>كاينين جوج طرق للنفي:</p>
<p><b>{kein}</b> كينفي اسم نكرة أو بلا أداة، بحال pas de: {Ich habe keinen Balkon.}</p>
<p><b>{nicht}</b> كينفي الفعل أو الصفة أو اسم معرفة: {Die Wohnung ist nicht teuer.}</p>
<p>{kein} كيتصرف بحال {ein}: {kein Tisch} فاعل، {keinen Tisch} مفعول به، {keine Küche} مؤنث وجمع.</p>
<p><b>القاعدة السريعة:</b> إذا الجملة المثبتة فيها {ein} أو بلا أداة استعمل {kein}. غير ذلك استعمل {nicht}.</p>`,
x: [["c","Das Zimmer ist ___ groß.",["nicht","kein","keine"],"groß صفة، والصفة تنفى بـ nicht."],
["c","Ich habe ___ Auto.",["kein","nicht","keinen"],"das Auto محايد ونكرة: kein."],
["c","Wir haben ___ Balkon.",["keinen","kein","nicht"],"der Balkon مفعول به مذكر: keinen."],
["c","Sie wohnt ___ in Berlin.",["nicht","kein","keine"],"هنا ننفي المكان، إذن nicht."],
["o","Die Wohnung ist nicht teuer","الشقة ليست غالية"],["o","Ich habe keine Zeit","ما عنديش الوقت"]] });

LESSONS.push({ id: "a1-6", level: "A1", de: "Mein Tag", ar: "يومي", gt: "ترتيب الجملة والأفعال المنفصلة",
w: `aufstehen|فاق، ناض|se lever|Ich stehe um sieben Uhr auf.
frühstücken|فطر|prendre le petit déjeuner|Wir frühstücken zusammen.
arbeiten|خدم|travailler|Sie arbeitet im Krankenhaus.
einkaufen|تقدّى، تسوّق|faire les courses|Ich kaufe am Samstag ein.
anrufen|عيط فالتيليفون|appeler|Ich rufe dich morgen an.
fernsehen|تفرج فالتلفزة|regarder la télé|Abends sehen wir fern.
schlafen|نعس|dormir|Das Baby schläft.
lernen|تعلم|apprendre|Ich lerne jeden Tag Deutsch.
immer|ديما|toujours|Er kommt immer pünktlich.
manchmal|مرة مرة|parfois|Manchmal koche ich.`,
g: `<p><b>القاعدة الذهبية:</b> الفعل المصرف كيكون ديما فـ <b>المركز 2</b>. إذا بديتي بالوقت، الفاعل كيدوز من بعد الفعل.</p>
<table><tr><th>1</th><th>2 فعل</th><th>3</th><th>الآخر</th></tr>
<tr><td>Ich</td><td>stehe</td><td>um sieben Uhr</td><td>auf</td></tr>
<tr><td>Um sieben Uhr</td><td>stehe</td><td>ich</td><td>auf</td></tr></table>
<p>الأفعال المنفصلة: الجزء الأول {auf, an, ein, fern} كيمشي <b>للآخر</b>: {anrufen} تصبح {Ich rufe dich an}.</p>`,
x: [["c","Ich rufe meine Mutter ___.",["an","auf","ein"],"anrufen: الجزء an في آخر الجملة."],
["c","Morgen ___ nach Casablanca.",["fahre ich","ich fahre","fahren ich"],"الفعل في المركز 2 بعد Morgen."],
["c","Sie steht um sechs Uhr ___.",["auf","an","aus"],"aufstehen."],
["o","Am Abend sehen wir fern","في المساء نتفرج على التلفاز"],
["o","Heute kaufe ich im Supermarkt ein","اليوم أتسوق في السوبرماركت"],
["c","Wann ___ du ein?",["kaufst","einkaufst","kaufen"],"السؤال أيضا: الفعل في المركز 2 والجزء في الآخر."]] });

LESSONS.push({ id: "a1-7", level: "A1", de: "Arbeit und Beruf", ar: "العمل والمهن", gt: "أفعال الكيفية können, müssen, wollen",
w: `der Beruf|المهنة|la profession|Was ist Ihr Beruf?
der Arzt|الطبيب|le médecin|Der Arzt hilft den Kranken.
die Krankenschwester|الممرضة|l'infirmière|Sie ist Krankenschwester.
der Koch|الطباخ|le cuisinier|Der Koch arbeitet im Hotel.
der Fahrer|السائق، الشيفور|le chauffeur|Mein Onkel ist Fahrer.
der Verkäufer|البائع|le vendeur|Der Verkäufer ist freundlich.
die Firma|الشركة|l'entreprise|Die Firma ist in Tanger.
das Geld|الفلوس|l'argent|Ich verdiene wenig Geld.
verdienen|كيربح، كيتخلص|gagner (salaire)|Er verdient gut.
müssen|خاصو، يجب|devoir|Ich muss heute arbeiten.`,
g: `<p>فعل الكيفية كيكون فالمركز 2، والفعل الثاني كيمشي <b>للآخر بالمصدر</b>: {Ich kann gut Deutsch sprechen.}</p>
<table><tr><th></th><th>können قدر</th><th>müssen خاص</th><th>wollen بغى</th></tr>
<tr><td>ich / er / sie</td><td>kann</td><td>muss</td><td>will</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td></tr>
<tr><td>wir / sie / Sie</td><td>können</td><td>müssen</td><td>wollen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td></tr></table>
<p>لاحظ: {ich} و {er} عندهم نفس الشكل بلا نهاية. وللطلب بأدب: {Ich möchte…} بحال je voudrais.</p>
<p>مع المهنة لا نضع أداة: {Ich bin Koch} بحال je suis cuisinier.</p>`,
x: [["c","Ich ___ heute arbeiten.",["muss","musst","müssen"],"ich muss."],
["c","Er ___ sehr gut kochen.",["kann","kannt","können"],"er kann بدون t."],
["c","Sie kann Deutsch ___.",["sprechen","spricht","sprach"],"الفعل الثاني في الآخر بالمصدر."],
["c","Mein Vater ist ___.",["Arzt","ein der Arzt","den Arzt"],"المهنة بدون أداة."],
["o","Ich will in Deutschland arbeiten","أريد أن أعمل في ألمانيا"],["o","Wir müssen früh aufstehen","يجب أن نستيقظ باكرا"]] });

LESSONS.push({ id: "a1-8", level: "A1", de: "In der Stadt", ar: "في المدينة", gt: "الأسئلة والأمر",
w: `die Straße|الزنقة، الشارع|la rue|Die Straße ist lang.
der Bahnhof|محطة القطار|la gare|Wo ist der Bahnhof?
die Haltestelle|محطة الطوبيس|l'arrêt|Die Haltestelle ist dort.
der Bus|الطوبيس|le bus|Der Bus kommt um zehn.
der Zug|القطار|le train|Der Zug hat Verspätung.
die Apotheke|الصيدلية|la pharmacie|Die Apotheke ist links.
links|على اليسار|à gauche|Gehen Sie links!
rechts|على اليمين|à droite|Das Hotel ist rechts.
geradeaus|نيشان|tout droit|Gehen Sie geradeaus!
die Fahrkarte|تذكرة السفر|le billet|Ich brauche eine Fahrkarte.`,
g: `<p>كلمات السؤال: {Wer} شكون، {Was} شنو، {Wo} فين، {Wohin} لفين، {Woher} منين، {Wann} فوقاش، {Wie} كيفاش، {Warum} علاش.</p>
<p>سؤال بنعم أو لا كيبدا بالفعل: {Ist der Bahnhof weit?}</p>
<p><b>الأمر:</b> مع الاحترام الفعل ثم Sie: {Gehen Sie geradeaus!} ومع الصاحب كنحيدو st-: {Geh links!} و {Komm bitte!}</p>
<p><b>احذر:</b> {wo} للمكان الثابت و {wohin} للحركة. {Wo bist du? Wohin gehst du?}</p>`,
x: [["c","___ ist die Apotheke?",["Wo","Wohin","Wer"],"مكان ثابت: wo."],
["c","___ fährt der Bus? – Nach Köln.",["Wohin","Wo","Woher"],"حركة نحو مكان: wohin."],
["c","___ kommst du? – Aus Meknes.",["Woher","Wohin","Wo"],"من أين: woher."],
["c","___ Sie bitte geradeaus!",["Gehen","Geht","Geh"],"الأمر مع Sie: الفعل بالمصدر ثم Sie."],
["o","Wann kommt der nächste Bus","متى تأتي الحافلة القادمة؟"],["o","Wo ist der Bahnhof","أين محطة القطار؟"]] });
