/* AI English Academy — Structured Curriculum
   Version 1.0 | Burmese explanations + English examples
   Keep API keys out of this file. */
"use strict";

window.AEA_CURRICULUM = {
  version: "1.0.0",
  levels: [
    {id:"Beginner",name:"Beginner",my:"အခြေခံအဆင့်",description:"အင်္ဂလိပ်စာကို အစမှ စနစ်တကျ စတင်လေ့လာရန်။"},
    {id:"Elementary",name:"Elementary",my:"အခြေခံကျွမ်းကျင်အဆင့်",description:"နေ့စဉ်ဘဝတွင် အသုံးများသော ဝါကျများကို တည်ဆောက်ရန်။"},
    {id:"Intermediate",name:"Intermediate",my:"အလယ်အလတ်အဆင့်",description:"ပိုမိုရှုပ်ထွေးသော Grammar နှင့် ဆက်သွယ်ပြောဆိုမှုကို လေ့ကျင့်ရန်။"},
    {id:"Advanced",name:"Advanced",my:"အဆင့်မြင့်",description:"တိကျသဘာဝကျသော အင်္ဂလိပ်စာနှင့် အတွေးအခေါ်ဖော်ပြမှုကို ကျွမ်းကျင်ရန်။"}
  ],
  subjects: [
    {id:"Grammar",name:"Grammar",my:"သဒ္ဒါ",icon:"📘"},
    {id:"Vocabulary",name:"Vocabulary",my:"ဝေါဟာရ",icon:"🧠"},
    {id:"Sentence Building",name:"Sentence Building",my:"ဝါကျတည်ဆောက်ခြင်း",icon:"🧩"},
    {id:"Reading & Writing",name:"Reading & Writing",my:"ဖတ်ခြင်းနှင့် ရေးခြင်း",icon:"✍️"},
    {id:"Listening & Speaking",name:"Listening & Speaking",my:"နားထောင်ခြင်းနှင့် ပြောခြင်း",icon:"🎧"}
  ],
  lessons: [
    {
      id:"beg-g-01",level:"Beginner",subject:"Grammar",title:"English Sentence အခြေခံ",
      description:"Subject + Verb + Object ပုံစံကို နားလည်ပြီး ရိုးရှင်းသော ဝါကျတည်ဆောက်မည်။",
      objective:["Subject, Verb, Object ကို ခွဲခြားနိုင်ရန်","ရိုးရှင်းသော အပြုဝါကျ ရေးနိုင်ရန်"],
      explanation:"အင်္ဂလိပ်ဝါကျတစ်ကြောင်းတွင် အများအားဖြင့် ဘယ်သူ/ဘာက (Subject)၊ ဘာလုပ်သည် (Verb)၊ ဘယ်သူ/ဘာကို (Object) ဆိုသည့် အစီအစဉ်ရှိသည်။ English ဝါကျတွင် Subject ကို အရင်ထားပြီး Verb ကို နောက်တွင်ထားရသည်။",
      formula:"Subject + Verb + Object (S + V + O)",
      steps:["လုပ်ဆောင်သူကို ရှာပါ — Subject။","လုပ်ဆောင်ချက်ကို ရှာပါ — Verb။","လုပ်ဆောင်ချက် သက်ရောက်ခံရသည့်အရာရှိလျှင် Object ကို နောက်တွင်ထားပါ။","ဝါကျအစ စာလုံးကို အကြီးဖြင့်ရေးပြီး အဆုံးတွင် full stop ထည့်ပါ။"],
      forms:[{name:"အပြုဝါကျ",pattern:"I + read + books.",my:"ကျွန်တော်/ကျွန်မ စာအုပ်တွေ ဖတ်တယ်။"}],
      examples:[{en:"I drink water.",my:"ကျွန်တော်/ကျွန်မ ရေသောက်တယ်။",note:"I = Subject, drink = Verb, water = Object."},{en:"She likes music.",my:"သူမ သီချင်းကြိုက်တယ်။",note:"She က Subject၊ likes က Verb၊ music က Object ဖြစ်သည်။"},{en:"They play football.",my:"သူတို့ ဘောလုံးကစားတယ်။",note:"They + play + football ပုံစံဖြစ်သည်။"}],
      mistakes:[{wrong:"I water drink.",right:"I drink water.",why:"English တွင် Verb သည် Object ထက် အရင်လာသည်။"}],
      practice:{question:"Choose the correct sentence.",options:["I apples eat.","I eat apples.","Eat I apples."],answer:1,explanation:"Subject (I) + Verb (eat) + Object (apples) ဖြစ်သောကြောင့် ဒုတိယဝါကျ မှန်သည်။"}
    },
    {
      id:"beg-g-02",level:"Beginner",subject:"Grammar",title:"Be Verbs — am / is / are",
      description:"လူ၊ အရာဝတ္ထုနှင့် အခြေအနေကို ဖော်ပြရာတွင် be verb သုံးပုံ။",
      objective:["am/is/are ကို Subject နှင့်တွဲသုံးရန်","အပြု၊ အငြင်း၊ အမေးပုံစံများ ရေးရန်"],
      explanation:"Be verb သည် ဖြစ်သည်၊ ရှိသည်၊ အခြေအနေတစ်ခုဖြစ်သည်ဟု ဖော်ပြရာတွင် သုံးသည်။ I နှင့် am၊ he/she/it နှင့် is၊ you/we/they နှင့် are ကို သုံးပါ။",
      formula:"Positive: Subject + am/is/are + complement. | Negative: Subject + am/is/are + not + complement. | Question: Am/Is/Are + subject + complement?",
      steps:["Subject ကိုကြည့်ပါ။","I ဆိုလျှင် am၊ he/she/it ဆိုလျှင် is ကိုရွေးပါ။","You/we/they သို့မဟုတ် အများကိန်းဆိုလျှင် are ကိုရွေးပါ။","အငြင်းဝါကျတွင် not ထည့်ပြီး အမေးဝါကျတွင် be verb ကို ရှေ့တင်ပါ။"],
      forms:[{name:"အပြု",pattern:"She is happy.",my:"သူမ ပျော်နေတယ်။"},{name:"အငြင်း",pattern:"She is not happy.",my:"သူမ မပျော်ဘူး။"},{name:"အမေး",pattern:"Is she happy?",my:"သူမ ပျော်နေလား။"}],
      examples:[{en:"I am a student.",my:"ကျွန်တော်/ကျွန်မ ကျောင်းသား/သူ ဖြစ်တယ်။",note:"I နှင့် am သုံးသည်။"},{en:"He is tired.",my:"သူ ပင်ပန်းနေတယ်။",note:"He နှင့် is သုံးသည်။"},{en:"They are at home.",my:"သူတို့ အိမ်မှာရှိတယ်။",note:"They နှင့် are သုံးသည်။"}],
      mistakes:[{wrong:"I is ready.",right:"I am ready.",why:"I နှင့် am ကိုသာ တွဲသုံးသည်။"},{wrong:"She are kind.",right:"She is kind.",why:"She သည် တစ်ဦးကိန်းဖြစ်၍ is သုံးသည်။"}],
      practice:{question:"My brother ___ a doctor.",options:["am","is","are"],answer:1,explanation:"My brother သည် he နှင့်တူသော တစ်ဦးကိန်း Subject ဖြစ်သောကြောင့် is သုံးသည်။"}
    },
    {
      id:"beg-g-03",level:"Beginner",subject:"Grammar",title:"Present Simple — နေ့စဉ်လုပ်ရပ်",
      description:"အလေ့အကျင့်၊ နေ့စဉ်လုပ်ရပ်နှင့် အမှန်တရားများကို ပြောဆိုရန်။",
      objective:["Present Simple ကို မှန်ကန်စွာသုံးရန်","do/does ဖြင့် အငြင်းနှင့် အမေးပြုလုပ်ရန်"],
      explanation:"ပုံမှန်လုပ်နေကျအရာ၊ အလေ့အကျင့်နှင့် အမြဲမှန်သောအချက်များကို Present Simple ဖြင့် ဖော်ပြသည်။ He/She/It နှင့် Verb တွင် s သို့မဟုတ် es ထည့်ရသည်။ အငြင်း/အမေးတွင် does သုံးပြီးနောက် မူရင်း Verb ကို ပြန်သုံးပါ။",
      formula:"Positive: I/You/We/They + V1. He/She/It + V-s/es. | Negative: Subject + do/does not + V1. | Question: Do/Does + subject + V1?",
      steps:["နေ့စဉ်လုပ်ရပ်လား၊ အလေ့အကျင့်လား စစ်ပါ။","He/She/It ဖြစ်လျှင် အပြုဝါကျ Verb တွင် s/es ထည့်ပါ။","အငြင်းဝါကျတွင် don't/doesn't သုံးပါ။","အမေးဝါကျတွင် Do/Does ကို ရှေ့တင်ပြီး Verb ကို V1 ထားပါ။"],      forms:[
        {name:"အပြု",pattern:"I work every day.",my:"ကျွန်တော် နေ့တိုင်း အလုပ်လုပ်တယ်။"},
        {name:"အငြင်း",pattern:"I do not work every day.",my:"ကျွန်တော် နေ့တိုင်း အလုပ်မလုပ်ဘူး။"},
        {name:"အမေး",pattern:"Do you work every day?",my:"မင်း နေ့တိုင်း အလုပ်လုပ်သလား။"},
        {name:"He/She အပြု",pattern:"She works every day.",my:"သူမ နေ့တိုင်း အလုပ်လုပ်တယ်။"}
      ],
      examples:[
        {en:"I wake up at six.",my:"ကျွန်တော် ခြောက်နာရီမှာ အိပ်ရာထတယ်။",note:"I နှင့် wake ကို V1 အတိုင်းသုံးသည်။"},
        {en:"He plays football.",my:"သူ ဘောလုံးကစားတယ်။",note:"He ဖြစ်သောကြောင့် play ကို plays ပြောင်းသည်။"},
        {en:"She doesn't like coffee.",my:"သူမ ကော်ဖီမကြိုက်ဘူး။",note:"doesn't နောက်တွင် like ကို မူရင်းအတိုင်းထားသည်။"}
      ],
      mistakes:[
        {wrong:"He play football.",right:"He plays football.",why:"He နှင့် အပြုဝါကျတွင် Verb ကို s/es ထည့်ရသည်။"},
        {wrong:"She doesn't likes tea.",right:"She doesn't like tea.",why:"doesn't က s ကို တာဝန်ယူထားပြီးဖြစ်သောကြောင့် Verb ကို V1 သုံးရသည်။"}
      ],
      practice:{question:"She ___ English every day.",options:["study","studies","studying"],answer:1,explanation:"She ဖြစ်သောကြောင့် study ကို studies ပြောင်းရသည်။ consonant + y ဖြစ်လျှင် y ကို ies ပြောင်းသည်။"}
    },

    {
      id:"beg-g-04",level:"Beginner",subject:"Grammar",title:"Articles — a / an / the",
      description:"နာမ်ရှေ့တွင် a, an, the သုံးပုံကို လေ့လာမည်။",
      objective:["a နှင့် an ကွာခြားချက်ကို သိရန်","the ကို ဘယ်အချိန်သုံးရမည်ကို သိရန်"],
      explanation:"a/an သည် တစ်ခုသော၊ မသတ်မှတ်ရသေးသော တစ်ခုကို ဖော်ပြသည်။ အသံထွက်တွင် consonant sound ဖြင့်စလျှင် a၊ vowel sound ဖြင့်စလျှင် an သုံးသည်။ the သည် ပြောသူနှင့် နားထောင်သူ သိပြီးသား သို့မဟုတ် သတ်မှတ်ထားသောအရာကို ဖော်ပြသည်။",
      formula:"a + consonant sound | an + vowel sound | the + specific noun",
      steps:[
        "နာမ်သည် ရေတွက်နိုင်သော တစ်ခုကိန်းလား စစ်ပါ။",
        "အသံထွက်အစသည် consonant sound ဆို a သုံးပါ။",
        "အသံထွက်အစသည် vowel sound ဆို an သုံးပါ။",
        "သတ်မှတ်ထားသောအရာကို ပြောလျှင် the သုံးပါ။"
      ],
      forms:[
        {name:"a",pattern:"a book",my:"စာအုပ်တစ်အုပ်"},
        {name:"an",pattern:"an apple",my:"ပန်းသီးတစ်လုံး"},
        {name:"the",pattern:"the sun",my:"နေ"}
      ],
      examples:[
        {en:"I have a car.",my:"ကျွန်တော့်မှာ ကားတစ်စီးရှိတယ်။",note:"ကားတစ်စီးကို အထွေထွေပြောထားသည်။"},
        {en:"She eats an orange.",my:"သူမ လိမ္မော်သီးတစ်လုံး စားတယ်။",note:"Orange ၏ အသံအစသည် vowel sound ဖြစ်သည်။"},
        {en:"The book is on the table.",my:"စာအုပ်က စားပွဲပေါ်မှာ ရှိတယ်။",note:"သတ်မှတ်ထားသော စာအုပ်နှင့် စားပွဲကို ပြောထားသည်။"}
      ],
      mistakes:[
        {wrong:"an university",right:"a university",why:"University သည် /yu/ အသံဖြင့်စသောကြောင့် a သုံးသည်။"},
        {wrong:"a apple",right:"an apple",why:"Apple သည် vowel sound ဖြင့်စသောကြောင့် an သုံးသည်။"}
      ],
      practice:{question:"I ate ___ egg.",options:["a","an","the"],answer:1,explanation:"Egg သည် vowel sound ဖြင့်စသောကြောင့် an egg ဖြစ်သည်။"}
    },

    {
      id:"beg-g-05",level:"Beginner",subject:"Grammar",title:"Pronouns — နာမ်စားများ",
      description:"I, you, he, she, it, we, they နှင့် object pronouns များကို သုံးတတ်ရန်။",
      objective:["Subject pronouns နှင့် object pronouns ခွဲခြားရန်","နာမ်ကို ထပ်ခါထပ်ခါမသုံးဘဲ ဝါကျရေးရန်"],
      explanation:"Pronoun သည် လူ၊ တိရစ္ဆာန် သို့မဟုတ် အရာဝတ္ထု၏ နာမည်ကို ထပ်ခါထပ်ခါ မသုံးရအောင် အစားထိုးပေးသော စကားလုံးဖြစ်သည်။ Subject နေရာနှင့် Object နေရာတွင် သုံးသောပုံစံ မတူနိုင်ပါ။",
      formula:"Subject: I, You, He, She, It, We, They | Object: me, you, him, her, it, us, them",
      steps:[
        "ဝါကျတွင် လုပ်ဆောင်သူကို ရှာပါ။",
        "လုပ်ဆောင်သူနေရာတွင် Subject pronoun သုံးပါ။",
        "Verb ၏ သက်ရောက်ခံရသူနေရာတွင် Object pronoun သုံးပါ။",
        "လူတစ်ဦးတည်းကို ပြန်ညွှန်းလျှင် he/she စသည်ဖြင့် ရွေးပါ။"
      ],
      forms:[
        {name:"Subject",pattern:"She likes him.",my:"သူမက သူ့ကို ကြိုက်တယ်။"},
        {name:"Object",pattern:"I know her.",my:"ကျွန်တော် သူမကို သိတယ်။"}
      ],
      examples:[
        {en:"John is my friend. He is kind.",my:"John က ကျွန်တော့်သူငယ်ချင်းပါ။ သူက သဘောကောင်းတယ်။",note:"John ကို He ဖြင့် ပြန်ညွှန်းထားသည်။"},
        {en:"Mary helps me.",my:"Mary က ကျွန်တော့်ကို ကူညီတယ်။",note:"Me သည် Object နေရာတွင် သုံးထားသည်။"},
        {en:"We love our parents.",my:"ကျွန်တော်တို့ မိဘတွေကို ချစ်တယ်။",note:"We သည် Subject ဖြစ်သည်။"}
      ],
      mistakes:[
        {wrong:"Me am happy.",right:"I am happy.",why:"Subject နေရာတွင် I သုံးရသည်။"},
        {wrong:"She likes I.",right:"She likes me.",why:"likes ၏ Object နေရာတွင် me သုံးရသည်။"}
      ],
      practice:{question:"Tom is my brother. ___ is tall.",options:["He","Him","His"],answer:0,explanation:"Tom ကို Subject နေရာတွင် ပြန်ညွှန်းသောကြောင့် He သုံးသည်။"}
    },

    {
      id:"beg-v-01",level:"Beginner",subject:"Vocabulary",title:"Greetings & Introductions",
      description:"နှုတ်ဆက်ခြင်းနှင့် မိမိကိုယ်ကို မိတ်ဆက်ခြင်း။",
      objective:["နေ့စဉ်နှုတ်ဆက်စကားများ သုံးရန်","မိမိအကြောင်း အခြေခံမိတ်ဆက်ရန်"],
      explanation:"လူတစ်ဦးနှင့် ပထမဆုံးတွေ့သောအခါ သို့မဟုတ် နေ့စဉ်တွေ့သောအခါ နှုတ်ဆက်စကားများကို အသုံးပြုသည်။ Formal အခြေအနေနှင့် Informal အခြေအနေကို ခွဲခြားသိထားပါ။",
      formula:"Greeting + Name + Introduction + Friendly question",
      steps:[
        "Hello သို့မဟုတ် Good morning ဖြင့် စတင်နှုတ်ဆက်ပါ။",
        "My name is ... ဖြင့် မိမိနာမည်ပြောပါ။",
        "I am from ... ဖြင့် မိမိလာရာနေရာကို ပြောနိုင်သည်။",
        "Nice to meet you ဖြင့် မိတ်ဆက်မှုကို ယဉ်ကျေးစွာ အဆုံးသတ်ပါ။"
      ],
      forms:[
        {name:"နှုတ်ဆက်",pattern:"Hello! / Good morning!",my:"မင်္ဂလာပါ။ / မင်္ဂလာနံနက်ခင်းပါ။"},
        {name:"နာမည်မိတ်ဆက်",pattern:"My name is Alex.",my:"ကျွန်တော့်နာမည် Alex ပါ။"},
        {name:"ပြန်မိတ်ဆက်",pattern:"Nice to meet you.",my:"တွေ့ရတာ ဝမ်းသာပါတယ်။"}
      ],
      examples:[
        {en:"Hello, how are you?",my:"မင်္ဂလာပါ။ နေကောင်းလား။",note:"နေ့စဉ်အသုံးများသော နှုတ်ဆက်စကား။"},
        {en:"My name is Anna.",my:"ကျွန်မနာမည် Anna ပါ။",note:"My name is နောက်တွင် နာမည်ထည့်ပါ။"},
        {en:"I am from Myanmar.",my:"ကျွန်တော် မြန်မာနိုင်ငံကပါ။",note:"from နောက်တွင် နေရာအမည်ထည့်ပါ။"}
      ],
      mistakes:[
        {wrong:"My name Anna.",right:"My name is Anna.",why:"My name နှင့် နာမည်ကြားတွင် is လိုအပ်သည်။"}
      ],
      practice:{question:"Choose the correct introduction.",options:["My name are John.","My name is John.","I name John."],answer:1,explanation:"My name is + Name သည် မိမိနာမည်ကို မိတ်ဆက်သည့် မှန်ကန်သောပုံစံဖြစ်သည်။"}
    },    {
      id:"beg-v-02",level:"Beginner",subject:"Vocabulary",title:"Numbers, Dates & Time",
      description:"ကိန်းဂဏန်း၊ ရက်စွဲနှင့် အချိန်ကို အင်္ဂလိပ်လို ပြောဆိုရန်။",
      objective:["1 မှ 100 အထိ ကိန်းဂဏန်းများ သိရန်","နေ့ရက်၊ လနှင့် အချိန်ကို ပြောတတ်ရန်"],
      explanation:"Numbers ကို ပစ္စည်းအရေအတွက်၊ အသက်နှင့် ဈေးနှုန်းများတွင် သုံးသည်။ Ordinal numbers ကို ရက်စွဲနှင့် အစီအစဉ်များတွင် သုံးသည်။ အချိန်ပြောရာတွင် o'clock, half past, quarter past စသည်တို့ကို အသုံးပြုနိုင်သည်။",
      formula:"Number: one, two, three... | Ordinal: first, second, third... | Time: It's + time.",
      steps:[
        "အရေအတွက်ကို ပြောလျှင် cardinal number သုံးပါ။",
        "အစီအစဉ်ကို ပြောလျှင် ordinal number သုံးပါ။",
        "ရက်စွဲပြောရာတွင် ordinal number ကို အသုံးပြုပါ။",
        "အချိန်ပြောရာတွင် It's နောက်တွင် အချိန်ထည့်ပါ။"
      ],
      forms:[
        {name:"အရေအတွက်",pattern:"I have five books.",my:"ကျွန်တော့်မှာ စာအုပ်ငါးအုပ်ရှိတယ်။"},
        {name:"ရက်စွဲ",pattern:"Today is the first of May.",my:"ဒီနေ့ မေလ ၁ ရက်နေ့ ဖြစ်တယ်။"},
        {name:"အချိန်",pattern:"It's seven o'clock.",my:"ခုနစ်နာရီတိတိ ဖြစ်တယ်။"}
      ],
      examples:[
        {en:"I am twenty years old.",my:"ကျွန်တော် အသက်နှစ်ဆယ်ရှိပြီ။",note:"အသက်ကို number + years old ဖြင့် ပြောသည်။"},
        {en:"My birthday is on June fifth.",my:"ကျွန်တော့်မွေးနေ့က ဇွန်လ ၅ ရက်နေ့ပါ။",note:"ရက်စွဲကို fifth ဖြင့် ဖော်ပြသည်။"},
        {en:"It's half past eight.",my:"ရှစ်နာရီခွဲပါ။",note:"Half past eight = 8:30."}
      ],
      mistakes:[
        {wrong:"I am twenty year old.",right:"I am twenty years old.",why:"Twenty ကဲ့သို့ အများကိန်းအရေအတွက်နောက်တွင် years သုံးသည်။"}
      ],
      practice:{question:"What time is 9:30?",options:["Half past nine","Quarter past nine","Nine o'clock"],answer:0,explanation:"9:30 ကို half past nine ဟု ပြောသည်။"}
    },

    {
      id:"beg-v-03",level:"Beginner",subject:"Vocabulary",title:"Family & People",
      description:"မိသားစုဝင်များနှင့် လူများအကြောင်း ပြောဆိုရန်။",
      objective:["မိသားစုဝင်အမည်များ သိရန်","မိသားစုအကြောင်း ဝါကျဖွဲ့ရန်"],
      explanation:"Family vocabulary သည် မိသားစုဝင်များကို ရည်ညွှန်းသော စကားလုံးများဖြစ်သည်။ မိသားစုအကြောင်း ပြောရာတွင် possessive adjectives ဖြစ်သော my, your, his, her စသည်တို့ကို သုံးနိုင်သည်။",
      formula:"This is my + family member. | He/She is my + relationship.",
      steps:[
        "မိသားစုဝင်၏ အင်္ဂလိပ်အမည်ကို ရွေးပါ။",
        "This is my ... ဖြင့် မိတ်ဆက်ပါ။",
        "He is / She is ဖြင့် အကြောင်းအရာ ထပ်ဖြည့်ပါ။",
        "အသက်၊ အလုပ်နှင့် စရိုက်လက္ခဏာများကို ရိုးရှင်းစွာ ထည့်ပြောပါ။"
      ],
      forms:[
        {name:"မိတ်ဆက်",pattern:"This is my mother.",my:"ဒါ ကျွန်တော့်အမေပါ။"},
        {name:"အကြောင်းဖော်ပြ",pattern:"She is a teacher.",my:"သူမက ဆရာမတစ်ယောက်ပါ။"}
      ],
      examples:[
        {en:"I have two brothers.",my:"ကျွန်တော့်မှာ အစ်ကို/ညီ နှစ်ယောက်ရှိတယ်။",note:"Brothers သည် အများကိန်းဖြစ်သည်။"},
        {en:"My father works in a bank.",my:"ကျွန်တော့်အဖေ ဘဏ်မှာ အလုပ်လုပ်တယ်။",note:"My father သည် Subject ဖြစ်သည်။"},
        {en:"Her sister is kind.",my:"သူမရဲ့အစ်မ/ညီမက သဘောကောင်းတယ်။",note:"Her သည် ပိုင်ဆိုင်မှုကို ဖော်ပြသည်။"}
      ],
      mistakes:[
        {wrong:"She is my father.",right:"He is my father.",why:"Father သည် အမျိုးသားကို ရည်ညွှန်းသောကြောင့် He သုံးသည်။"}
      ],
      practice:{question:"My mother's son is my ___.",options:["brother","uncle","grandfather"],answer:0,explanation:"မိခင်၏သားသည် မိမိ၏ brother ဖြစ်နိုင်သည်။"}
    },

    {
      id:"beg-v-04",level:"Beginner",subject:"Vocabulary",title:"Food & Drinks",
      description:"အစားအသောက်၊ အဖျော်ယမကာနှင့် စားသောက်ဆိုင်သုံး စကားလုံးများ။",
      objective:["အစားအသောက်အမည်များ သိရန်","စားချင်သောက်ချင်ကြောင်း ပြောတတ်ရန်"],
      explanation:"Food vocabulary ကို အစားအသောက်ဝယ်ယူခြင်း၊ စားသောက်ဆိုင်တွင် မှာယူခြင်းနှင့် မိမိကြိုက်နှစ်သက်မှုကို ပြောဆိုခြင်းတို့တွင် အသုံးပြုသည်။ countable နှင့် uncountable nouns ကိုလည်း သတိထားရမည်။",
      formula:"I like + food. | I would like + food/drink. | Can I have + item?",
      steps:[
        "စားချင်သည့် အစားအစာအမည်ကို ရွေးပါ။",
        "ကြိုက်နှစ်သက်မှုကို ပြောလျှင် I like သုံးပါ။",
        "ယဉ်ကျေးစွာ မှာယူလိုလျှင် I would like သုံးပါ။",
        "တောင်းဆိုလိုလျှင် Can I have ...? သုံးပါ။"
      ],
      forms:[
        {name:"ကြိုက်နှစ်သက်မှု",pattern:"I like rice.",my:"ကျွန်တော် ထမင်းကြိုက်တယ်။"},
        {name:"မှာယူခြင်း",pattern:"I would like some water.",my:"ရေတစ်ခွက်လောက် လိုချင်ပါတယ်။"},
        {name:"တောင်းဆိုခြင်း",pattern:"Can I have a menu?",my:"Menu တစ်စောင် ရနိုင်မလား။"}
      ],
      examples:[
        {en:"My favorite food is noodles.",my:"ကျွန်တော် အကြိုက်ဆုံးအစားအစာက ခေါက်ဆွဲပါ။",note:"Favorite food သည် အကြိုက်ဆုံးအစားအစာကို ဆိုလိုသည်။"},
        {en:"I don't drink coffee.",my:"ကျွန်တော် ကော်ဖီမသောက်ဘူး။",note:"don't ဖြင့် အငြင်းပြုလုပ်ထားသည်။"},
        {en:"Can I have some tea, please?",my:"လက်ဖက်ရည်တစ်ခွက်လောက် ရနိုင်မလား။",note:"ယဉ်ကျေးသော တောင်းဆိုမှုပုံစံ။"}
      ],
      mistakes:[
        {wrong:"I would like a water.",right:"I would like some water.",why:"Water ကို အများအားဖြင့် uncountable noun အဖြစ်သုံးသည်။"}
      ],
      practice:{question:"Which sentence is a polite food order?",options:["Give me rice!","I would like some rice, please.","Rice I want."],answer:1,explanation:"I would like ... please သည် ယဉ်ကျေးစွာ မှာယူသော ပုံစံဖြစ်သည်။"}
    },

    {
      id:"beg-v-05",level:"Beginner",subject:"Vocabulary",title:"Daily Activities & Places",
      description:"နေ့စဉ်လုပ်ဆောင်ချက်များနှင့် သွားလာလေ့ရှိသော နေရာများ။",
      objective:["နေ့စဉ်လုပ်ဆောင်ချက်များကို ပြောတတ်ရန်","နေရာနှင့် လုပ်ဆောင်ချက်ကို တွဲဖက်ပြောတတ်ရန်"],
      explanation:"Daily activities သည် နေ့စဉ်လုပ်ရိုးလုပ်စဉ်များဖြစ်ပြီး places သည် သွားရောက်သည့် နေရာများဖြစ်သည်။ Present Simple ကို အသုံးပြုပြီး နေ့စဉ်လုပ်ဆောင်မှုများကို ပြောနိုင်သည်။",
      formula:"Subject + V1/V-s + place/time.",
      steps:[
        "လုပ်ဆောင်ချက် Verb ကို ရွေးပါ။",
        "လုပ်ဆောင်သူ Subject ကို ထည့်ပါ။",
        "သွားသည့်နေရာကို to သို့မဟုတ် at ဖြင့် ဖော်ပြပါ။",
        "အချိန်ကို ဝါကျအဆုံးတွင် ထည့်နိုင်သည်။"
      ],
      forms:[
        {name:"နေ့စဉ်လုပ်ရပ်",pattern:"I go to school every day.",my:"ကျွန်တော် နေ့တိုင်း ကျောင်းသွားတယ်။"},
        {name:"နေရာဖော်ပြ",pattern:"She works at a hospital.",my:"သူမ ဆေးရုံမှာ အလုပ်လုပ်တယ်။"}
      ],
      examples:[
        {en:"I brush my teeth every morning.",my:"ကျွန်တော် မနက်တိုင်း သွားတိုက်တယ်။",note:"Every morning သည် အချိန်ကို ဖော်ပြသည်။"},
        {en:"We go to the market on Sundays.",my:"ကျွန်တော်တို့ တနင်္ဂနွေနေ့တိုင်း ဈေးသွားတယ်။",note:"Go to the market = ဈေးသွားသည်။"},
        {en:"He studies at home.",my:"သူ အိမ်မှာ စာလေ့လာတယ်။",note:"At home သည် နေရာကို ဖော်ပြသည်။"}
      ],
      mistakes:[
        {wrong:"I go school.",right:"I go to school.",why:"School ကို ဦးတည်သွားကြောင်း ပြောရာတွင် go to school သုံးသည်။"}
      ],
      practice:{question:"She ___ to work every morning.",options:["go","goes","going"],answer:1,explanation:"She ဖြစ်သောကြောင့် Present Simple အပြုဝါကျတွင် goes သုံးရသည်။"}
    },

    {
      id:"beg-s-01",level:"Beginner",subject:"Sentence Building",title:"Basic Sentence Patterns",
      description:"ရိုးရှင်းသော ဝါကျပုံစံများကို တည်ဆောက်ခြင်း။",
      objective:["အခြေခံဝါကျပုံစံများ သိရန်","မိမိကိုယ်တိုင် ဝါကျအသစ်များ ရေးနိုင်ရန်"],
      explanation:"English ဝါကျများကို ပုံစံအလိုက် လေ့လာခြင်းသည် ဝါကျတည်ဆောက်ရန် အလွယ်ကူဆုံးနည်းလမ်းဖြစ်သည်။ Subject, Verb, Object, Complement တို့၏ နေရာကို နားလည်ပါ။",
      formula:"S + V | S + V + O | S + be + Complement",
      steps:[
        "Subject ကို အရင်ရွေးပါ။",
        "Subject နှင့် ကိုက်ညီသော Verb ကို ရွေးပါ။",
        "လိုအပ်လျှင် Object သို့မဟုတ် Complement ထည့်ပါ။",
        "အဓိပ္ပာယ်ပြည့်စုံမှုနှင့် စကားလုံးအစီအစဉ်ကို စစ်ဆေးပါ။"
      ],
      forms:[
        {name:"S + V",pattern:"Birds fly.",my:"ငှက်တွေ ပျံတယ်။"},
        {name:"S + V + O",pattern:"I read books.",my:"ကျွန်တော် စာအုပ်ဖတ်တယ်။"},
        {name:"S + be + C",pattern:"She is beautiful.",my:"သူမ လှတယ်။"}
      ],
      examples:[
        {en:"The baby sleeps.",my:"ကလေးလေး အိပ်နေတယ်။",note:"Subject + Verb ပုံစံ။"},
        {en:"My mother cooks dinner.",my:"အမေ ညစာချက်တယ်။",note:"Subject + Verb + Object ပုံစံ။"},
        {en:"They are happy.",my:"သူတို့ ပျော်နေကြတယ်။",note:"Subject + be + Complement ပုံစံ။"}
      ],
      mistakes:[
        {wrong:"Beautiful she is.",right:"She is beautiful.",why:"ပုံမှန်ဝါကျတွင် Subject ကို အရင်ထားသည်။"}
      ],
      practice:{question:"Choose the S + V + O sentence.",options:["The dog sleeps.","I love English.","She is happy."],answer:1,explanation:"I = Subject, love = Verb, English = Object ဖြစ်သည်။"}
    },    {
      id:"beg-s-02",level:"Beginner",subject:"Sentence Building",title:"Negative Sentences",
      description:"အငြင်းဝါကျများ တည်ဆောက်ခြင်း။",
      objective:["not ကို မှန်ကန်စွာ သုံးရန်","don't နှင့် doesn't ကွာခြားချက် သိရန်"],
      explanation:"မလုပ်ဘူး၊ မဟုတ်ဘူး၊ မရှိဘူး စသည်ဖြင့် အငြင်းသဘောကို ဖော်ပြရာတွင် not ကို အသုံးပြုသည်။ Be verb ပါလျှင် be verb နောက်တွင် not ထည့်ပါ။ ပုံမှန် Verb များတွင် don't သို့မဟုတ် doesn't ကို သုံးပါ။",
      formula:"Be: S + am/is/are + not + C | Action: S + don't/doesn't + V1",
      steps:[
        "ဝါကျတွင် be verb ပါ/မပါ စစ်ပါ။",
        "Be verb ပါလျှင် နောက်တွင် not ထည့်ပါ။",
        "ပုံမှန် Verb ဖြစ်လျှင် don't သို့မဟုတ် doesn't ရွေးပါ။",
        "Doesn't နောက်တွင် Verb ကို မူရင်းပုံစံ V1 ထားပါ။"
      ],
      forms:[
        {name:"Be အငြင်း",pattern:"He is not tired.",my:"သူ မပင်ပန်းဘူး။"},
        {name:"Do အငြင်း",pattern:"I do not smoke.",my:"ကျွန်တော် ဆေးလိပ်မသောက်ဘူး။"},
        {name:"Does အငြင်း",pattern:"She does not cook.",my:"သူမ ဟင်းမချက်ဘူး။"}
      ],
      examples:[
        {en:"We are not busy.",my:"ကျွန်တော်တို့ အလုပ်မရှုပ်ဘူး။",note:"Are နောက်တွင် not ထည့်သည်။"},
        {en:"I don't understand.",my:"ကျွန်တော် နားမလည်ဘူး။",note:"I နှင့် don't သုံးသည်။"},
        {en:"My brother doesn't drive.",my:"ကျွန်တော့်အစ်ကို ကားမမောင်းဘူး။",note:"My brother နှင့် doesn't သုံးသည်။"}
      ],
      mistakes:[
        {wrong:"She don't like milk.",right:"She doesn't like milk.",why:"She နှင့် doesn't သုံးရသည်။"},
        {wrong:"He doesn't works.",right:"He doesn't work.",why:"Doesn't နောက်တွင် V1 သုံးရသည်။"}
      ],
      practice:{question:"Choose the correct negative sentence.",options:["He don't play.","He doesn't play.","He doesn't plays."],answer:1,explanation:"He နှင့် doesn't သုံးပြီး Verb ကို play အတိုင်းထားရသည်။"}
    },

    {
      id:"beg-s-03",level:"Beginner",subject:"Sentence Building",title:"Questions & Short Answers",
      description:"Yes/No questions နှင့် အတိုချုံးအဖြေများ။",
      objective:["Do/Does/Is/Are ဖြင့် မေးခွန်းမေးရန်","Yes/No short answers ဖြေတတ်ရန်"],
      explanation:"အင်္ဂလိပ်ဘာသာတွင် Yes/No ဖြင့် ဖြေနိုင်သော မေးခွန်းများအတွက် Helping verb ကို ဝါကျရှေ့သို့ ရွှေ့ရသည်။ အဖြေတိုတွင် မေးခွန်းထဲရှိ Helping verb ကို ပြန်သုံးပါ။",
      formula:"Do/Does + S + V1? | Am/Is/Are + S + C? | Yes, S + auxiliary. / No, S + auxiliary + not.",
      steps:[
        "မေးခွန်းတွင် be verb လား၊ action verb လား ခွဲပါ။",
        "Action verb ဖြစ်လျှင် Do/Does ကို ရှေ့တင်ပါ။",
        "Be verb ဖြစ်လျှင် Am/Is/Are ကို ရှေ့တင်ပါ။",
        "အဖြေတိုတွင် Subject နှင့် Helping verb ကို တွဲသုံးပါ။"
      ],
      forms:[
        {name:"Do မေးခွန်း",pattern:"Do you speak English?",my:"မင်း အင်္ဂလိပ်စကား ပြောတတ်လား။"},
        {name:"အဖြေဟုတ်",pattern:"Yes, I do.",my:"ဟုတ်ကဲ့၊ ပြောတတ်ပါတယ်။"},
        {name:"အဖြေမဟုတ်",pattern:"No, I don't.",my:"မဟုတ်ပါဘူး၊ မပြောတတ်ပါဘူး။"}
      ],
      examples:[
        {en:"Does she work here?",my:"သူမ ဒီမှာ အလုပ်လုပ်သလား။",note:"She ဖြစ်သောကြောင့် Does သုံးသည်။"},
        {en:"Are they students?",my:"သူတို့ ကျောင်းသားတွေလား။",note:"They နှင့် Are သုံးသည်။"},
        {en:"Is he your friend?",my:"သူက မင်းသူငယ်ချင်းလား။",note:"He နှင့် Is သုံးသည်။"}
      ],
      mistakes:[
        {wrong:"Does she likes tea?",right:"Does she like tea?",why:"Does နောက်တွင် V1 သုံးရသည်။"},
        {wrong:"Yes, I am. (Do you work?)",right:"Yes, I do.",why:"မေးခွန်းတွင် Do ပါလျှင် အဖြေတွင်လည်း do ပြန်သုံးရသည်။"}
      ],
      practice:{question:"___ your parents live here?",options:["Does","Do","Are"],answer:1,explanation:"Your parents သည် အများကိန်း Subject ဖြစ်ပြီး live သည် action verb ဖြစ်သောကြောင့် Do သုံးသည်။"}
    },

    {
      id:"beg-s-04",level:"Beginner",subject:"Sentence Building",title:"Adjectives & Descriptions",
      description:"လူနှင့် အရာဝတ္ထုများကို နာမဝိသေသနဖြင့် ဖော်ပြခြင်း။",
      objective:["Adjective များကို ခွဲခြားရန်","လူ၊ ပစ္စည်းနှင့် နေရာကို ဖော်ပြရန်"],
      explanation:"Adjective သည် နာမ်၏ အရည်အသွေး၊ အရွယ်အစား၊ အရောင်၊ ခံစားချက် စသည်တို့ကို ဖော်ပြသော စကားလုံးဖြစ်သည်။ Be verb နောက်တွင်လည်း အသုံးပြုနိုင်ပြီး Noun ရှေ့တွင်လည်း သုံးနိုင်သည်။",
      formula:"S + be + adjective | adjective + noun",
      steps:[
        "ဖော်ပြလိုသော လူ သို့မဟုတ် အရာကို ရွေးပါ။",
        "အရည်အသွေးဖော်ပြသော Adjective ကို ရွေးပါ။",
        "Noun ရှေ့တွင် သို့မဟုတ် be verb နောက်တွင် ထားပါ။",
        "Adjective ကို အများကိန်းဖြစ်အောင် s မထည့်ရပါ။"
      ],
      forms:[
        {name:"Be နောက်တွင်",pattern:"The room is clean.",my:"အခန်းက သန့်ရှင်းတယ်။"},
        {name:"Noun ရှေ့တွင်",pattern:"She has a beautiful dress.",my:"သူမမှာ လှပတဲ့ ဝတ်စုံတစ်စုံရှိတယ်။"}
      ],
      examples:[
        {en:"My father is strong.",my:"ကျွန်တော့်အဖေ သန်မာတယ်။",note:"Strong သည် father ကို ဖော်ပြသည်။"},
        {en:"It is a small house.",my:"ဒါ အိမ်သေးသေးလေးတစ်လုံးပါ။",note:"Small သည် house ရှေ့တွင် ရှိသည်။"},
        {en:"The flowers are beautiful.",my:"ပန်းတွေ လှတယ်။",note:"Beautiful ကို အများကိန်းဖြစ်အောင် ပြောင်းရန် မလိုပါ။"}
      ],
      mistakes:[
        {wrong:"She is beauty.",right:"She is beautiful.",why:"လူ၏ အရည်အသွေးကို ဖော်ပြရာတွင် adjective ဖြစ်သော beautiful သုံးရသည်။"},
        {wrong:"They are beautifuls.",right:"They are beautiful.",why:"Adjective များကို ပုံမှန်အားဖြင့် အများကိန်းမပြောင်းရပါ။"}
      ],
      practice:{question:"Choose the correct sentence.",options:["The car is fast.","The car is fastly.","The car fast."],answer:0,explanation:"Fast သည် adjective ဖြစ်ပြီး be verb နောက်တွင် သုံးနိုင်သည်။"}
    },

    {
      id:"beg-s-05",level:"Beginner",subject:"Sentence Building",title:"Prepositions of Place",
      description:"in, on, under, behind, next to စသည့် နေရာပြစကားလုံးများ။",
      objective:["နေရာပြ Preposition များ သိရန်","အရာဝတ္ထုတည်နေရာကို ဝါကျဖြင့် ပြောရန်"],
      explanation:"Preposition of place သည် လူ သို့မဟုတ် အရာဝတ္ထုတစ်ခု ဘယ်နေရာတွင် ရှိသည်ကို ဖော်ပြသည်။ In ကို အတွင်း၊ on ကို မျက်နှာပြင်ပေါ်၊ under ကို အောက်တွင် စသည်ဖြင့် အသုံးပြုသည်။",
      formula:"Subject + be + preposition + place/object.",
      steps:[
        "တည်နေရာဖော်ပြလိုသော အရာကို Subject အဖြစ်ထားပါ။",
        "am/is/are ကို Subject နှင့် ကိုက်ညီစွာ ရွေးပါ။",
        "နေရာပြစကားလုံးကို ရွေးပါ။",
        "နေရာအမည် သို့မဟုတ် အရာဝတ္ထုကို နောက်တွင်ထည့်ပါ။"
      ],
      forms:[
        {name:"In",pattern:"The keys are in the bag.",my:"သော့တွေ အိတ်ထဲမှာ ရှိတယ်။"},
        {name:"On",pattern:"The phone is on the table.",my:"ဖုန်းက စားပွဲပေါ်မှာ ရှိတယ်။"},
        {name:"Under",pattern:"The cat is under the chair.",my:"ကြောင်က ကုလားထိုင်အောက်မှာ ရှိတယ်။"},
        {name:"Next to",pattern:"The bank is next to the shop.",my:"ဘဏ်က ဆိုင်ဘေးမှာ ရှိတယ်။"}
      ],
      examples:[
        {en:"My shoes are under the bed.",my:"ကျွန်တော့်ဖိနပ်တွေ ကုတင်အောက်မှာ ရှိတယ်။",note:"Under = အောက်တွင်။"},
        {en:"The picture is on the wall.",my:"ပုံက နံရံပေါ်မှာ ရှိတယ်။",note:"On = မျက်နှာပြင်ပေါ်တွင်။"},
        {en:"She is in the kitchen.",my:"သူမ မီးဖိုချောင်ထဲမှာ ရှိတယ်။",note:"In = အတွင်းတွင်။"}
      ],
      mistakes:[
        {wrong:"The book is in the table.",right:"The book is on the table.",why:"စားပွဲမျက်နှာပြင်ပေါ်တွင် ရှိလျှင် on သုံးသည်။"}
      ],
      practice:{question:"The cat is ___ the box. (အထဲမှာ)",options:["on","in","under"],answer:1,explanation:"အရာဝတ္ထုတစ်ခု၏ အတွင်းတွင်ရှိကြောင်း ဖော်ပြရန် in သုံးသည်။"}
    },

    {
      id:"beg-r-01",level:"Beginner",subject:"Reading & Writing",title:"Reading Simple Sentences",
      description:"ရိုးရှင်းသော အင်္ဂလိပ်ဝါကျများကို ဖတ်ပြီး အဓိပ္ပာယ်နားလည်ရန်။",
      objective:["အခြေခံဝါကျများ ဖတ်နားလည်ရန်","အဓိကအချက်ကို ရှာဖွေရန်"],
      explanation:"Reading လေ့ကျင့်ရာတွင် စကားလုံးတိုင်းကို ဘာသာပြန်ရန် မလိုအပ်ပါ။ ပထမဆုံး ဝါကျတစ်ခုလုံး၏ အဓိပ္ပာယ်ကို ခန့်မှန်းပါ။ ထို့နောက် Subject, Verb နှင့် အဓိကစကားလုံးများကို ရှာဖွေပါ။",
      formula:"Read → Identify keywords → Understand meaning → Answer",
      steps:[
        "စာကြောင်းကို ဖြည်းဖြည်းဖတ်ပါ။",
        "မသိသော စကားလုံးများကို မှတ်သားပါ။",
        "ဘယ်သူ၊ ဘာလုပ်သည်၊ ဘယ်နေရာ စသည်ကို ရှာပါ။",
        "ဖတ်ထားသည့်အကြောင်းအရာကို ကိုယ့်စကားဖြင့် ပြန်ပြောပါ။"
      ],
      forms:[
        {name:"Reading Text",pattern:"Anna is a student. She lives in Yangon. She likes reading books.",my:"Anna သည် ကျောင်းသူတစ်ဦးဖြစ်သည်။ သူမ ရန်ကုန်တွင် နေထိုင်သည်။ သူမ စာအုပ်ဖတ်ရတာ ကြိုက်သည်။"}
      ],
      examples:[
        {en:"Tom has a dog. The dog is brown.",my:"Tom မှာ ခွေးတစ်ကောင်ရှိတယ်။ ခွေးက အညိုရောင်ဖြစ်တယ်။",note:"The dog သည် ပထမဝါကျရှိ a dog ကို ပြန်ညွှန်းသည်။"},
        {en:"Mary goes to school by bus.",my:"Mary ကျောင်းကို ဘတ်စ်ကားဖြင့် သွားတယ်။",note:"By bus သည် သွားလာသည့် ယာဉ်ကို ဖော်ပြသည်။"}
      ],
      mistakes:[
        {wrong:"စာလုံးတစ်လုံးချင်းသာ ဖတ်ခြင်း",right:"ဝါကျတစ်ခုလုံး၏ အဓိပ္ပာယ်ကို ဖတ်ခြင်း",why:"Context ကို နားလည်ခြင်းက Reading အတွက် အရေးကြီးသည်။"}
      ],
      practice:{question:"Read: 'Tom has a dog. It is brown.' What color is the dog?",options:["Black","Brown","White"],answer:1,explanation:"စာပိုဒ်တွင် The dog is brown ဟု ဖော်ပြထားသည်။"}
    },    {
      id:"beg-r-02",level:"Beginner",subject:"Reading & Writing",title:"Writing About Yourself",
      description:"မိမိအကြောင်း အင်္ဂလိပ်လို စာပိုဒ်တိုရေးသားခြင်း။",
      objective:["မိမိအကြောင်း ဝါကျ ၅ ကြောင်းရေးရန်","အခြေခံစာပိုဒ်တစ်ပိုဒ် ဖွဲ့စည်းရန်"],
      explanation:"မိမိအကြောင်းရေးသားရာတွင် နာမည်၊ အသက်၊ နေထိုင်ရာ၊ အလုပ်အကိုင်၊ ဝါသနာတို့ကို အစီအစဉ်တကျ ဖော်ပြနိုင်သည်။ ဝါကျများကို ဆက်စပ်စေရန် and, but စသည်တို့ကို အသုံးပြုနိုင်သည်။",
      formula:"My name is... + I am... + I live in... + I like... + My hobby is...",
      steps:[
        "ပထမဝါကျတွင် မိမိနာမည်ကို မိတ်ဆက်ပါ။",
        "ဒုတိယဝါကျတွင် နေထိုင်ရာ သို့မဟုတ် အသက်ကို ရေးပါ။",
        "တတိယဝါကျတွင် အလုပ်အကိုင် သို့မဟုတ် ပညာရေးကို ရေးပါ။",
        "နောက်ဆုံးတွင် ဝါသနာနှင့် စိတ်ဝင်စားမှုကို ရေးပါ။"
      ],
      forms:[
        {name:"နာမည်",pattern:"My name is Alex.",my:"ကျွန်တော့်နာမည် Alex ပါ။"},
        {name:"နေထိုင်ရာ",pattern:"I live in Bangkok.",my:"ကျွန်တော် ဘန်ကောက်မှာ နေတယ်။"},
        {name:"ဝါသနာ",pattern:"I enjoy reading.",my:"ကျွန်တော် စာဖတ်ရတာ နှစ်သက်တယ်။"}
      ],
      examples:[
        {en:"My name is John. I am twenty years old.",my:"ကျွန်တော့်နာမည် John ပါ။ အသက်နှစ်ဆယ်ရှိပါပြီ။",note:"နာမည်နှင့် အသက်ကို မိတ်ဆက်ထားသည်။"},
        {en:"I live with my family.",my:"ကျွန်တော် မိသားစုနဲ့အတူ နေတယ်။",note:"Live with = နှင့်အတူနေသည်။"},
        {en:"I like learning English because it is useful.",my:"အင်္ဂလိပ်စာက အသုံးဝင်လို့ လေ့လာရတာ ကြိုက်တယ်။",note:"Because သည် အကြောင်းရင်းကို ဖော်ပြသည်။"}
      ],
      mistakes:[
        {wrong:"I am live in Yangon.",right:"I live in Yangon.",why:"Live ကို ပုံမှန် Verb အဖြစ်သုံးသောကြောင့် am မလိုပါ။"}
      ],
      practice:{question:"Complete: My name ___ David.",options:["are","am","is"],answer:2,explanation:"My name သည် တစ်ခုကိန်း Subject ဖြစ်သောကြောင့် is သုံးသည်။"}
    },

    {
      id:"beg-l-01",level:"Beginner",subject:"Listening & Speaking",title:"Everyday English Conversations",
      description:"နေ့စဉ်ဘဝတွင် အသုံးများသော အင်္ဂလိပ်စကားပြောပုံများ။",
      objective:["နေ့စဉ်သုံးစကားများ နားလည်ရန်","ရိုးရှင်းသော စကားပြောအပြန်အလှန် ပြုလုပ်ရန်"],
      explanation:"Speaking ကို တိုးတက်စေရန် စကားလုံးတစ်လုံးချင်းမှတ်မည့်အစား အသုံးများသော စကားစုများကို မှတ်သားပါ။ အခြေအနေတစ်ခုအတွက် သင့်လျော်သော စကားပြောပုံကို ရွေးချယ်တတ်ရန် လိုအပ်သည်။",
      formula:"Greeting → Question → Answer → Follow-up",
      steps:[
        "အသံထွက်ကို ဖြည်းဖြည်းနှင့် ရှင်းလင်းစွာ လေ့ကျင့်ပါ။",
        "မေးခွန်းတစ်ခုကို နားထောင်ပါ။",
        "အဓိကအချက်ကို နားလည်ပြီး အဖြေတိုပေးပါ။",
        "စကားဝိုင်း ဆက်လက်ရန် မေးခွန်းတစ်ခု ပြန်မေးပါ။"
      ],
      forms:[
        {name:"တွေ့ဆုံခြင်း",pattern:"A: How are you? B: I'm fine, thank you.",my:"A: နေကောင်းလား။ B: နေကောင်းပါတယ်၊ ကျေးဇူးတင်ပါတယ်။"},
        {name:"ကျေးဇူးတင်ခြင်း",pattern:"A: Thank you. B: You're welcome.",my:"A: ကျေးဇူးတင်ပါတယ်။ B: ရပါတယ်။"}
      ],
      examples:[
        {en:"Excuse me, where is the station?",my:"တစ်ဆိတ်လောက်၊ ဘူတာရုံက ဘယ်မှာလဲ။",note:"လမ်းမေးရာတွင် ယဉ်ကျေးစွာ စတင်သည့်ပုံစံ။"},
        {en:"Could you help me, please?",my:"ကျေးဇူးပြုပြီး ကူညီပေးနိုင်မလား။",note:"ယဉ်ကျေးသော အကူအညီတောင်းခံမှု။"},
        {en:"I don't understand. Could you repeat that?",my:"ကျွန်တော် နားမလည်ပါဘူး။ ထပ်ပြောပေးနိုင်မလား။",note:"နားမလည်သည့်အခါ အသုံးပြုနိုင်သည်။"}
      ],
      mistakes:[
        {wrong:"What your name?",right:"What is your name?",why:"မေးခွန်းတွင် is ကို ထည့်ရန်လိုအပ်သည်။"}
      ],
      practice:{question:"Someone says 'Thank you'. What should you say?",options:["You're welcome.","Good night.","I'm sorry."],answer:0,explanation:"Thank you ကို တုံ့ပြန်ရာတွင် You're welcome ဟု ပြောနိုင်သည်။"}
    },

    {
      id:"beg-l-02",level:"Beginner",subject:"Listening & Speaking",title:"Pronunciation Basics",
      description:"အခြေခံအသံထွက်၊ syllable နှင့် word stress များ။",
      objective:["အသံထွက်ကို ပိုမိုရှင်းလင်းစေရန်","စကားလုံး၏ syllable နှင့် stress သိရန်"],
      explanation:"အင်္ဂလိပ်စာတွင် စာလုံးပေါင်းနှင့် အသံထွက် အမြဲမတူပါ။ Syllable သည် အသံအပိုင်းဖြစ်ပြီး word stress သည် စကားလုံးတစ်ခုအတွင်း အလေးပေးအသံထွက်ရသော အပိုင်းဖြစ်သည်။",
      formula:"Listen → Notice sounds → Repeat → Record → Compare",
      steps:[
        "စကားလုံး၏ အသံကို အရင်နားထောင်ပါ။",
        "အသံအပိုင်းများကို ခွဲခြားပါ။",
        "အလေးပေးရမည့် syllable ကို သတိထားပါ။",
        "အသံကို လိုက်ပြောပြီး ကိုယ့်အသံကို ပြန်နားထောင်ပါ။"
      ],
      forms:[
        {name:"Syllable",pattern:"TA-ble (2 syllables)",my:"Table တွင် အသံအပိုင်း ၂ ပိုင်းရှိသည်။"},
        {name:"Word stress",pattern:"TA-ble",my:"ပထမအသံအပိုင်းကို အလေးပေးသည်။"}
      ],
      examples:[
        {en:"PRE-sent (noun)",my:"လက်ဆောင်",note:"Noun အဖြစ်သုံးလျှင် ပထမ syllable ကို အလေးပေးသည်။"},
        {en:"pre-SENT (verb)",my:"တင်ပြသည်",note:"Verb အဖြစ်သုံးလျှင် ဒုတိယ syllable ကို အလေးပေးသည်။"},
        {en:"PHO-to-graph",my:"ဓာတ်ပုံ",note:"ပထမ syllable ကို အလေးပေးသည်။"}
      ],
      mistakes:[
        {wrong:"စာလုံးပေါင်းအတိုင်းပဲ အသံထွက်ရန် ကြိုးစားခြင်း",right:"အသံထွက်ကို နားထောင်ပြီး လိုက်လေ့ကျင့်ခြင်း",why:"English spelling နှင့် pronunciation အမြဲတမ်း တစ်ထပ်တည်းမဟုတ်ပါ။"}
      ],
      practice:{question:"How many syllables are in 'teacher'?",options:["One","Two","Three"],answer:1,explanation:"Teacher ကို teach-er ဟု အသံအပိုင်းနှစ်ပိုင်း ခွဲနိုင်သည်။"}
    },

    {
      id:"beg-l-03",level:"Beginner",subject:"Listening & Speaking",title:"Asking for Directions",
      description:"လမ်းမေးခြင်းနှင့် လမ်းညွှန်ချက်များ နားလည်ခြင်း။",
      objective:["နေရာမေးခွန်းများ မေးရန်","ရိုးရှင်းသော လမ်းညွှန်ချက်များ နားလည်ရန်"],
      explanation:"လမ်းမေးရာတွင် Excuse me ဖြင့် ယဉ်ကျေးစွာ စတင်နိုင်သည်။ Where is...? သို့မဟုတ် How can I get to...? ကို အသုံးပြုနိုင်သည်။ လမ်းညွှန်ရာတွင် turn left, turn right, go straight စသည်တို့ကို သုံးသည်။",
      formula:"Excuse me + Where is + place? | Go straight + turn left/right",
      steps:[
        "Excuse me ဖြင့် စကားစပါ။",
        "သွားလိုသော နေရာကို မေးပါ။",
        "လမ်းညွှန်ချက်ကို အစမှအဆုံး နားထောင်ပါ။",
        "လိုအပ်လျှင် Could you repeat that? ဟု ပြန်မေးပါ။"
      ],
      forms:[
        {name:"လမ်းမေး",pattern:"How can I get to the hospital?",my:"ဆေးရုံကို ဘယ်လိုသွားရမလဲ။"},
        {name:"ဘယ်ဘက်",pattern:"Turn left at the corner.",my:"ထောင့်ရောက်ရင် ဘယ်ဘက်ကွေ့ပါ။"},
        {name:"တည့်တည့်",pattern:"Go straight ahead.",my:"ရှေ့တည့်တည့်သွားပါ။"}
      ],
      examples:[
        {en:"Is there a bank near here?",my:"ဒီနားမှာ ဘဏ်ရှိလား။",note:"အနီးအနားတွင် ရှိ/မရှိ မေးခြင်း။"},
        {en:"The supermarket is opposite the school.",my:"စူပါမားကတ်က ကျောင်းရဲ့ မျက်နှာချင်းဆိုင်မှာ ရှိတယ်။",note:"Opposite = မျက်နှာချင်းဆိုင်။"},
        {en:"It's next to the post office.",my:"စာတိုက်ဘေးမှာ ရှိတယ်။",note:"Next to = ဘေးတွင်။"}
      ],
      mistakes:[
        {wrong:"Where the hospital?",right:"Where is the hospital?",why:"မေးခွန်းတွင် is ထည့်ရန်လိုအပ်သည်။"}
      ],
      practice:{question:"What does 'Turn right' mean?",options:["ဘယ်ဘက်ကွေ့ပါ","ညာဘက်ကွေ့ပါ","တည့်တည့်သွားပါ"],answer:1,explanation:"Turn right သည် ညာဘက်သို့ ကွေ့ပါဟု အဓိပ္ပာယ်ရသည်။"}
    },

    {
      id:"beg-l-04",level:"Beginner",subject:"Listening & Speaking",title:"Talking About Likes & Dislikes",
      description:"ကြိုက်နှစ်သက်မှုနှင့် မကြိုက်နှစ်သက်မှုကို ပြောဆိုရန်။",
      objective:["like/dislike ပုံစံများ သုံးရန်","အကြောင်းပြချက်နှင့်အတူ မိမိအမြင်ပြောရန်"],
      explanation:"မိမိကြိုက်နှစ်သက်သောအရာကို ပြောရန် like, love, enjoy ကို သုံးနိုင်သည်။ မကြိုက်သောအရာကို ဖော်ပြရန် don't like သို့မဟုတ် dislike ကို သုံးနိုင်သည်။ Verb တစ်ခုနောက်တွင် enjoy ပါလျှင် များသောအားဖြင့် -ing ပုံစံလိုက်သည်။",
      formula:"I like + noun/V-ing | I don't like + noun/V-ing | I enjoy + V-ing",
      steps:[
        "ကြိုက်သည့် သို့မဟုတ် မကြိုက်သည့်အရာကို ရွေးပါ။",
        "Like/love/enjoy/don't like ကို ရွေးပါ။",
        "Noun သို့မဟုတ် သင့်လျော်သော Verb-ing ကို ထည့်ပါ။",
        "Because ဖြင့် အကြောင်းပြချက် ထည့်ပြောနိုင်သည်။"
      ],
      forms:[
        {name:"ကြိုက်",pattern:"I like reading.",my:"ကျွန်တော် စာဖတ်ရတာ ကြိုက်တယ်။"},
        {name:"မကြိုက်",pattern:"I don't like waiting.",my:"ကျွန်တော် စောင့်ရတာ မကြိုက်ဘူး။"},
        {name:"နှစ်သက်",pattern:"I enjoy listening to music.",my:"သီချင်းနားထောင်ရတာ နှစ်သက်တယ်။"}
      ],
      examples:[
        {en:"She loves cooking.",my:"သူမ ဟင်းချက်ရတာ အရမ်းကြိုက်တယ်။",note:"Love နောက်တွင် cooking ကို သုံးထားသည်။"},
        {en:"They don't like spicy food.",my:"သူတို့ အစပ်အစားအစာ မကြိုက်ဘူး။",note:"They နှင့် don't သုံးသည်။"},
        {en:"I enjoy learning English because it is interesting.",my:"အင်္ဂလိပ်စာက စိတ်ဝင်စားစရာကောင်းလို့ လေ့လာရတာ နှစ်သက်တယ်။",note:"Because ဖြင့် အကြောင်းပြချက်ဖော်ပြထားသည်။"}
      ],
      mistakes:[
        {wrong:"I enjoy to read.",right:"I enjoy reading.",why:"Enjoy နောက်တွင် Verb-ing သုံးသည်။"}
      ],
      practice:{question:"Choose the correct sentence.",options:["I enjoy to swim.","I enjoy swimming.","I enjoys swimming."],answer:1,explanation:"Enjoy နောက်တွင် swimming ကဲ့သို့ Verb-ing သုံးရသည်။"}
    },

    {
      id:"beg-l-05",level:"Beginner",subject:"Listening & Speaking",title:"Beginner Speaking Review",
      description:"Beginner အဆင့်တွင် သင်ယူခဲ့သော အကြောင်းအရာများကို စကားပြောလေ့ကျင့်ခြင်း။",
      objective:["မိမိကိုယ်ကို မိတ်ဆက်ရန်","နေ့စဉ်အကြောင်းအရာများကို ဝါကျအနည်းငယ်ဖြင့် ပြောရန်"],
      explanation:"Speaking တိုးတက်ရန် မှားမှာကို မကြောက်ဘဲ အဓိပ္ပာယ်ပြည့်စုံသော ဝါကျတိုများဖြင့် စတင်ပြောဆိုပါ။ မိမိအကြောင်း၊ မိသားစု၊ နေ့စဉ်လုပ်ရပ်နှင့် ကြိုက်နှစ်သက်မှုများကို အစီအစဉ်တကျ ပြောပါ။",
      formula:"Introduction → Family → Daily routine → Likes → Closing",
      steps:[
        "မိမိနာမည်နှင့် နေထိုင်ရာကို ပြောပါ။",
        "မိသားစုအကြောင်း ဝါကျနှစ်ကြောင်းပြောပါ။",
        "နေ့စဉ်လုပ်ရပ်တစ်ခုကို ပြောပါ။",
        "ကြိုက်နှစ်သက်သည့်အရာနှင့် အကြောင်းပြချက်ကို ပြောပါ။"
      ],
      forms:[
        {name:"မိတ်ဆက်",pattern:"Hello, my name is Alex.",my:"မင်္ဂလာပါ၊ ကျွန်တော့်နာမည် Alex ပါ။"},
        {name:"နေ့စဉ်ဘဝ",pattern:"I work every day.",my:"ကျွန်တော် နေ့တိုင်း အလုပ်လုပ်တယ်။"},
        {name:"အဆုံးသတ်",pattern:"Thank you for listening.",my:"နားထောင်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။"}
      ],
      examples:[
        {en:"I wake up early and go to work.",my:"ကျွန်တော် စောစောထပြီး အလုပ်သွားတယ်။",note:"And ဖြင့် လုပ်ရပ်နှစ်ခု ဆက်ထားသည်။"},
        {en:"My favorite hobby is reading.",my:"ကျွန်တော် အကြိုက်ဆုံးဝါသနာက စာဖတ်ခြင်းပါ။",note:"Favorite hobby ကို ဖော်ပြထားသည်။"}
      ],
      mistakes:[
        {wrong:"အလွတ်ကျက်ထားသည့် စာကြောင်းများကိုသာ ပြောခြင်း",right:"ကိုယ်တိုင် စကားလုံးပြောင်းပြီး ဝါကျအသစ်ပြောခြင်း",why:"ကိုယ်တိုင် ဝါကျတည်ဆောက်ခြင်းက Speaking ကျွမ်းကျင်မှုကို တိုးတက်စေသည်။"}
      ],
      practice:{question:"Choose the best way to end a short introduction.",options:["Thank you for listening.","Where is my book?","I don't understand."],answer:0,explanation:"Thank you for listening သည် မိတ်ဆက်စကားကို ယဉ်ကျေးစွာ အဆုံးသတ်နိုင်သော ပုံစံဖြစ်သည်။"}
    },
