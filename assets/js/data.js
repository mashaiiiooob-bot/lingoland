// LingoLand OS v7 · llV7Ecosystem · educational data: words, grammar, listening, speaking, dialogs, story, test bank, missions, badges
const CATS=["همه","مدرسه","روزمره","سفر و شهر","طبیعت و سلامت","فناوری","احساس و شخصیت"];
const WORDS=[
["library","کتابخانه","/ˈlaɪbrəri/","I study in the library every day.","مدرسه"],["subject","درس / موضوع","/ˈsʌbdʒɪkt/","English is my favourite subject.","مدرسه"],["homework","تکلیف","/ˈhoʊmwɜːrk/","I do my homework after school.","مدرسه"],["exam","امتحان","/ɪɡˈzæm/","We have an English exam tomorrow.","مدرسه"],["question","سؤال","/ˈkwestʃən/","Can I ask a question?","مدرسه"],["answer","پاسخ","/ˈænsər/","Please answer the question.","مدرسه"],["dictionary","فرهنگ لغت","/ˈdɪkʃəneri/","Use a dictionary to find new words.","مدرسه"],["notebook","دفتر","/ˈnoʊtbʊk/","Write it in your notebook.","مدرسه"],["teacher","معلم","/ˈtiːtʃər/","Our teacher is very kind.","مدرسه"],["student","دانش‌آموز","/ˈstuːdənt/","She is a hard-working student.","مدرسه"],["lesson","درس (جلسه آموزشی)","/ˈlesn/","Today's lesson is about animals.","مدرسه"],["practice","تمرین کردن","/ˈpræktɪs/","Practice English every day.","مدرسه"],
["usually","معمولاً","/ˈjuːʒuəli/","I usually get up at six.","روزمره"],["always","همیشه","/ˈɔːlweɪz/","He always helps his friends.","روزمره"],["sometimes","گاهی","/ˈsʌmtaɪmz/","We sometimes play football.","روزمره"],["never","هرگز","/ˈnevər/","I never drink coffee.","روزمره"],["breakfast","صبحانه","/ˈbrekfəst/","I eat breakfast at seven.","روزمره"],["dinner","شام","/ˈdɪnər/","We have dinner together.","روزمره"],["busy","مشغول","/ˈbɪzi/","I am busy today.","روزمره"],["free","آزاد / رایگان","/friː/","Are you free this afternoon?","روزمره"],["early","زود","/ˈɜːrli/","She arrives early.","روزمره"],["late","دیر","/leɪt/","Don't be late for school.","روزمره"],["together","با هم","/təˈɡeðər/","Let's study together.","روزمره"],["every day","هر روز","/ˈevri deɪ/","I read English every day.","روزمره"],
["travel","سفر کردن","/ˈtrævəl/","I love to travel by train.","سفر و شهر"],["ticket","بلیت","/ˈtɪkɪt/","Buy a ticket for the bus.","سفر و شهر"],["station","ایستگاه","/ˈsteɪʃn/","The station is near my house.","سفر و شهر"],["airport","فرودگاه","/ˈeərpɔːrt/","We went to the airport early.","سفر و شهر"],["map","نقشه","/mæp/","Look at the map carefully.","سفر و شهر"],["street","خیابان","/striːt/","Our school is on this street.","سفر و شهر"],["museum","موزه","/mjuˈziːəm/","The museum opens at nine.","سفر و شهر"],["hotel","هتل","/hoʊˈtel/","They stayed in a big hotel.","سفر و شهر"],["visit","بازدید کردن","/ˈvɪzɪt/","We visit our grandparents on Friday.","سفر و شهر"],["journey","سفر / مسیر","/ˈdʒɜːrni/","It was a long journey.","سفر و شهر"],["bridge","پل","/brɪdʒ/","The bridge is over the river.","سفر و شهر"],["market","بازار","/ˈmɑːrkɪt/","Mother buys fruit at the market.","سفر و شهر"],
["healthy","سالم","/ˈhelθi/","Fruit is healthy food.","طبیعت و سلامت"],["exercise","ورزش / تمرین","/ˈeksərsaɪz/","Exercise keeps you strong.","طبیعت و سلامت"],["weather","هوا / آب‌وهوا","/ˈweðər/","The weather is sunny today.","طبیعت و سلامت"],["rainy","بارانی","/ˈreɪni/","It is rainy in spring.","طبیعت و سلامت"],["mountain","کوه","/ˈmaʊntn/","We climbed the mountain.","طبیعت و سلامت"],["river","رودخانه","/ˈrɪvər/","The river is clean and blue.","طبیعت و سلامت"],["forest","جنگل","/ˈfɔːrɪst/","Many animals live in the forest.","طبیعت و سلامت"],["animal","حیوان","/ˈænɪml/","The cat is a lovely animal.","طبیعت و سلامت"],["strong","قوی","/strɔːŋ/","He is strong and fast.","طبیعت و سلامت"],["tired","خسته","/ˈtaɪərd/","I am tired after the game.","طبیعت و سلامت"],["doctor","پزشک","/ˈdɑːktər/","The doctor helped my father.","طبیعت و سلامت"],["water","آب","/ˈwɔːtər/","Drink water every day.","طبیعت و سلامت"],
["computer","رایانه","/kəmˈpjuːtər/","I use a computer for homework.","فناوری"],["phone","تلفن","/foʊn/","My phone is on the desk.","فناوری"],["internet","اینترنت","/ˈɪntərnet/","We learn English on the internet.","فناوری"],["website","وب‌سایت","/ˈwebsaɪt/","This website is for students.","فناوری"],["video","ویدیو","/ˈvɪdioʊ/","Watch this English video.","فناوری"],["message","پیام","/ˈmesɪdʒ/","Send me a message tonight.","فناوری"],["online","آنلاین / برخط","/ˌɑːnˈlaɪn/","Our class is online today.","فناوری"],["game","بازی","/ɡeɪm/","This game teaches new words.","فناوری"],["download","دانلود کردن","/ˌdaʊnˈloʊd/","Download the lesson file.","فناوری"],["screen","صفحه نمایش","/skriːn/","Look at the screen, please.","فناوری"],["keyboard","صفحه‌کلید","/ˈkiːbɔːrd/","Type with the keyboard.","فناوری"],["camera","دوربین","/ˈkæmərə/","Take a photo with the camera.","فناوری"],
["happy","خوشحال","/ˈhæpi/","I am happy today.","احساس و شخصیت"],["kind","مهربان","/kaɪnd/","Be kind to everyone.","احساس و شخصیت"],["brave","شجاع","/breɪv/","The brave boy helped his friend.","احساس و شخصیت"],["clever","باهوش","/ˈklevər/","She is a clever student.","احساس و شخصیت"],["friendly","دوستانه","/ˈfrendli/","Our neighbours are friendly.","احساس و شخصیت"],["careful","مراقب / دقیق","/ˈkeərfl/","Be careful on the street.","احساس و شخصیت"],["important","مهم","/ɪmˈpɔːrtnt/","English is important for my future.","احساس و شخصیت"],["interesting","جالب","/ˈɪntrəstɪŋ/","This story is interesting.","احساس و شخصیت"],["difficult","دشوار","/ˈdɪfɪkəlt/","The exam was difficult.","احساس و شخصیت"],["easy","آسان","/ˈiːzi/","This question is easy.","احساس و شخصیت"],["ready","آماده","/ˈredi/","Are you ready to start?","احساس و شخصیت"],["proud","مفتخر","/praʊd/","I am proud of my school.","احساس و شخصیت"]
];
const GRAMMAR=[
{title:"حال ساده (Present Simple)",rule:"برای عادت‌ها و کارهای همیشگی. با he/she/it به فعل s یا es اضافه می‌شود.",rows:[["I / You / We / They","play, study, go"],["He / She / It","plays, studies, goes"],["قیدهای تکرار","always, usually, sometimes, never"]],ex:["I usually get up at six.","She studies English every day.","They never play in class."],quiz:[
{q:"She ___ to school by bus.",o:["go","goes","going","gone"],a:1,why:"با She به فعل es اضافه می‌شود: goes."},
{q:"I ___ football on Fridays.",o:["plays","play","playing","played"],a:1,why:"با I فعل بدون s می‌آید: play."},
{q:"He ___ TV every night.",o:["watch","watchs","watches","watching"],a:2,why:"فعل‌های پایان‌یافته به ch با he/she/it، es می‌گیرند: watches."}]},
{title:"گذشته ساده (Past Simple)",rule:"برای کاری که در گذشته تمام شده. بیشتر فعل‌ها ed می‌گیرند؛ بعضی فعل‌ها بی‌قاعده‌اند.",rows:[["play → played","watch → watched"],["go → went","see → saw"],["buy → bought","have → had"]],ex:["We visited the museum yesterday.","He bought a new notebook.","They saw a good film last night."],quiz:[
{q:"Yesterday we ___ to the park.",o:["go","goes","went","gone"],a:2,why:"گذشته go می‌شود went."},
{q:"She ___ a cake last week.",o:["make","makes","made","making"],a:2,why:"گذشته make می‌شود made."},
{q:"They ___ football yesterday.",o:["play","played","plays","playing"],a:1,why:"برای گذشته ساده played درست است."}]},
{title:"صفت تفضیلی و عالی (Comparative / Superlative)",rule:"برای مقایسه دو چیز er + than و برای بهترین/بزرگ‌ترین the + est. صفت‌های بلند: more / the most.",rows:[["tall → taller → the tallest","big → bigger → the biggest"],["happy → happier → the happiest","interesting → more interesting → the most interesting"]],ex:["Ali is taller than Reza.","This is the biggest city in Iran.","English is more interesting than history for me."],quiz:[
{q:"My bag is ___ than yours.",o:["big","bigger","biggest","more big"],a:1,why:"مقایسه دو چیز: bigger than."},
{q:"She is the ___ student in class.",o:["clever","cleverer","cleverest","more clever"],a:2,why:"با the صفت عالی می‌آید: the cleverest."},
{q:"This book is ___ than that one.",o:["interesting","more interesting","most interesting","interestinger"],a:1,why:"صفت بلند با more مقایسه می‌شود."}]},
{title:"توانایی و الزام (can / must / should)",rule:"can = توانستن، must = باید (الزام)، should = بهتر است (توصیه). بعد از هر سه، فعل ساده می‌آید.",rows:[["can swim","می‌توانم شنا کنم"],["must study","باید درس بخوانم"],["should rest","بهتر است استراحت کنی"]],ex:["I can speak English a little.","You must be careful.","You should practice every day."],quiz:[
{q:"You ___ wear a seat belt in the car.",o:["can","must","should to","musts"],a:1,why:"الزام و قانون: must."},
{q:"She ___ play the piano very well.",o:["can","musts","should to","cans"],a:0,why:"توانایی: can."},
{q:"You look tired. You ___ rest.",o:["should","musts","cans","should to"],a:0,why:"توصیه: should."}]},
{title:"حال استمراری (Present Continuous)",rule:"برای کاری که همین الان در حال انجام است: am/is/are + فعل + ing.",rows:[["I am studying","She is reading"],["They are playing","We are learning"]],ex:["Look! The baby is sleeping.","I am learning English now.","They are playing football at the moment."],quiz:[
{q:"Look! It ___ now.",o:["rain","rains","is raining","rained"],a:2,why:"همین الان: is raining."},
{q:"They ___ English at the moment.",o:["study","are studying","studies","studied"],a:1,why:"با They فعل are + ing می‌آید."},
{q:"I ___ my homework now.",o:["do","does","am doing","did"],a:2,why:"با I فعل am + ing می‌آید."}]},
{title:"آینده با going to و will",rule:"going to برای برنامه و قصد نزدیک؛ will برای تصمیم لحظه‌ای و پیش‌بینی.",rows:[["I am going to travel","قصد دارم سفر کنم"],["I will help you","کمکت می‌کنم (تصمیم الان)"]],ex:["We are going to visit Isfahan next week.","Don't worry, I will help you.","It will rain tomorrow."],quiz:[
{q:"We ___ visit our grandparents tomorrow. (برنامه داریم)",o:["are going to","goes to","will to","going"],a:0,why:"برنامه از قبل: are going to."},
{q:"The phone is ringing. I ___ answer it.",o:["am going","will","goes","answering"],a:1,why:"تصمیم لحظه‌ای: will."},
{q:"She ___ study medicine in the future.",o:["is going to","go","goes to study to","will to"],a:0,why:"قصد و برنامه: is going to."}]}
];
const LISTEN=[
{t:"Sara usually gets up at six thirty and eats breakfast with her family.",q:"سارا معمولاً ساعت چند بیدار می‌شود؟",o:["شش","شش و نیم","هفت","هفت و نیم"],a:1},
{t:"The library is next to the science lab, on the second floor.",q:"کتابخانه کجاست؟",o:["کنار آزمایشگاه علوم","داخل حیاط","طبقه اول","کنار دفتر"],a:0},
{t:"We visited a museum last Friday and saw old maps and photos.",q:"آن‌ها جمعه گذشته کجا رفتند؟",o:["پارک","موزه","بازار","کتابخانه"],a:1},
{t:"Ali is taller than his brother, but his brother is faster.",q:"چه کسی سریع‌تر است؟",o:["علی","برادر علی","هر دو برابر","مشخص نیست"],a:1},
{t:"You should drink water and rest when you feel tired.",q:"توصیه جمله چیست؟",o:["ورزش کن","آب بنوش و استراحت کن","درس بخوان","زود بخواب"],a:1},
{t:"The train to Mashhad leaves at nine fifteen from platform three.",q:"قطار ساعت چند حرکت می‌کند؟",o:["نه","نه و ربع","سه","ده و ربع"],a:1},
{t:"My favourite subject is English because I love stories and songs.",q:"چرا انگلیسی درس مورد علاقه اوست؟",o:["آسان است","داستان و آهنگ دوست دارد","معلمش مهربان است","امتحان ندارد"],a:1},
{t:"It is raining now, so the students are playing in the hall.",q:"دانش‌آموزان کجا بازی می‌کنند؟",o:["حیاط","سالن","کلاس","پارک"],a:1},
{t:"We are going to travel to Shiraz next month by plane.",q:"آن‌ها چطور به شیراز می‌روند؟",o:["قطار","اتوبوس","هواپیما","ماشین"],a:2},
{t:"The doctor said exercise and healthy food keep you strong.",q:"پزشک چه گفت؟",o:["فقط استراحت کن","ورزش و غذای سالم قوی‌ات می‌کند","دارو بخور","کم آب بنوش"],a:1},
{t:"Reza bought a blue notebook and a black pen from the market.",q:"رضا چه خرید؟",o:["دفتر آبی و خودکار مشکی","کتاب و مداد","کیف آبی","دفتر مشکی"],a:0},
{t:"English class starts at eight and finishes at nine thirty.",q:"کلاس انگلیسی کی تمام می‌شود؟",o:["هشت","نه","نه و نیم","ده"],a:2}
];
const SPEAK=[
["Hello! Nice to meet you.","سلام! از آشنایی با تو خوشحالم."],
["I am a student at this school.","من دانش‌آموز این مدرسه هستم."],
["English is my favourite subject.","انگلیسی درس مورد علاقه من است."],
["Can you help me, please?","می‌توانی لطفاً کمکم کنی؟"],
["I usually study in the evening.","معمولاً عصرها درس می‌خوانم."],
["We visited a museum last week.","هفته گذشته از یک موزه بازدید کردیم."],
["I can speak English a little.","می‌توانم کمی انگلیسی صحبت کنم."],
["You should practice every day.","باید هر روز تمرین کنی."],
["Where is the library, please?","ببخشید، کتابخانه کجاست؟"],
["I am going to travel next month.","ماه آینده قصد سفر دارم."],
["This story is very interesting.","این داستان خیلی جالب است."],
["Thank you very much for your help.","از کمکت خیلی ممنونم."]
];
const DIALOGS=[
{title:"در مدرسه",lines:[["A","Excuse me, where is the library?"],["B","It is on the second floor, next to the lab."],["A","Thank you very much."],["B","You're welcome."]]},
{title:"معرفی خود",lines:[["A","Hi! What is your name?"],["B","I am Sara. I am in grade eight."],["A","Nice to meet you, Sara."],["B","Nice to meet you too."]]},
{title:"خرید بلیت",lines:[["A","A ticket to Tehran, please."],["B","The train leaves at nine fifteen."],["A","How much is it?"],["B","Two hundred thousand tomans."]]},
{title:"برنامه آخر هفته",lines:[["A","What are you going to do on Friday?"],["B","I am going to visit my grandparents."],["A","That sounds nice!"],["B","Yes, we always have lunch together."]]}
];
const STORY={
start:{fa:"صبح یک روز بارانی، گوشی‌ات یک پیام عجیب دریافت می‌کند: «{name}، سیگنال LingoLand گم شده است. فقط تو می‌توانی آن را پیدا کنی.» سه مسیر پیش رویت است.",en:"{name}, the LingoLand signal is lost. Only you can find it.",choices:[["به کتابخانه مدرسه بروم","library"],["به ایستگاه قطار بروم","station"],["اول با دوستم تماس بگیرم","friend"]]},
library:{fa:"در کتابخانه، خانم کتابدار می‌گوید آخرین سیگنال از یک کتاب قدیمی آمده. روی میز سه کتاب است.",en:"The last signal came from an old book on this table.",choices:[["کتاب نقشه‌ها را باز کنم","mapbook"],["کتاب داستان‌ها را باز کنم","storybook"],["از کتابدار راهنمایی بخواهم","librarian"]]},
station:{fa:"در ایستگاه، تابلوی قطارها خاموش و روشن می‌شود. یک مأمور ایستگاه به تو نگاه می‌کند.",en:"The train to the Signal Tower leaves in ten minutes.",choices:[["بلیت بخرم و سوار شوم","train"],["از مأمور درباره سیگنال بپرسم","officer"],["تابلو را دقیق بررسی کنم","board"]]},
friend:{fa:"دوستت سارا می‌گوید: «من دیشب یک نور آبی بالای برج مدرسه دیدم!»",en:"I saw a blue light above the school tower last night!",choices:[["با سارا به برج مدرسه برویم","tower"],["اول در اینترنت جست‌وجو کنیم","search"],["به کتابخانه برویم","library"]]},
mapbook:{fa:"داخل کتاب نقشه‌ها، یک نقشه از شهر با یک نقطه نورانی پیدا می‌کنی: برج سیگنال.",en:"The Signal Tower is behind the old museum.",quiz:{q:"معنی «museum» چیست؟",o:["موزه","بازار","ایستگاه","پل"],a:0},next:"museum"},
storybook:{fa:"داستان کتاب درباره دختری است که با کلمات انگلیسی درها را باز می‌کرد. یک جمله ناتمام می‌بینی.",en:"She ___ the door with a magic word yesterday.",quiz:{q:"جای خالی را کامل کن:",o:["open","opens","opened","opening"],a:2},next:"door"},
librarian:{fa:"کتابدار لبخند می‌زند: «اگر سه سؤال را درست جواب بدهی، کلید برج را می‌دهم.»",en:"Answer my question and take the tower key.",quiz:{q:"She ___ English every day.",o:["study","studies","studying","studied"],a:1},next:"tower"},
train:{fa:"قطار حرکت می‌کند. کنار پنجره، پیرمردی می‌گوید سیگنال وقتی گم شد که مردم تمرین‌کردن را کنار گذاشتند.",en:"People stopped practicing, so the signal became weak.",choices:[["از او راه حل بپرسم","oldman"],["از پنجره شهر را نگاه کنم","window"]]},
officer:{fa:"مأمور می‌گوید قطار بعدی ده دقیقه دیگر می‌رود و برج سیگنال پشت موزه قدیمی است.",en:"The Signal Tower is behind the old museum.",choices:[["سوار قطار شوم","train"],["پیاده به سمت موزه بروم","museum"]]},
board:{fa:"روی تابلو با حروف انگلیسی نوشته شده: PRACTICE EVERY DAY. ناگهان تابلو روشن می‌شود.",en:"PRACTICE EVERY DAY",quiz:{q:"معنی این جمله چیست؟",o:["هر روز تمرین کن","هر روز بخواب","زود بیدار شو","بازی کن"],a:0},next:"train"},
tower:{fa:"در برج مدرسه، یک دستگاه قدیمی با صفحه خاموش پیدا می‌کنی. روی آن نوشته: برای روشن‌شدن، جمله درست را انتخاب کن.",en:"Choose the correct sentence to start the machine.",quiz:{q:"کدام جمله درست است؟",o:["I am student.","I am a student.","I is a student.","I are student."],a:1},next:"machine"},
search:{fa:"در اینترنت می‌خوانی: «سیگنال LingoLand با تمرین روزانه قوی می‌شود.» یک ویدیو هم هست.",en:"The signal becomes strong with daily practice.",choices:[["ویدیو را ببینم","video"],["به برج مدرسه برویم","tower"]]},
museum:{fa:"پشت موزه، برج سیگنال را می‌بینی. در برج قفل است و روی در یک معمای لغت نوشته شده.",en:"I am a place where you read and borrow books. What am I?",quiz:{q:"پاسخ معما چیست؟",o:["market","library","station","hotel"],a:1},next:"tower"},
door:{fa:"درِ مخفی کتابخانه باز می‌شود و راه‌پله‌ای به سمت برج می‌بینی.",en:"A secret door opens behind the bookshelf.",choices:[["از راه‌پله بالا بروم","tower"],["سارا را صدا کنم","friend2"]]},
oldman:{fa:"پیرمرد می‌گوید: «هر لغتی که یاد بگیری، سیگنال قوی‌تر می‌شود.» قطار به ایستگاه برج می‌رسد.",en:"Every word you learn makes the signal stronger.",choices:[["به سمت برج بروم","museum"]]},
window:{fa:"از پنجره، نور آبی برج را می‌بینی که کم‌کم ضعیف می‌شود. باید عجله کنی!",en:"Hurry! The blue light is getting weaker.",choices:[["در ایستگاه بعدی پیاده شوم","museum"]]},
video:{fa:"ویدیو نشان می‌دهد دستگاه برج با پاسخ درست سؤال‌ها روشن می‌شود.",en:"Answer the questions and the machine will start.",choices:[["به برج برویم","tower"]]},
friend2:{fa:"سارا می‌آید و با هم از راه‌پله بالا می‌روید. کار تیمی همیشه بهتر است!",en:"Teamwork makes everything easier.",choices:[["با هم وارد برج شویم","tower"]]},
machine:{fa:"دستگاه روشن می‌شود اما سیگنال هنوز ضعیف است. صفحه نمایش می‌گوید: «یک مأموریت دیگر مانده.»",en:"One more mission: choose the best advice for learners.",quiz:{q:"بهترین توصیه برای یادگیری زبان چیست؟",o:["You should practice every day.","You should never practice.","You must sleep in class.","You can forget new words."],a:0},next:"final"},
final:{fa:"سیگنال برگشت! نور آبی روی کل شهر پخش می‌شود و گوشی‌ات پیام می‌دهد: «{name}، تو قهرمان LingoLand هستی. یادت باشد: تمرین روزانه، راز موفقیت است.»",en:"{name}, you are the hero of LingoLand. Daily practice is the secret of success.",end:true}
};
const TESTBANK=[
{q:"معنی «library» چیست؟",o:["کتابخانه","بازار","ایستگاه","موزه"],a:0},
{q:"She ___ to school every day.",o:["go","goes","going","gone"],a:1},
{q:"معنی «usually» چیست؟",o:["هرگز","همیشه","معمولاً","گاهی"],a:2},
{q:"Yesterday we ___ a museum.",o:["visit","visits","visited","visiting"],a:2},
{q:"Ali is ___ than Reza.",o:["tall","taller","tallest","more tall"],a:1},
{q:"معنی «ticket» چیست؟",o:["نقشه","بلیت","پل","خیابان"],a:1},
{q:"You ___ be careful on the street.",o:["must","musts","must to","musting"],a:0},
{q:"Look! It ___ now.",o:["rain","rains","is raining","rained"],a:2},
{q:"معنی «healthy» چیست؟",o:["خسته","قوی","سالم","مشغول"],a:2},
{q:"We ___ travel next month. (برنامه داریم)",o:["are going to","goes to","will to","going"],a:0},
{q:"معنی «question» چیست؟",o:["پاسخ","سؤال","درس","امتحان"],a:1},
{q:"He ___ TV every night.",o:["watch","watches","watching","watched yesterday"],a:1},
{q:"معنی «brave» چیست؟",o:["مهربان","باهوش","شجاع","دوستانه"],a:2},
{q:"This is the ___ city in Iran.",o:["big","bigger","biggest","more big"],a:2},
{q:"معنی «practice» چیست؟",o:["تمرین کردن","سفر کردن","خریدن","خوابیدن"],a:0},
{q:"I ___ English now.",o:["study","am studying","studies","studied yesterday"],a:1},
{q:"معنی «journey» چیست؟",o:["ایستگاه","سفر","هتل","بازار"],a:1},
{q:"She ___ play the piano.",o:["can","cans","can to","canning"],a:0},
{q:"معنی «important» چیست؟",o:["جالب","دشوار","مهم","آسان"],a:2},
{q:"They ___ football yesterday.",o:["play","plays","played","playing"],a:2},
{q:"معنی «dictionary» چیست؟",o:["دفتر","فرهنگ لغت","کتاب داستان","نقشه"],a:1},
{q:"You look tired. You ___ rest.",o:["should","shoulds","should to","shoulding"],a:0},
{q:"معنی «weather» چیست؟",o:["باران","کوه","آب‌وهوا","جنگل"],a:2},
{q:"My bag is ___ than yours.",o:["heavy","heavier","heaviest","more heavy"],a:1},
{q:"معنی «message» چیست؟",o:["پیام","ویدیو","صفحه نمایش","دوربین"],a:0},
{q:"We ___ our grandparents on Fridays.",o:["visit","visits","visiting now","visited tomorrow"],a:0},
{q:"معنی «careful» چیست؟",o:["مراقب","خوشحال","آماده","مفتخر"],a:0},
{q:"The phone is ringing. I ___ answer it.",o:["will","wills","will to","willing"],a:0},
{q:"معنی «forest» چیست؟",o:["رودخانه","جنگل","کوه","دریا"],a:1},
{q:"She is the ___ student in class.",o:["clever","cleverer","cleverest","more clever"],a:2}
];
const MISSIONS=[
{id:"pre",t:"آزمون ورودی را کامل کن",d:"سطح شروع خودت را مشخص کن",pts:30},
{id:"words10",t:"۱۰ لغت را یاد بگیر",d:"در بخش واژگان علامت «یاد گرفتم» بزن",pts:30},
{id:"grammar3",t:"۳ درس گرامر را کامل کن",d:"تست هر درس را درست بزن",pts:40},
{id:"listen5",t:"۵ تمرین شنیداری",d:"به سؤال‌های شنیداری پاسخ بده",pts:30},
{id:"speak5",t:"۵ جمله مکالمه تمرین کن",d:"با میکروفون یا خودارزیابی",pts:30},
{id:"story",t:"داستان تعاملی را تمام کن",d:"سیگنال گمشده را پیدا کن",pts:50},
{id:"game3",t:"در ۳ بازی برنده شو",d:"بازی‌های آموزشی",pts:40},
{id:"mistake",t:"۵ اشتباه را اصلاح کن",d:"در باشگاه اشتباه‌ها",pts:30},
{id:"post",t:"آزمون پایانی را کامل کن",d:"پیشرفت خودت را ببین",pts:30}
];
const BADGES=[
{id:"start",ic:"◆",t:"شروع قدرتمند",d:"آزمون ورودی کامل شد"},
{id:"words",ic:"▲",t:"واژه‌دان",d:"۱۰ لغت یاد گرفته شد"},
{id:"grammar",ic:"⬣",t:"استاد گرامر",d:"۳ درس گرامر کامل شد"},
{id:"ear",ic:"●",t:"گوش تیز",d:"۵ تمرین شنیداری"},
{id:"voice",ic:"★",t:"صدای مطمئن",d:"۵ جمله مکالمه"},
{id:"hero",ic:"♛",t:"قهرمان داستان",d:"داستان تعاملی تمام شد"},
{id:"gamer",ic:"✦",t:"بازیکن حرفه‌ای",d:"۳ برد در بازی‌ها"},
{id:"fixer",ic:"⬢",t:"اصلاح‌گر",d:"۵ اشتباه اصلاح شد"},
{id:"finish",ic:"♜",t:"پایان درخشان",d:"آزمون پایانی کامل شد"}
];
