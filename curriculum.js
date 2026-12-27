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
    },    {
      id:"ele-g-01",level:"Elementary",subject:"Grammar",title:"Present Continuous Tense",
      description:"ယခုအချိန်တွင် လုပ်ဆောင်နေသော အရာများကို ဖော်ပြခြင်း။",
      objective:["am/is/are + V-ing ကို သုံးတတ်ရန်","Present Simple နှင့် ကွာခြားချက် သိရန်"],
      explanation:"Present Continuous သည် ယခုအချိန်တွင် ဖြစ်ပျက်နေသော လုပ်ရပ် သို့မဟုတ် ယာယီလုပ်ဆောင်နေသော အရာများကို ဖော်ပြသည်။ Verb ကို -ing ပုံစံပြောင်းပြီး am/is/are နှင့် တွဲသုံးရသည်။",
      formula:"Positive: S + am/is/are + V-ing | Negative: S + am/is/are + not + V-ing | Question: Am/Is/Are + S + V-ing?",
      steps:[
        "လုပ်ရပ်သည် ယခုဖြစ်နေသလား စစ်ပါ။",
        "Subject အလိုက် am/is/are ရွေးပါ။",
        "Main verb ကို V-ing ပြောင်းပါ။",
        "အငြင်းတွင် not ထည့်ပြီး အမေးတွင် am/is/are ကို ရှေ့တင်ပါ။"
      ],
      forms:[
        {name:"အပြု",pattern:"I am studying English.",my:"ကျွန်တော် အင်္ဂလိပ်စာ လေ့လာနေတယ်။"},
        {name:"အငြင်း",pattern:"I am not sleeping.",my:"ကျွန်တော် အိပ်မနေဘူး။"},
        {name:"အမေး",pattern:"Are you listening?",my:"မင်း နားထောင်နေသလား။"}
      ],
      examples:[
        {en:"She is cooking dinner now.",my:"သူမ အခု ညစာချက်နေတယ်။",note:"Now သည် ယခုအချိန်ကို ဖော်ပြသည်။"},
        {en:"They are playing football.",my:"သူတို့ ဘောလုံးကစားနေကြတယ်။",note:"They နှင့် are playing သုံးသည်။"},
        {en:"I am learning a new language.",my:"ကျွန်တော် ဘာသာစကားအသစ်တစ်ခု သင်ယူနေတယ်။",note:"Learn ကို learning ပြောင်းသည်။"}
      ],
      mistakes:[
        {wrong:"She is cook dinner.",right:"She is cooking dinner.",why:"Present Continuous တွင် Verb-ing လိုအပ်သည်။"},
        {wrong:"They is playing.",right:"They are playing.",why:"They နှင့် are ကို တွဲသုံးရသည်။"}
      ],
      practice:{question:"Look! The baby ___ .",options:["sleep","is sleeping","sleeps"],answer:1,explanation:"Look! သည် ယခုဖြစ်နေသောအရာကို ညွှန်ပြသောကြောင့် is sleeping သုံးသည်။"}
    },

    {
      id:"ele-g-02",level:"Elementary",subject:"Grammar",title:"Past Simple Tense",
      description:"အတိတ်တွင် ပြီးဆုံးသွားသော လုပ်ရပ်များကို ပြောဆိုခြင်း။",
      objective:["Regular နှင့် Irregular verbs ခွဲခြားရန်","did/didn't ဖြင့် မေးခွန်းနှင့် အငြင်းရေးရန်"],
      explanation:"Past Simple သည် အတိတ်ကာလတစ်ခုတွင် ဖြစ်ပျက်ပြီးဆုံးသွားသော လုပ်ရပ်များကို ဖော်ပြသည်။ Regular verbs များတွင် -ed ထည့်ပြီး Irregular verbs များတွင် went, ate, saw ကဲ့သို့ ပုံစံပြောင်းသည်။ Did/didn't နောက်တွင် V1 သုံးရသည်။",
      formula:"Positive: S + V2 | Negative: S + did not + V1 | Question: Did + S + V1?",
      steps:[
        "လုပ်ရပ်သည် အတိတ်တွင် ပြီးဆုံးခဲ့သလား စစ်ပါ။",
        "အပြုဝါကျတွင် Verb V2 သုံးပါ။",
        "အငြင်းဝါကျတွင် didn't + V1 သုံးပါ။",
        "မေးခွန်းတွင် Did ကို ရှေ့တင်ပြီး V1 သုံးပါ။"
      ],
      forms:[
        {name:"အပြု",pattern:"I visited my friend.",my:"ကျွန်တော် သူငယ်ချင်းဆီ သွားလည်ခဲ့တယ်။"},
        {name:"အငြင်း",pattern:"I didn't visit my friend.",my:"ကျွန်တော် သူငယ်ချင်းဆီ မသွားလည်ခဲ့ဘူး။"},
        {name:"အမေး",pattern:"Did you visit your friend?",my:"မင်း သူငယ်ချင်းဆီ သွားလည်ခဲ့သလား။"}
      ],
      examples:[
        {en:"She watched a movie yesterday.",my:"သူမ မနေ့က ရုပ်ရှင်ကြည့်ခဲ့တယ်။",note:"Watch → watched (regular verb)။"},
        {en:"He went to school last week.",my:"သူ ပြီးခဲ့တဲ့အပတ်က ကျောင်းသွားခဲ့တယ်။",note:"Go → went (irregular verb)။"},
        {en:"We ate dinner at seven.",my:"ကျွန်တော်တို့ ခုနစ်နာရီမှာ ညစာစားခဲ့တယ်။",note:"Eat → ate ဖြစ်သည်။"}
      ],
      mistakes:[
        {wrong:"Did you went there?",right:"Did you go there?",why:"Did နောက်တွင် Verb V1 သုံးရသည်။"},
        {wrong:"I didn't watched TV.",right:"I didn't watch TV.",why:"Didn't နောက်တွင် V1 သုံးရသည်။"}
      ],
      practice:{question:"Yesterday, I ___ to the market.",options:["go","went","going"],answer:1,explanation:"Yesterday သည် အတိတ်ကို ဖော်ပြသောကြောင့် go ၏ V2 ဖြစ်သော went သုံးရသည်။"}
    },

    {
      id:"ele-g-03",level:"Elementary",subject:"Grammar",title:"Future Forms — will / going to",
      description:"အနာဂတ်အစီအစဉ်နှင့် ခန့်မှန်းချက်များကို ပြောဆိုခြင်း။",
      objective:["Will နှင့် going to ကွာခြားချက် သိရန်","အနာဂတ်အကြောင်း ပြောတတ်ရန်"],
      explanation:"Will ကို ချက်ချင်းဆုံးဖြတ်ချက်၊ ကတိနှင့် ခန့်မှန်းချက်များတွင် သုံးနိုင်သည်။ Be going to ကို ကြိုတင်စီစဉ်ထားသော အစီအစဉ် သို့မဟုတ် လက်ရှိအထောက်အထားအရ ဖြစ်လာမည့်အရာကို ဖော်ပြရာတွင် သုံးသည်။",
      formula:"Will: S + will + V1 | Going to: S + am/is/are + going to + V1",
      steps:[
        "အနာဂတ်အကြောင်း ပြောမည်လား စစ်ပါ။",
        "ချက်ချင်းဆုံးဖြတ်ချက် သို့မဟုတ် ကတိဆို will သုံးနိုင်သည်။",
        "ကြိုတင်အစီအစဉ်ဆို be going to သုံးပါ။",
        "နှစ်မျိုးလုံးနောက်တွင် Verb V1 သုံးပါ။"
      ],
      forms:[
        {name:"Will အပြု",pattern:"I will call you.",my:"မင်းကို ဖုန်းဆက်မယ်။"},
        {name:"Will အငြင်း",pattern:"I will not forget.",my:"ကျွန်တော် မမေ့ပါဘူး။"},
        {name:"Going to",pattern:"I am going to study.",my:"ကျွန်တော် စာလေ့လာတော့မယ်။"}
      ],
      examples:[
        {en:"I think it will rain tomorrow.",my:"မနက်ဖြန် မိုးရွာမယ်လို့ ထင်တယ်။",note:"ထင်မြင်ချက်ဖြင့် ခန့်မှန်းထားသည်။"},
        {en:"She is going to buy a new phone.",my:"သူမ ဖုန်းအသစ်တစ်လုံး ဝယ်တော့မယ်။",note:"ကြိုတင်စီစဉ်ထားသော အစီအစဉ်။"},
        {en:"Don't worry. I will help you.",my:"စိတ်မပူနဲ့။ မင်းကို ကူညီပေးမယ်။",note:"ကတိပေးသည့် ပုံစံ။"}
      ],
      mistakes:[
        {wrong:"I will to go.",right:"I will go.",why:"Will နောက်တွင် to မထည့်ဘဲ V1 သုံးသည်။"},
        {wrong:"She going to study.",right:"She is going to study.",why:"Going to ရှေ့တွင် be verb လိုအပ်သည်။"}
      ],
      practice:{question:"We have already planned it. We ___ travel next week.",options:["are going to","is going to","going"],answer:0,explanation:"We နှင့် are going to ကို တွဲသုံးသည်။ ကြိုတင်အစီအစဉ်ကို ဖော်ပြထားသည်။"}
    },

    {
      id:"ele-g-04",level:"Elementary",subject:"Grammar",title:"Countable & Uncountable Nouns",
      description:"ရေတွက်နိုင်သောနှင့် ရေတွက်မရသော နာမ်များ။",
      objective:["Countable/Uncountable ခွဲခြားရန်","much, many, some, any သုံးတတ်ရန်"],
      explanation:"Countable nouns သည် တစ်ခု၊ နှစ်ခု စသည်ဖြင့် ရေတွက်နိုင်သည်။ Uncountable nouns သည် ပုံမှန်အားဖြင့် တိုက်ရိုက်မရေတွက်နိုင်သော ရေ၊ ဆန်၊ သကြား စသည်တို့ဖြစ်သည်။ Many ကို ရေတွက်နိုင်သော အများကိန်းနာမ်များနှင့် much ကို ရေတွက်မရသော နာမ်များနှင့် သုံးသည်။",
      formula:"Many + plural countable noun | Much + uncountable noun | Some/Any + noun",
      steps:[
        "နာမ်ကို တစ်ခု၊ နှစ်ခု ရေတွက်နိုင်သလား စစ်ပါ။",
        "ရေတွက်နိုင်လျှင် many ကို သုံးနိုင်သည်။",
        "ရေတွက်မရလျှင် much ကို သုံးနိုင်သည်။",
        "Some ကို အပြုဝါကျများတွင်၊ any ကို မေးခွန်းနှင့် အငြင်းဝါကျများတွင် မကြာခဏသုံးသည်။"
      ],
      forms:[
        {name:"Many",pattern:"How many apples?",my:"ပန်းသီး ဘယ်နှလုံးလဲ။"},
        {name:"Much",pattern:"How much water?",my:"ရေ ဘယ်လောက်လဲ။"},
        {name:"Some",pattern:"I have some money.",my:"ကျွန်တော့်မှာ ပိုက်ဆံနည်းနည်းရှိတယ်။"},
        {name:"Any",pattern:"Do you have any questions?",my:"မေးခွန်းတစ်ခုခု ရှိသလား။"}
      ],
      examples:[
        {en:"There are many students.",my:"ကျောင်းသားတွေ အများကြီးရှိတယ်။",note:"Students သည် ရေတွက်နိုင်သော အများကိန်းဖြစ်သည်။"},
        {en:"We don't have much time.",my:"ကျွန်တော်တို့မှာ အချိန်အများကြီးမရှိဘူး။",note:"Time သည် ဤအဓိပ္ပာယ်တွင် uncountable ဖြစ်သည်။"},
        {en:"Would you like some tea?",my:"လက်ဖက်ရည် သောက်ချင်ပါသလား။",note:"ကမ်းလှမ်းမေးမြန်းရာတွင် some သုံးနိုင်သည်။"}
      ],
      mistakes:[
        {wrong:"many water",right:"much water",why:"Water သည် ပုံမှန်အားဖြင့် uncountable noun ဖြစ်သည်။"},
        {wrong:"much books",right:"many books",why:"Books သည် ရေတွက်နိုင်သော အများကိန်းဖြစ်သည်။"}
      ],
      practice:{question:"How ___ students are in the class?",options:["much","many","any"],answer:1,explanation:"Students သည် ရေတွက်နိုင်သော အများကိန်းဖြစ်သောကြောင့် many သုံးသည်။"}
    },

    {
      id:"ele-g-05",level:"Elementary",subject:"Grammar",title:"Comparatives & Superlatives",
      description:"နှိုင်းယှဉ်ခြင်းနှင့် အမြင့်ဆုံးအဆင့် ဖော်ပြခြင်း။",
      objective:["-er / more ပုံစံများ သုံးရန်","-est / most ဖြင့် အမြင့်ဆုံးဖော်ပြရန်"],
      explanation:"Comparative သည် လူနှစ်ဦး သို့မဟုတ် အရာနှစ်ခုကို နှိုင်းယှဉ်ရာတွင် သုံးသည်။ Superlative သည် သုံးခုနှင့်အထက်အတွင်း အမြင့်ဆုံး သို့မဟုတ် အနိမ့်ဆုံးကို ဖော်ပြသည်။ Short adjectives များတွင် -er/-est၊ long adjectives များတွင် more/most သုံးလေ့ရှိသည်။",
      formula:"Comparative: A + be + adjective-er + than + B | Superlative: S + be + the + adjective-est",
      steps:[
        "နှိုင်းယှဉ်မည့် အရာနှစ်ခုလား၊ အများထဲမှ အမြင့်ဆုံးလား ဆုံးဖြတ်ပါ။",
        "Short adjective ဖြစ်လျှင် -er သို့မဟုတ် -est ထည့်ပါ။",
        "Long adjective ဖြစ်လျှင် more သို့မဟုတ် most သုံးပါ။",
        "Comparative တွင် than ကို မမေ့ပါနှင့်။"
      ],
      forms:[
        {name:"Comparative",pattern:"John is taller than Tom.",my:"John က Tom ထက် အရပ်ပိုရှည်တယ်။"},
        {name:"Superlative",pattern:"John is the tallest in the class.",my:"John က အတန်းထဲမှာ အရပ်အရှည်ဆုံးပါ။"},
        {name:"Long adjective",pattern:"This book is more interesting.",my:"ဒီစာအုပ်က ပိုစိတ်ဝင်စားစရာကောင်းတယ်။"}
      ],
      examples:[
        {en:"My bag is heavier than yours.",my:"ကျွန်တော့်အိတ်က မင်းအိတ်ထက် ပိုလေးတယ်။",note:"Heavy → heavier ဖြစ်သည်။"},
        {en:"This is the most beautiful place.",my:"ဒါ အလှဆုံးနေရာပါ။",note:"Beautiful သည် long adjective ဖြစ်၍ most သုံးသည်။"},
        {en:"Today is better than yesterday.",my:"ဒီနေ့က မနေ့ကထက် ပိုကောင်းတယ်။",note:"Good → better (irregular) ဖြစ်သည်။"}
      ],
      mistakes:[
        {wrong:"more taller",right:"taller",why:"Taller တွင် -er ပါပြီးဖြစ်သောကြောင့် more ထပ်မလိုပါ။"},
        {wrong:"the most tallest",right:"the tallest",why:"Superlative ပုံစံနှစ်မျိုးကို တစ်ပြိုင်နက်မသုံးရပါ။"}
      ],
      practice:{question:"This test is ___ than the last one.",options:["easy","easier","easiest"],answer:1,explanation:"နှစ်ခုကို နှိုင်းယှဉ်ထားသောကြောင့် easy → easier သုံးရသည်။"}
    },

    {
      id:"ele-v-01",level:"Elementary",subject:"Vocabulary",title:"Travel & Transportation",
      description:"ခရီးသွားခြင်းနှင့် သယ်ယူပို့ဆောင်ရေးဆိုင်ရာ ဝေါဟာရများ။",
      objective:["ယာဉ်အမျိုးအစားများ သိရန်","ခရီးစဉ်နှင့် လက်မှတ်အကြောင်း ပြောတတ်ရန်"],
      explanation:"Travel vocabulary ကို ခရီးစဉ်စီစဉ်ခြင်း၊ လက်မှတ်ဝယ်ခြင်း၊ လမ်းမေးခြင်းနှင့် ခရီးသွားအတွေ့အကြုံ ပြောဆိုခြင်းတို့တွင် အသုံးပြုသည်။",
      formula:"I travel by + transport | I would like a ticket to + place",
      steps:[
        "သွားမည့်နေရာကို သတ်မှတ်ပါ။",
        "သွားလာမည့် ယာဉ်ကို ရွေးပါ။",
        "By နောက်တွင် ယာဉ်အမျိုးအစားကို ထည့်ပါ။",
        "လက်မှတ်ဝယ်ရာတွင် ယဉ်ကျေးသော စကားပုံစံ သုံးပါ။"
      ],
      forms:[
        {name:"ယာဉ်",pattern:"I go by bus.",my:"ကျွန်တော် ဘတ်စ်ကားနဲ့ သွားတယ်။"},
        {name:"လက်မှတ်",pattern:"A ticket to Bangkok, please.",my:"ဘန်ကောက်သွား လက်မှတ်တစ်စောင် ပေးပါ။"}
      ],
      examples:[
        {en:"How long does the journey take?",my:"ခရီးကြာချိန် ဘယ်လောက်ရှိလဲ။",note:"How long သည် ကြာချိန်ကို မေးသည်။"},
        {en:"I booked a hotel online.",my:"ကျွန်တော် ဟိုတယ်ကို အွန်လိုင်းကနေ ကြိုတင်မှာထားတယ်။",note:"Booked သည် book ၏ Past form ဖြစ်သည်။"}
      ],
      mistakes:[
        {wrong:"I go with bus.",right:"I go by bus.",why:"ယာဉ်ဖြင့်သွားကြောင်း ပြောရာတွင် by bus သုံးသည်။"}
      ],
      practice:{question:"I usually travel ___ train.",options:["by","on","with"],answer:0,explanation:"ယာဉ်ဖြင့် ခရီးသွားကြောင်း ဖော်ပြရာတွင် by train သုံးသည်။"}
    },    {
      id:"ele-v-02",
      level:"elementary",
      subject:"vocabulary",
      title:"Work, Jobs & Professions",
      description:"အလုပ်အကိုင်နှင့် နေ့စဉ်လုပ်ငန်းခွင်သုံး ဝေါဟာရများ",
      objectives:["အလုပ်အကိုင်အမည်များ သိရှိရန်","ကိုယ့်အလုပ်အကြောင်း ပြောနိုင်ရန်"],
      explanation:"ဒီသင်ခန်းစာမှာ အလုပ်အကိုင်အမည်တွေ၊ အလုပ်တာဝန်တွေ၊ လုပ်ငန်းခွင်မှာ အသုံးများတဲ့ စကားလုံးတွေကို လေ့လာပါမယ်။",
      formula:"I am a/an + job.\nI work as a/an + job.\nI work at/in + place.",
      steps:[
        "Teacher = ဆရာ/ဆရာမ",
        "Doctor = ဆရာဝန်",
        "Engineer = အင်ဂျင်နီယာ",
        "Nurse = သူနာပြု",
        "Driver = ယာဉ်မောင်း",
        "Chef = စားဖိုမှူး",
        "Shop assistant = ဆိုင်ဝန်ထမ်း",
        "Farmer = လယ်သမား",
        "I am a teacher. = ကျွန်တော်/ကျွန်မက ဆရာ/ဆရာမပါ။",
        "I work at a hospital. = ကျွန်တော်/ကျွန်မ ဆေးရုံမှာ အလုပ်လုပ်ပါတယ်။"
      ],
      examples:[
        {en:"My father is a doctor.",mm:"ကျွန်တော့်အဖေက ဆရာဝန်ပါ။"},
        {en:"She works as a nurse.",mm:"သူမက သူနာပြုအဖြစ် အလုပ်လုပ်ပါတယ်။"},
        {en:"He works in a bank.",mm:"သူက ဘဏ်မှာ အလုပ်လုပ်ပါတယ်။"}
      ],
      mistakes:[
        {wrong:"I am doctor.",right:"I am a doctor.",why:"Singular job တစ်ခုရှေ့မှာ a/an သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"ကျွန်တော်က ဆရာဝန်ပါ။",a:"I am a doctor.",options:["I am doctor.","I am a doctor.","I doctor am."],explain:"I am a/an + job ပုံစံကို သုံးပါ။"},
        {q:"She is a ____.",a:"teacher",options:["teach","teacher","teaching"],explain:"အလုပ်အကိုင်အမည်ဖြစ်တဲ့ teacher ကို သုံးရပါတယ်။"}
      ]
    },
    {
      id:"ele-v-03",
      level:"elementary",
      subject:"vocabulary",
      title:"Shopping & Money",
      description:"ဈေးဝယ်ခြင်းနှင့် ဈေးနှုန်းမေးမြန်းခြင်း",
      objectives:["ဈေးနှုန်းမေးနိုင်ရန်","ပစ္စည်းဝယ်ယူရာတွင် စကားပြောနိုင်ရန်"],
      explanation:"ဈေးဝယ်တဲ့အခါ ပစ္စည်းအမည်၊ ဈေးနှုန်း၊ အရေအတွက်နဲ့ ပေးချေမှုအကြောင်း ပြောဆိုပုံကို လေ့လာပါမယ်။",
      formula:"How much is + singular noun?\nHow much are + plural noun?\nI'd like + noun, please.",
      steps:[
        "Price = ဈေးနှုန်း",
        "Cheap = ဈေးပေါသော",
        "Expensive = ဈေးကြီးသော",
        "Cash = ငွေသား",
        "Change = အမ်းငွေ",
        "Receipt = ပြေစာ",
        "How much is this? = ဒါဘယ်လောက်လဲ။",
        "How much are these? = ဒါတွေဘယ်လောက်လဲ။",
        "I'd like this one, please. = ဒါလေးယူပါမယ်။",
        "Can I pay by card? = ကတ်နဲ့ပေးလို့ရမလား။"
      ],
      examples:[
        {en:"How much is this shirt?",mm:"ဒီအင်္ကျီ ဘယ်လောက်လဲ။"},
        {en:"It is ten dollars.",mm:"ဆယ်ဒေါ်လာပါ။"},
        {en:"I'd like two apples, please.",mm:"ပန်းသီးနှစ်လုံး ယူပါမယ်။"}
      ],
      mistakes:[
        {wrong:"How much are this?",right:"How much is this?",why:"This က တစ်ခုတည်းဖြစ်လို့ is သုံးပါတယ်။"}
      ],
      practice:[
        {q:"ဒီဟာ ဘယ်လောက်လဲ။",a:"How much is this?",options:["How many is this?","How much is this?","How much this is?"],explain:"ဈေးနှုန်းမေးရာမှာ How much is this? ကို သုံးပါတယ်။"},
        {q:"I'd like two ____.",a:"apples",options:["apple","apples","apple's"],explain:"Two နောက်မှာ ရေတွက်နိုင်တဲ့ နာမ်ကို plural ပုံစံသုံးပါတယ်။"}
      ]
    },
    {
      id:"ele-v-04",
      level:"elementary",
      subject:"vocabulary",
      title:"Health & Feelings",
      description:"ကျန်းမာရေးနှင့် ခံစားချက်များ",
      objectives:["ခံစားချက်တွေ ဖော်ပြနိုင်ရန်","ရိုးရှင်းသော ကျန်းမာရေးအခြေအနေ ပြောနိုင်ရန်"],
      explanation:"ကိုယ်ဘယ်လိုခံစားနေရတယ်၊ ဘယ်နေရာနာတယ်၊ ဘယ်လိုအကူအညီလိုတယ်ဆိုတာ ပြောဆိုနိုင်ဖို့ လေ့လာပါမယ်။",
      formula:"I feel + adjective.\nI have a + symptom.\nMy + body part + hurts.",
      steps:[
        "Happy = ပျော်ရွှင်သော",
        "Sad = ဝမ်းနည်းသော",
        "Tired = ပင်ပန်းသော",
        "Hungry = ဗိုက်ဆာသော",
        "Thirsty = ရေဆာသော",
        "Sick = နေမကောင်းသော",
        "Headache = ခေါင်းကိုက်ခြင်း",
        "Fever = ဖျားခြင်း",
        "I feel tired. = ကျွန်တော်/ကျွန်မ ပင်ပန်းနေတယ်။",
        "I have a headache. = ကျွန်တော်/ကျွန်မ ခေါင်းကိုက်နေတယ်။",
        "My stomach hurts. = ကျွန်တော်/ကျွန်မ ဗိုက်နာနေတယ်။"
      ],
      examples:[
        {en:"She feels happy today.",mm:"သူမ ဒီနေ့ ပျော်နေတယ်။"},
        {en:"I have a fever.",mm:"ကျွန်တော်/ကျွန်မ ဖျားနေတယ်။"},
        {en:"My back hurts.",mm:"ကျွန်တော်/ကျွန်မ ကျောနာနေတယ်။"}
      ],
      mistakes:[
        {wrong:"I am headache.",right:"I have a headache.",why:"Headache ကို have နဲ့ တွဲသုံးပါတယ်။"}
      ],
      practice:[
        {q:"ကျွန်တော် ပင်ပန်းနေတယ်။",a:"I feel tired.",options:["I feel tired.","I have tired.","I am feel tired."],explain:"ခံစားချက်ဖော်ပြရာမှာ I feel + adjective ကို သုံးနိုင်ပါတယ်။"},
        {q:"I have a ____.",a:"headache",options:["head","headache","headaches"],explain:"ခေါင်းကိုက်ခြင်းကို headache လို့ခေါ်ပါတယ်။"}
      ]
    },
    {
      id:"ele-v-05",
      level:"elementary",
      subject:"vocabulary",
      title:"Technology & Communication",
      description:"နည်းပညာနှင့် ဆက်သွယ်ရေးဆိုင်ရာ ဝေါဟာရများ",
      objectives:["နည်းပညာဆိုင်ရာ စကားလုံးများ သိရှိရန်","ဖုန်းနှင့် အင်တာနက်အကြောင်း ပြောနိုင်ရန်"],
      explanation:"ဖုန်း၊ ကွန်ပျူတာ၊ အင်တာနက်နဲ့ အွန်လိုင်းဆက်သွယ်ရေးမှာ အသုံးများတဲ့ စကားလုံးတွေကို လေ့လာပါမယ်။",
      formula:"I use + device/app.\nI send/receive + message.\nI go online to + verb.",
      steps:[
        "Mobile phone = မိုဘိုင်းဖုန်း",
        "Computer = ကွန်ပျူတာ",
        "Keyboard = ကီးဘုတ်",
        "Screen = မျက်နှာပြင်",
        "Internet = အင်တာနက်",
        "Website = ဝက်ဘ်ဆိုက်",
        "Password = စကားဝှက်",
        "Download = ဒေါင်းလုဒ်လုပ်သည်",
        "Upload = အပ်လုဒ်တင်သည်",
        "I use my phone every day. = ကျွန်တော်/ကျွန်မ ဖုန်းကို နေ့တိုင်းသုံးတယ်။"
      ],
      examples:[
        {en:"I send messages to my friends.",mm:"သူငယ်ချင်းတွေကို မက်ဆေ့ချ်ပို့တယ်။"},
        {en:"She uses a computer at work.",mm:"သူမ အလုပ်မှာ ကွန်ပျူတာသုံးတယ်။"},
        {en:"I download English lessons.",mm:"အင်္ဂလိပ်သင်ခန်းစာတွေ ဒေါင်းလုဒ်လုပ်တယ်။"}
      ],
      mistakes:[
        {wrong:"He use a phone.",right:"He uses a phone.",why:"Present Simple မှာ he/she/it နဲ့ verb ကို s/es ထည့်ရပါတယ်။"}
      ],
      practice:[
        {q:"သူ ဖုန်းသုံးတယ်။",a:"He uses a phone.",options:["He use a phone.","He uses a phone.","He using a phone."],explain:"He နဲ့ Present Simple သုံးတဲ့အခါ uses ဖြစ်ပါတယ်။"}
      ]
    },
    {
      id:"ele-s-01",
      level:"elementary",
      subject:"sentence",
      title:"Joining Ideas with And, But & Because",
      description:"စကားစုများကို ဆက်စပ်ပြီး ပိုရှည်သော ဝါကျတည်ဆောက်ခြင်း",
      objectives:["ဝါကျနှစ်ခုကို ဆက်နိုင်ရန်","အကြောင်းပြချက် ဖော်ပြနိုင်ရန်"],
      explanation:"And, but, because တို့ကို conjunction လို့ခေါ်ပါတယ်။ အတွေးအမြင်တွေကို ဆက်စပ်ပြီး ပိုပြည့်စုံတဲ့ ဝါကျတည်ဆောက်ဖို့ သုံးပါတယ်။",
      formula:"Idea 1 + and + Idea 2\nIdea 1 + but + different idea\nResult + because + reason",
      steps:[
        "And = နှင့် / ပြီးတော့။ အကြောင်းအရာနှစ်ခုကို ပေါင်းစပ်ပါတယ်။",
        "But = ဒါပေမဲ့။ ဆန့်ကျင်ဘက်အတွေးနှစ်ခုကို ဆက်ပါတယ်။",
        "Because = ဘာကြောင့်လဲဆိုတော့။ အကြောင်းပြချက်ပေးပါတယ်။",
        "I like tea and coffee. = လက်ဖက်ရည်နဲ့ ကော်ဖီ ကြိုက်တယ်။",
        "I am tired, but I am happy. = ပင်ပန်းပေမဲ့ ပျော်တယ်။",
        "I stayed home because it rained. = မိုးရွာလို့ အိမ်မှာနေခဲ့တယ်။",
        "Because နောက်မှာ subject + verb ပါတဲ့ clause လိုက်ပါတယ်။"
      ],
      examples:[
        {en:"She is kind and helpful.",mm:"သူမက ကြင်နာပြီး ကူညီတတ်တယ်။"},
        {en:"He is poor, but he is happy.",mm:"သူဆင်းရဲပေမဲ့ ပျော်ရွှင်တယ်။"},
        {en:"I study English because I need it.",mm:"အင်္ဂလိပ်လိုအပ်လို့ လေ့လာတယ်။"}
      ],
      mistakes:[
        {wrong:"I stayed home because rain.",right:"I stayed home because it rained.",why:"Because နောက်မှာ subject နဲ့ verb ပါတဲ့ အကြောင်းပြချက်ဝါကျ လိုက်ရပါတယ်။"}
      ],
      practice:[
        {q:"မိုးရွာလို့ အိမ်မှာနေတယ်။",a:"I stay home because it rains.",options:["I stay home because it rains.","I stay home and rain.","I stay home but it rains."],explain:"Because က အကြောင်းပြချက်ကို ဖော်ပြပါတယ်။"}
      ]
    },
    {
      id:"ele-s-02",
      level:"elementary",
      subject:"sentence",
      title:"There Is & There Are",
      description:"တစ်နေရာမှာ ဘာတွေရှိတယ်ဆိုတာ ပြောဆိုခြင်း",
      objectives:["There is/are ကွာခြားချက် နားလည်ရန်","နေရာတစ်ခုအတွင်းရှိ ပစ္စည်းများကို ဖော်ပြရန်"],
      explanation:"There is ကို singular noun နဲ့ uncountable noun အတွက် သုံးပြီး There are ကို plural noun အတွက် သုံးပါတယ်။",
      formula:"There is + singular noun.\nThere are + plural noun.\nThere isn't + singular noun.\nThere aren't + plural noun.",
      steps:[
        "There is a book on the table. = စားပွဲပေါ်မှာ စာအုပ်တစ်အုပ်ရှိတယ်။",
        "There are three books. = စာအုပ်သုံးအုပ်ရှိတယ်။",
        "There isn't a shop here. = ဒီမှာ ဆိုင်မရှိဘူး။",
        "There aren't any chairs. = ကုလားထိုင်တွေ မရှိဘူး။",
        "Is there a bank nearby? = အနီးအနားမှာ ဘဏ်ရှိလား။",
        "Are there any questions? = မေးခွန်းတွေရှိလား။",
        "တစ်ခုတည်းဆို is၊ အများကိန်းဆို are ကို ရွေးပါ။"
      ],
      examples:[
        {en:"There is some water in the bottle.",mm:"ပုလင်းထဲမှာ ရေအနည်းငယ်ရှိတယ်။"},
        {en:"There are two cats in the garden.",mm:"ဥယျာဉ်ထဲမှာ ကြောင်နှစ်ကောင်ရှိတယ်။"}
      ],
      mistakes:[
        {wrong:"There is two cars.",right:"There are two cars.",why:"Two cars က plural ဖြစ်လို့ are သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"စားပွဲပေါ်မှာ စာအုပ်နှစ်အုပ်ရှိတယ်။",a:"There are two books on the table.",options:["There is two books on the table.","There are two books on the table.","There are a book on the table."],explain:"Two books က plural ဖြစ်လို့ There are သုံးရပါတယ်။"}
      ]
    },
    {
      id:"ele-s-03",
      level:"elementary",
      subject:"sentence",
      title:"Can, Could & Requests",
      description:"စွမ်းရည်၊ ခွင့်တောင်းခြင်းနှင့် ယဉ်ကျေးသော တောင်းဆိုမှုများ",
      objectives:["လုပ်နိုင်စွမ်း ပြောနိုင်ရန်","ယဉ်ကျေးစွာ အကူအညီတောင်းနိုင်ရန်"],
      explanation:"Can ကို လက်ရှိစွမ်းရည်နဲ့ ရိုးရှင်းတဲ့ ခွင့်တောင်းမှုမှာ သုံးပါတယ်။ Could ကို ယဉ်ကျေးတဲ့ တောင်းဆိုမှုအတွက် အသုံးများပါတယ်။",
      formula:"Subject + can + base verb.\nCan you + base verb...?\nCould you + base verb...?",
      steps:[
        "I can swim. = ကျွန်တော်/ကျွန်မ ရေကူးတတ်တယ်။",
        "She can speak English. = သူမ အင်္ဂလိပ်စကားပြောတတ်တယ်။",
        "Can I use your phone? = သင့်ဖုန်း သုံးလို့ရမလား။",
        "Could you help me? = ကျွန်တော့်ကို ကူညီပေးနိုင်မလား။",
        "Can နဲ့ could နောက်မှာ verb မူရင်းပုံစံ လိုက်ပါတယ်။",
        "He can goes ဆိုတာမှားပြီး He can go ကမှန်ပါတယ်။"
      ],
      examples:[
        {en:"My brother can drive.",mm:"ကျွန်တော့်အစ်ကို ကားမောင်းတတ်တယ်။"},
        {en:"Could you open the door, please?",mm:"ကျေးဇူးပြုပြီး တံခါးဖွင့်ပေးနိုင်မလား။"}
      ],
      mistakes:[
        {wrong:"She can speaks English.",right:"She can speak English.",why:"Can နောက်မှာ verb ကို s မထည့်ဘဲ မူရင်းပုံစံသုံးရပါတယ်။"}
      ],
      practice:[
        {q:"သူ ရေကူးတတ်တယ်။",a:"He can swim.",options:["He can swims.","He can swim.","He cans swim."],explain:"Can နောက်မှာ swim မူရင်းပုံစံကို သုံးပါတယ်။"}
      ]
    },
    {
      id:"ele-s-04",
      level:"elementary",
      subject:"sentence",
      title:"Past Events in Order",
      description:"အတိတ်က ဖြစ်ရပ်များကို အစဉ်လိုက်ပြောဆိုခြင်း",
      objectives:["အတိတ်ဖြစ်ရပ်များကို အစဉ်လိုက်ရေးနိုင်ရန်","First, then, after that, finally အသုံးပြုရန်"],
      explanation:"အဖြစ်အပျက်တွေကို နားလည်လွယ်အောင် အစဉ်လိုက်ပြောတဲ့အခါ sequence words တွေကို သုံးပါတယ်။",
      formula:"First, + event.\nThen, + event.\nAfter that, + event.\nFinally, + event.",
      steps:[
        "First = ပထမဆုံး",
        "Then = ထို့နောက်",
        "After that = အဲဒီနောက်",
        "Finally = နောက်ဆုံးမှာ",
        "First, I woke up. = ပထမဆုံး အိပ်ရာနိုးတယ်။",
        "Then, I had breakfast. = ပြီးတော့ မနက်စာစားတယ်။",
        "After that, I went to work. = အဲဒီနောက် အလုပ်သွားတယ်။",
        "Finally, I came home. = နောက်ဆုံး အိမ်ပြန်လာတယ်။"
      ],
      examples:[
        {en:"First, she bought some food. Then, she cooked dinner.",mm:"ပထမဆုံး အစားအစာဝယ်တယ်။ ပြီးတော့ ညစာချက်တယ်။"},
        {en:"Finally, we watched a movie.",mm:"နောက်ဆုံးမှာ ရုပ်ရှင်ကြည့်ခဲ့ကြတယ်။"}
      ],
      mistakes:[
        {wrong:"Finally, first I slept.",right:"First, I ate dinner. Finally, I went to bed.",why:"Sequence words တွေကို ဖြစ်ရပ်အစဉ်အလိုက် သုံးပါ။"}
      ],
      practice:[
        {q:"နောက်ဆုံးမှာ အိမ်ပြန်ခဲ့တယ်။",a:"Finally, I went home.",options:["First, I went home.","Finally, I went home.","Then, I home went."],explain:"Finally က နောက်ဆုံးဖြစ်ရပ်ကို ဖော်ပြပါတယ်။"}
      ]
    }    ,
    {
      id:"ele-r-01",
      level:"elementary",
      subject:"reading",
      title:"Reading Short Stories",
      description:"စာပိုဒ်တိုများနှင့် ဇာတ်လမ်းတိုများ ဖတ်ရှုနားလည်ခြင်း",
      objectives:["စာပိုဒ်တိုများ ဖတ်နိုင်ရန်","အဓိကအကြောင်းအရာကို ရှာဖွေနိုင်ရန်","မေးခွန်းများ ဖြေနိုင်ရန်"],
      explanation:"စာဖတ်တဲ့အခါ စကားလုံးတိုင်းကို ဘာသာပြန်ဖို့ မလိုပါဘူး။ အဓိကအကြောင်းအရာ၊ အရေးကြီးတဲ့စကားလုံးနဲ့ ဝါကျအဓိပ္ပာယ်ကို နားလည်အောင် ကြိုးစားပါ။",
      formula:"Read → Find the main idea → Find details → Answer questions",
      steps:[
        "Main idea ဆိုတာ စာပိုဒ်တစ်ခုလုံးရဲ့ အဓိကအကြောင်းအရာပါ။",
        "Detail ဆိုတာ အကြောင်းအရာကို ထောက်ခံပေးတဲ့ အသေးစိတ်အချက်အလက်ပါ။",
        "Who = ဘယ်သူ၊ Where = ဘယ်နေရာ၊ When = ဘယ်အချိန်။",
        "Why = ဘာကြောင့်၊ How = ဘယ်လို။",
        "စာပိုဒ်ကို အရင်တစ်ခေါက် အမြန်ဖတ်ပြီး အဓိကအကြောင်းအရာကို ခန့်မှန်းပါ။",
        "ဒုတိယအကြိမ်ဖတ်တဲ့အခါ အမည်၊ နေရာ၊ အချိန်နဲ့ အကြောင်းပြချက်တွေကို ရှာပါ။"
      ],
      reading:{
        passage:"Maya lives in a small town. Every morning, she gets up at six o'clock. She walks to a nearby shop and buys bread. After breakfast, she goes to school by bus. She enjoys learning English because she wants to travel around the world.",
        translation:"Maya သည် မြို့ငယ်လေးတစ်မြို့တွင် နေထိုင်သည်။ မနက်တိုင်း ခြောက်နာရီတွင် အိပ်ရာထသည်။ အနီးအနားရှိဆိုင်သို့ လမ်းလျှောက်သွားပြီး ပေါင်မုန့်ဝယ်သည်။ မနက်စာစားပြီးနောက် ဘတ်စ်ကားဖြင့် ကျောင်းသွားသည်။ ကမ္ဘာပတ်ခရီးသွားချင်သောကြောင့် အင်္ဂလိပ်စာလေ့လာရတာကို နှစ်သက်သည်။"
      },
      examples:[
        {en:"Maya gets up at six o'clock.",mm:"Maya က ခြောက်နာရီမှာ အိပ်ရာထတယ်။"},
        {en:"She goes to school by bus.",mm:"သူမ ဘတ်စ်ကားနဲ့ ကျောင်းသွားတယ်။"}
      ],
      mistakes:[
        {wrong:"Reading every word without understanding the main idea.",right:"Read for the main idea first.",why:"စာပိုဒ်ရဲ့ အဓိကအကြောင်းအရာကို အရင်နားလည်ဖို့ အရေးကြီးပါတယ်။"}
      ],
      practice:[
        {q:"Where does Maya live?",a:"In a small town.",options:["In a big city.","In a small town.","In a village."],explain:"စာပိုဒ်အစမှာ Maya lives in a small town လို့ ဖော်ပြထားပါတယ်။"},
        {q:"Why does Maya learn English?",a:"Because she wants to travel around the world.",options:["Because she wants to cook.","Because she wants to travel around the world.","Because she wants to sleep."],explain:"သူမ ကမ္ဘာပတ်ခရီးသွားချင်လို့ အင်္ဂလိပ်စာလေ့လာတာပါ။"}
      ]
    },
    {
      id:"ele-r-02",
      level:"elementary",
      subject:"reading",
      title:"Writing a Daily Routine",
      description:"နေ့စဉ်လုပ်ဆောင်မှုများအကြောင်း စာပိုဒ်ရေးသားခြင်း",
      objectives:["နေ့စဉ်လုပ်ဆောင်မှုများကို ဝါကျဖြင့်ရေးရန်","စာပိုဒ်တစ်ပိုဒ် တည်ဆောက်ရန်"],
      explanation:"နေ့စဉ်လုပ်ဆောင်မှုအကြောင်း ရေးတဲ့အခါ Present Simple ကို အသုံးများပါတယ်။ အချိန်အစဉ်လိုက်ရေးပြီး First, Then, After that စတဲ့ စကားလုံးတွေကို သုံးနိုင်ပါတယ်။",
      formula:"Introduction + Morning activities + Afternoon activities + Evening activities",
      steps:[
        "ပထမဆုံး ကိုယ့်အကြောင်း မိတ်ဆက်ပါ။",
        "မနက်ခင်းလုပ်ဆောင်မှုတွေကို Present Simple နဲ့ ရေးပါ။",
        "နေ့လယ်ပိုင်းလုပ်ဆောင်မှုတွေကို ဆက်ရေးပါ။",
        "ညနေပိုင်းနဲ့ အိပ်ရာဝင်ချိန်ကို ရေးပါ။",
        "အချိန်ဖော်ပြရာမှာ at 6 o'clock, in the morning စတာတွေ သုံးပါ။",
        "He/She အကြောင်းရေးရင် verb မှာ s/es ထည့်ဖို့ သတိပြုပါ။"
      ],
      examples:[
        {en:"I wake up at six every morning.",mm:"မနက်တိုင်း ခြောက်နာရီမှာ အိပ်ရာထတယ်။"},
        {en:"I go to work at eight.",mm:"ရှစ်နာရီမှာ အလုပ်သွားတယ်။"},
        {en:"In the evening, I read a book.",mm:"ညနေပိုင်းမှာ စာအုပ်ဖတ်တယ်။"}
      ],
      mistakes:[
        {wrong:"I wakes up at six.",right:"I wake up at six.",why:"I နဲ့ဆို wake ကို သုံးပြီး wakes မသုံးပါဘူး။"}
      ],
      practice:[
        {q:"မနက်တိုင်း ခုနစ်နာရီမှာ အိပ်ရာထတယ်။",a:"I wake up at seven every morning.",options:["I wakes up at seven every morning.","I wake up at seven every morning.","I waking up at seven every morning."],explain:"I နဲ့ Present Simple မှာ wake ကို သုံးပါတယ်။"}
      ]
    },
    {
      id:"ele-l-01",
      level:"elementary",
      subject:"listening",
      title:"Understanding Everyday Questions",
      description:"နေ့စဉ်သုံး မေးခွန်းများနှင့် အဖြေများကို နားလည်ခြင်း",
      objectives:["ရိုးရှင်းသော မေးခွန်းများ နားလည်ရန်","သင့်တော်သော အဖြေများ ပြန်ပြောနိုင်ရန်"],
      explanation:"နေ့စဉ်စကားပြောရာမှာ မေးခွန်းတစ်ခုလုံးကို နားလည်ဖို့ အဓိကစကားလုံးတွေကို နားထောင်ပါ။",
      formula:"Listen for: Who / What / Where / When / Why / How",
      steps:[
        "What do you do? = ဘာအလုပ်လုပ်လဲ။",
        "Where do you live? = ဘယ်မှာနေသလဲ။",
        "When do you start work? = ဘယ်အချိန် အလုပ်စသလဲ။",
        "Why are you learning English? = ဘာကြောင့် အင်္ဂလိပ်စာလေ့လာနေတာလဲ။",
        "How do you go to work? = အလုပ်ကို ဘယ်လိုသွားသလဲ။",
        "မေးခွန်းထဲက Question word ကို အရင်သိအောင် နားထောင်ပါ။",
        "အဖြေကို မေးခွန်းနဲ့ ကိုက်ညီအောင် ပြန်ဖြေပါ။"
      ],
      examples:[
        {en:"Where do you live? — I live in Bangkok.",mm:"ဘယ်မှာနေသလဲ။ — ဘန်ကောက်မှာ နေပါတယ်။"},
        {en:"How do you go to work? — I go by bus.",mm:"အလုပ်ကို ဘယ်လိုသွားသလဲ။ — ဘတ်စ်ကားနဲ့ သွားပါတယ်။"}
      ],
      mistakes:[
        {wrong:"Where do you live? — I am twenty.",right:"Where do you live? — I live in Bangkok.",why:"Where က နေရာကို မေးတာဖြစ်လို့ နေရာနဲ့ ဖြေရပါတယ်။"}
      ],
      practice:[
        {q:"မေးခွန်း 'When do you wake up?' က ဘာကို မေးတာလဲ။",a:"အိပ်ရာထချိန်",options:["နေရာ","အိပ်ရာထချိန်","အကြောင်းပြချက်"],explain:"When ဆိုတာ အချိန်ကို မေးတာပါ။"}
      ]
    },
    {
      id:"ele-l-02",
      level:"elementary",
      subject:"listening",
      title:"Making Plans & Invitations",
      description:"အစီအစဉ်များနှင့် ဖိတ်ခေါ်မှုများ ပြောဆိုခြင်း",
      objectives:["အစီအစဉ်တစ်ခု ပြောနိုင်ရန်","ဖိတ်ခေါ်မှုကို လက်ခံ/ငြင်းဆိုနိုင်ရန်"],
      explanation:"သူငယ်ချင်းတွေနဲ့ တွေ့ဆုံဖို့၊ အပြင်သွားဖို့ စီစဉ်တဲ့အခါ အသုံးပြုတဲ့ စကားပြောပုံတွေကို လေ့လာပါမယ်။",
      formula:"Would you like to + verb?\nLet's + base verb.\nHow about + verb-ing?",
      steps:[
        "Would you like to join us? = ကျွန်တော်တို့နဲ့ လိုက်ခဲ့ချင်လား။",
        "Let's go shopping. = ဈေးဝယ်သွားကြရအောင်။",
        "How about watching a movie? = ရုပ်ရှင်ကြည့်ရင် ဘယ်လိုလဲ။",
        "That sounds great! = ကောင်းသားပဲ။",
        "Sorry, I can't. = စိတ်မကောင်းပါဘူး၊ မလိုက်နိုင်ဘူး။",
        "What time shall we meet? = ဘယ်အချိန် တွေ့ကြမလဲ။"
      ],
      examples:[
        {en:"A: Would you like to have dinner? B: Yes, I'd love to.",mm:"A: ညစာအတူစားချင်လား။ B: ဟုတ်ကဲ့၊ စားချင်ပါတယ်။"},
        {en:"A: Let's go tomorrow. B: Sounds good!",mm:"A: မနက်ဖြန် သွားကြရအောင်။ B: ကောင်းသားပဲ။"}
      ],
      mistakes:[
        {wrong:"How about watch a movie?",right:"How about watching a movie?",why:"How about နောက်မှာ verb-ing ပုံစံကို သုံးပါတယ်။"}
      ],
      practice:[
        {q:"ရုပ်ရှင်ကြည့်ရင် ဘယ်လိုလဲ။",a:"How about watching a movie?",options:["How about watch a movie?","How about watching a movie?","How about to watch a movie?"],explain:"How about နောက်မှာ watching လို verb-ing ပုံစံ သုံးပါတယ်။"}
      ]
    },
    {
      id:"int-g-01",
      level:"intermediate",
      subject:"grammar",
      title:"Present Perfect Tense",
      description:"အတိတ်က စတင်ခဲ့ပြီး လက်ရှိနဲ့ ဆက်စပ်နေသော အတွေ့အကြုံနှင့် လုပ်ဆောင်မှုများ",
      objectives:["Present Perfect ပုံစံတည်ဆောက်ရန်","Past Simple နဲ့ ကွာခြားချက် နားလည်ရန်","အတွေ့အကြုံများ ဖော်ပြရန်"],
      explanation:"Present Perfect ကို အတိတ်မှာ ဖြစ်ခဲ့ပေမဲ့ လက်ရှိအချိန်နဲ့ ဆက်စပ်မှုရှိတဲ့ အတွေ့အကြုံ၊ ရလဒ်၊ အခုထိ ဆက်ဖြစ်နေတဲ့ အခြေအနေတွေမှာ သုံးပါတယ်။",
      formula:"Positive: Subject + have/has + V3.\nNegative: Subject + have/has + not + V3.\nQuestion: Have/Has + subject + V3?",
      steps:[
        "I/You/We/They နဲ့ have ကို သုံးပါ။",
        "He/She/It နဲ့ has ကို သုံးပါ။",
        "V3 ဆိုတာ Past Participle ဖြစ်ပါတယ်။ ဥပမာ: go → gone, eat → eaten, see → seen။",
        "Positive: I have finished my homework. = အိမ်စာပြီးသွားပြီ။",
        "Negative: I haven't finished my homework. = အိမ်စာ မပြီးသေးဘူး။",
        "Question: Have you finished your homework? = အိမ်စာပြီးပြီလား။",
        "Ever ကို ဘဝအတွေ့အကြုံ မေးရာမှာ သုံးနိုင်ပါတယ်။",
        "Never ကို တစ်ခါမှ မဖြစ်ဖူးတာ ဖော်ပြရာမှာ သုံးပါတယ်။",
        "Already = ပြီးနှင့်ပြီးပြီ၊ Yet = မပြီးသေး/ပြီးပြီလား၊ Just = ခုလေးတင်။",
        "အတိတ်က အချိန်တိတိကျကျ ဖော်ပြရင် Past Simple ကို ပိုသုံးပါတယ်။"
      ],
      examples:[
        {en:"She has visited Singapore.",mm:"သူမ စင်ကာပူကို သွားဖူးတယ်။"},
        {en:"I have never eaten sushi.",mm:"ဆူရှီ တစ်ခါမှ မစားဖူးဘူး။"},
        {en:"Have you ever seen snow?",mm:"နှင်းကို မြင်ဖူးလား။"},
        {en:"He has just arrived.",mm:"သူ အခုလေးတင် ရောက်လာပြီ။"}
      ],
      mistakes:[
        {wrong:"I have went there.",right:"I have gone there.",why:"Have နောက်မှာ V2 မဟုတ်ဘဲ V3 သုံးရပါတယ်။"},
        {wrong:"She have finished.",right:"She has finished.",why:"She နဲ့ has ကို သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"She ____ finished her work.",a:"has",options:["have","has","having"],explain:"She နဲ့ Present Perfect မှာ has သုံးပါတယ်။"},
        {q:"I have ____ my breakfast.",a:"eaten",options:["eat","ate","eaten"],explain:"Have နောက်မှာ eat ရဲ့ V3 ဖြစ်တဲ့ eaten သုံးပါတယ်။"}
      ]
    },
    {
      id:"int-g-02",
      level:"intermediate",
      subject:"grammar",
      title:"Past Continuous Tense",
      description:"အတိတ်အချိန်တစ်ခုတွင် လုပ်ဆောင်နေဆဲဖြစ်သော အရာများ",
      objectives:["Past Continuous ပုံစံတည်ဆောက်ရန်","Past Simple နဲ့ တွဲသုံးတတ်ရန်"],
      explanation:"Past Continuous ကို အတိတ်က သတ်မှတ်ထားတဲ့အချိန်တစ်ခုမှာ လုပ်ဆောင်နေဆဲဖြစ်တဲ့ အရာကို ဖော်ပြရာမှာ သုံးပါတယ်။",
      formula:"Positive: Subject + was/were + V-ing.\nNegative: Subject + was/were + not + V-ing.\nQuestion: Was/Were + subject + V-ing?",
      steps:[
        "I/He/She/It နဲ့ was ကို သုံးပါ။",
        "You/We/They နဲ့ were ကို သုံးပါ။",
        "I was studying at 8 p.m. = ည ၈ နာရီမှာ စာလေ့လာနေခဲ့တယ်။",
        "She wasn't sleeping. = သူမ အိပ်မနေခဲ့ဘူး။",
        "Were they playing football? = သူတို့ ဘောလုံးကစားနေခဲ့ကြလား။",
        "အတိတ်မှာ လုပ်ဆောင်နေစဉ် အခြားဖြစ်ရပ်တစ်ခု ဖြစ်လာရင် Past Continuous + when + Past Simple ကို သုံးနိုင်ပါတယ်။",
        "I was cooking when he called. = သူဖုန်းဆက်တဲ့အချိန် ကျွန်တော် ချက်ပြုတ်နေခဲ့တယ်။",
        "While ကို လုပ်ဆောင်မှုနှစ်ခု တစ်ချိန်တည်း ဖြစ်နေတဲ့အခါ သုံးနိုင်ပါတယ်။"
      ],
      examples:[
        {en:"They were watching TV at 9 p.m.",mm:"ည ၉ နာရီမှာ သူတို့ တီဗီကြည့်နေခဲ့ကြတယ်။"},
        {en:"I was walking when it started to rain.",mm:"မိုးစရွာတဲ့အချိန် ကျွန်တော် လမ်းလျှောက်နေခဲ့တယ်။"}
      ],
      mistakes:[
        {wrong:"I were sleeping.",right:"I was sleeping.",why:"I နဲ့ was ကို သုံးရပါတယ်။"},
        {wrong:"She was cook dinner.",right:"She was cooking dinner.",why:"Was နောက်မှာ verb-ing သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"They ____ playing football.",a:"were",options:["was","were","are"],explain:"They နဲ့ Past Continuous မှာ were သုံးပါတယ်။"},
        {q:"I was ____ when you called.",a:"sleeping",options:["sleep","slept","sleeping"],explain:"Was နောက်မှာ sleeping လို V-ing သုံးရပါတယ်။"}
      ]
    },
    {
      id:"int-g-03",
      level:"intermediate",
      subject:"grammar",
      title:"First & Second Conditional",
      description:"ဖြစ်နိုင်သော အခြေအနေများနှင့် စိတ်ကူးယဉ်အခြေအနေများ",
      objectives:["First Conditional တည်ဆောက်ရန်","Second Conditional တည်ဆောက်ရန်","အခြေအနေနှင့် ရလဒ် ဆက်စပ်ပြောရန်"],
      explanation:"Conditional sentences တွေမှာ အခြေအနေတစ်ခုနဲ့ အဲဒီအခြေအနေကြောင့် ဖြစ်လာနိုင်တဲ့ ရလဒ်ကို ဖော်ပြပါတယ်။",
      formula:"First: If + Present Simple, will + base verb.\nSecond: If + Past Simple, would + base verb.",
      steps:[
        "First Conditional ကို အနာဂတ်မှာ တကယ်ဖြစ်နိုင်တဲ့ အခြေအနေတွေအတွက် သုံးပါတယ်။",
        "If it rains, I will stay home. = မိုးရွာရင် အိမ်မှာနေမယ်။",
        "If you study, you will improve. = စာလေ့လာရင် တိုးတက်လာမယ်။",
        "Second Conditional ကို စိတ်ကူးယဉ်ခြင်း သို့မဟုတ် လက်ရှိမှာ မဖြစ်နိုင်သေးတဲ့ အခြေအနေတွေအတွက် သုံးပါတယ်။",
        "If I had money, I would travel. = ငွေရှိရင် ခရီးသွားမယ်။",
        "If I were you, I would apologize. = မင်းနေရာမှာဆို တောင်းပန်မယ်။",
        "If clause ကို အရင်ရေးရင် comma သုံးပါ။",
        "First Conditional ရဲ့ If clause ထဲမှာ အနာဂတ်အဓိပ္ပာယ်ဖြစ်ပေမဲ့ will ကို ပုံမှန်မသုံးပါဘူး။"
      ],
      examples:[
        {en:"If she calls me, I will answer.",mm:"သူမ ဖုန်းဆက်ရင် ကျွန်တော် ဖြေမယ်။"},
        {en:"If I lived near the beach, I would swim every day.",mm:"ကမ်းခြေအနီးမှာ နေခဲ့ရင် နေ့တိုင်း ရေကူးမယ်။"}
      ],
      mistakes:[
        {wrong:"If it will rain, I will stay home.",right:"If it rains, I will stay home.",why:"First Conditional မှာ If clause ထဲ Present Simple သုံးပါတယ်။"},
        {wrong:"If I have money, I would travel.",right:"If I had money, I would travel.",why:"Second Conditional မှာ If clause ထဲ Past Simple သုံးပါတယ်။"}
      ],
      practice:[
        {q:"If you study hard, you ____ pass.",a:"will",options:["will","would","are"],explain:"ဖြစ်နိုင်တဲ့ အနာဂတ်အခြေအနေဖြစ်လို့ First Conditional သုံးပါတယ်။"},
        {q:"If I ____ rich, I would buy a house.",a:"were",options:["am","was/were","will be"],explain:"Second Conditional မှာ be ရဲ့ past form ကို သုံးပါတယ်။"}
      ]
    },
    {
      id:"int-g-04",
      level:"intermediate",
      subject:"grammar",
      title:"Passive Voice",
      description:"လုပ်ဆောင်သူထက် လုပ်ဆောင်ခံရသည့်အရာကို အလေးပေးဖော်ပြခြင်း",
      objectives:["Active နဲ့ Passive ကွာခြားချက် နားလည်ရန်","Passive ဝါကျတည်ဆောက်ရန်","Tense အလိုက် be verb ပြောင်းလဲရန်"],
      explanation:"Active Voice မှာ subject က အလုပ်လုပ်သူဖြစ်ပါတယ်။ Passive Voice မှာတော့ အလုပ်လုပ်ခံရတဲ့အရာကို subject နေရာမှာထားပြီး ဖော်ပြပါတယ်။",
      formula:"Active: Subject + Verb + Object.\nPassive: Object + be + V3 (+ by + doer).",
      steps:[
        "Active: The chef cooks the meal. = စားဖိုမှူးက အစားအစာချက်တယ်။",
        "Passive: The meal is cooked by the chef. = အစားအစာကို စားဖိုမှူးက ချက်တယ်။",
        "Present Simple Passive: am/is/are + V3။",
        "Past Simple Passive: was/were + V3။",
        "Future Passive: will be + V3။",
        "Present Continuous Passive: am/is/are being + V3။",
        "လုပ်ဆောင်သူကို မသိရင် သို့မဟုတ် မလိုအပ်ရင် by + doer ကို ချန်ထားနိုင်ပါတယ်။",
        "The window was broken. = ပြတင်းပေါက် ကွဲသွားခဲ့တယ်။"
      ],
      examples:[
        {en:"English is spoken in many countries.",mm:"နိုင်ငံများစွာမှာ အင်္ဂလိပ်စကား ပြောကြတယ်။"},
        {en:"The bridge was built in 2010.",mm:"တံတားကို ၂၀၁၀ ခုနှစ်မှာ တည်ဆောက်ခဲ့တယ်။"},
        {en:"The work will be finished tomorrow.",mm:"အလုပ်ကို မနက်ဖြန် အပြီးသတ်မယ်။"}
      ],
      mistakes:[
        {wrong:"The room cleaned every day.",right:"The room is cleaned every day.",why:"Present Simple Passive မှာ be verb လိုအပ်ပါတယ်။"},
        {wrong:"The letter was wrote.",right:"The letter was written.",why:"Passive မှာ V3 ကို သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"The cake ____ made by my mother.",a:"was",options:["were","was","is being"],explain:"Past Simple Passive ဖြစ်လို့ was + V3 ကို သုံးပါတယ်။"},
        {q:"English ____ spoken here.",a:"is",options:["are","is","be"],explain:"English ကို singular subject အဖြစ်ယူပြီး is spoken သုံးပါတယ်။"}
      ]
    }    ,
    {
      id:"int-g-05",
      level:"intermediate",
      subject:"grammar",
      title:"Relative Clauses",
      description:"Who, Which, That, Where တို့ဖြင့် ဝါကျများကို ပိုမိုပြည့်စုံစွာ ဆက်စပ်ခြင်း",
      objectives:["Relative pronouns အသုံးပြုရန်","လူ၊ အရာဝတ္ထု၊ နေရာများကို အသေးစိတ်ဖော်ပြရန်"],
      explanation:"Relative clauses က နာမ်တစ်ခုအကြောင်း ထပ်မံရှင်းပြပေးတဲ့ ဝါကျခွဲတွေ ဖြစ်ပါတယ်။",
      formula:"Who = people\nWhich = things\nThat = people/things\nWhere = places",
      steps:[
        "The man who lives here is my uncle. = ဒီမှာနေတဲ့လူက ကျွန်တော့်ဦးလေးပါ။",
        "The book which I bought is interesting. = ကျွန်တော်ဝယ်ခဲ့တဲ့စာအုပ်က စိတ်ဝင်စားစရာကောင်းတယ်။",
        "The phone that I use is new. = ကျွန်တော်သုံးတဲ့ဖုန်းက အသစ်ပါ။",
        "This is the school where I studied. = ဒါက ကျွန်တော်ပညာသင်ခဲ့တဲ့ကျောင်းပါ။",
        "Who ကို လူအကြောင်းရှင်းပြရာမှာ သုံးပါတယ်။",
        "Which ကို အရာဝတ္ထုအကြောင်းရှင်းပြရာမှာ သုံးပါတယ်။",
        "That ကို လူနဲ့ အရာဝတ္ထု နှစ်မျိုးလုံးအတွက် သုံးနိုင်ပါတယ်။",
        "Where ကို နေရာအကြောင်းရှင်းပြရာမှာ သုံးပါတယ်။"
      ],
      examples:[
        {en:"I know a woman who speaks five languages.",mm:"ဘာသာစကားငါးမျိုးပြောတတ်တဲ့ အမျိုးသမီးတစ်ယောက်ကို ကျွန်တော်သိတယ်။"},
        {en:"This is the restaurant where we met.",mm:"ဒါက ကျွန်တော်တို့ တွေ့ခဲ့တဲ့စားသောက်ဆိုင်ပါ။"}
      ],
      mistakes:[
        {wrong:"The girl which lives here is kind.",right:"The girl who lives here is kind.",why:"လူအကြောင်းဆို who ကို သုံးတာ ပိုသင့်တော်ပါတယ်။"}
      ],
      practice:[
        {q:"The boy ____ is running is my brother.",a:"who",options:["which","who","where"],explain:"လူတစ်ယောက်အကြောင်း ဖော်ပြတာဖြစ်လို့ who သုံးပါတယ်။"}
      ]
    },
    {
      id:"int-v-01",
      level:"intermediate",
      subject:"vocabulary",
      title:"Education & Academic Vocabulary",
      description:"ပညာရေးနှင့် သင်ကြားရေးဆိုင်ရာ ဝေါဟာရများ",
      objectives:["ပညာရေးဆိုင်ရာ ဝေါဟာရများ သိရှိရန်","ပညာရေးအကြောင်း ဆွေးနွေးနိုင်ရန်"],
      explanation:"Academic vocabulary တွေဟာ ကျောင်း၊ တက္ကသိုလ်၊ စာမေးပွဲနဲ့ သုတေသနလုပ်ငန်းတွေမှာ အသုံးများပါတယ်။",
      formula:"Learn the word → Understand its meaning → Use it in a sentence",
      steps:[
        "Assignment = လုပ်ငန်းတာဝန် / အိမ်စာ",
        "Research = သုတေသန",
        "Knowledge = အသိပညာ",
        "Skill = ကျွမ်းကျင်မှု",
        "Improve = တိုးတက်စေသည်",
        "Achieve = အောင်မြင်ရရှိသည်",
        "Analyze = ခွဲခြမ်းစိတ်ဖြာသည်",
        "Explain = ရှင်းပြသည်",
        "My goal is to improve my English. = ကျွန်တော့်ရည်မှန်းချက်က အင်္ဂလိပ်စာတိုးတက်ဖို့ပါ။"
      ],
      examples:[
        {en:"Students must complete the assignment.",mm:"ကျောင်းသားတွေ အိမ်စာပြီးအောင် လုပ်ရမယ်။"},
        {en:"Research helps us gain knowledge.",mm:"သုတေသနက အသိပညာရရှိဖို့ ကူညီပေးတယ်။"}
      ],
      mistakes:[
        {wrong:"I want improve my skill.",right:"I want to improve my skill.",why:"Want နောက်မှာ to + verb သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"သုတေသန ဆိုတာ ဘာလဲ။",a:"Research",options:["Knowledge","Research","Assignment"],explain:"Research ဆိုတာ သုတေသန ဖြစ်ပါတယ်။"}
      ]
    },
    {
      id:"int-s-01",
      level:"intermediate",
      subject:"sentence",
      title:"Giving Opinions & Supporting Reasons",
      description:"ကိုယ်ပိုင်အမြင်နှင့် အကြောင်းပြချက်များ ဖော်ပြခြင်း",
      objectives:["ကိုယ်ပိုင်အမြင်ပြောနိုင်ရန်","အကြောင်းပြချက်နှင့် ဥပမာပေးနိုင်ရန်"],
      explanation:"ဆွေးနွေးမှုတွေမှာ ကိုယ့်အမြင်ကို ပြောပြီး ဘာကြောင့် အဲဒီလိုထင်တယ်ဆိုတာ အကြောင်းပြချက်နဲ့ ဥပမာပေးနိုင်ဖို့ လိုပါတယ်။",
      formula:"In my opinion, + idea.\nI believe that + idea.\nThis is because + reason.\nFor example, + example.",
      steps:[
        "In my opinion = ကျွန်တော့်အမြင်အရ",
        "I believe that = ကျွန်တော်ယုံကြည်တာက",
        "I agree with = သဘောတူပါတယ်",
        "I disagree because = သဘောမတူပါဘူး၊ ဘာကြောင့်လဲဆိုတော့",
        "This is because = ဒါက ဘာကြောင့်လဲဆိုတော့",
        "For example = ဥပမာအားဖြင့်",
        "In conclusion = နိဂုံးချုပ်ရရင်",
        "အမြင် → အကြောင်းပြချက် → ဥပမာ → နိဂုံးချုပ် အစဉ်လိုက်ပြောပါ။"
      ],
      examples:[
        {en:"In my opinion, learning English is important because it creates opportunities.",mm:"ကျွန်တော့်အမြင်အရ အင်္ဂလိပ်စာလေ့လာခြင်းက အခွင့်အလမ်းတွေ ဖန်တီးပေးလို့ အရေးကြီးပါတယ်။"},
        {en:"I agree because education helps people improve their lives.",mm:"ပညာရေးက လူတွေရဲ့ဘဝကို တိုးတက်စေလို့ သဘောတူပါတယ်။"}
      ],
      mistakes:[
        {wrong:"In my opinion I am agree.",right:"In my opinion, I agree.",why:"Agree က verb ဖြစ်လို့ am agree လို့ မသုံးပါဘူး။"}
      ],
      practice:[
        {q:"ကျွန်တော့်အမြင်အရ အင်္ဂလိပ်စာက အရေးကြီးတယ်။",a:"In my opinion, English is important.",options:["In my opinion, English is important.","In my opinion English important.","I am opinion English is important."],explain:"In my opinion နောက်မှာ subject + verb ပါတဲ့ ဝါကျလိုက်ပါတယ်။"}
      ]
    },
    {
      id:"int-r-01",
      level:"intermediate",
      subject:"reading",
      title:"Reading for Inference",
      description:"စာပိုဒ်ထဲတွင် တိုက်ရိုက်မဖော်ပြထားသော အဓိပ္ပာယ်ကို ခန့်မှန်းဖတ်ရှုခြင်း",
      objectives:["အဓိပ္ပာယ်ကို အခြေအနေအရ ခန့်မှန်းရန်","စာရေးသူရဲ့ ရည်ရွယ်ချက် နားလည်ရန်"],
      explanation:"Inference ဆိုတာ စာထဲမှာ တိုက်ရိုက်မရေးထားတဲ့ အချက်ကို ပေးထားတဲ့ သက်သေ၊ အခြေအနေ၊ စကားလုံးတွေအပေါ် အခြေခံပြီး ခန့်မှန်းနားလည်ခြင်း ဖြစ်ပါတယ်။",
      formula:"Text clues + What you know = Inference",
      steps:[
        "စာထဲမှာ တိုက်ရိုက်ဖော်ပြထားတဲ့ သက်သေတွေကို ရှာပါ။",
        "အဲဒီသက်သေတွေကို ကိုယ်သိထားတဲ့ အချက်တွေနဲ့ ပေါင်းစပ်ပါ။",
        "သက်သေမရှိဘဲ ကိုယ့်စိတ်ကူးနဲ့ မခန့်မှန်းပါနဲ့။",
        "စာရေးသူရဲ့ ခံစားချက်နဲ့ ရည်ရွယ်ချက်ကို သတိထားဖတ်ပါ။",
        "အဖြေရွေးတဲ့အခါ စာထဲက သက်သေကို ပြန်ရှာပါ။"
      ],
      reading:{
        passage:"When Anna arrived at the station, the platform was empty. She looked at her watch, sighed, and sat down. A few minutes later, she called her brother.",
        translation:"Anna ဘူတာရုံကို ရောက်တဲ့အခါ ပလက်ဖောင်းမှာ လူမရှိဘူး။ သူမ နာရီကိုကြည့်ပြီး သက်ပြင်းချကာ ထိုင်လိုက်တယ်။ မိနစ်အနည်းငယ်ကြာပြီးနောက် အစ်ကို/မောင်ကို ဖုန်းဆက်လိုက်တယ်။"
      },
      examples:[
        {en:"She looked at her watch and sighed.",mm:"သူမ နာရီကြည့်ပြီး သက်ပြင်းချတယ်။"},
        {en:"We can infer that she may be waiting for someone or something.",mm:"သူမ တစ်စုံတစ်ယောက် သို့မဟုတ် တစ်စုံတစ်ရာကို စောင့်နေနိုင်တယ်လို့ ခန့်မှန်းနိုင်ပါတယ်။"}
      ],
      mistakes:[
        {wrong:"Guessing without using details from the text.",right:"Use clues from the passage to support your inference.",why:"Inference မှာ စာထဲက သက်သေတွေကို အခြေခံဖို့ လိုပါတယ်။"}
      ],
      practice:[
        {q:"Anna က နာရီကြည့်ပြီး သက်ပြင်းချတယ်။ ဘာကို ခန့်မှန်းနိုင်သလဲ။",a:"She may be waiting and feeling impatient.",options:["She is cooking.","She may be waiting and feeling impatient.","She is sleeping."],explain:"နာရီကြည့်ပြီး သက်ပြင်းချတာက စောင့်ဆိုင်းနေရပြီး စိတ်မရှည်ဖြစ်နေနိုင်တယ်ဆိုတဲ့ သဲလွန်စပါ။"}
      ]
    },
    {
      id:"int-l-01",
      level:"intermediate",
      subject:"listening",
      title:"Explaining Problems & Solutions",
      description:"ပြဿနာတစ်ခုကို ရှင်းပြပြီး ဖြေရှင်းနည်း အကြံပြုခြင်း",
      objectives:["ပြဿနာကို ရှင်းလင်းစွာ ပြောနိုင်ရန်","ဖြေရှင်းနည်း အကြံပြုနိုင်ရန်"],
      explanation:"လုပ်ငန်းခွင်နဲ့ နေ့စဉ်ဘဝမှာ ပြဿနာတစ်ခုကို ရှင်းပြပြီး ဖြစ်နိုင်တဲ့ ဖြေရှင်းနည်းတွေကို အကြံပြုဖို့ လိုအပ်ပါတယ်။",
      formula:"The problem is + problem.\nOne possible solution is + solution.\nWe should + base verb.",
      steps:[
        "The problem is that... = ပြဿနာကတော့...",
        "One possible solution is... = ဖြစ်နိုင်တဲ့ ဖြေရှင်းနည်းတစ်ခုက...",
        "We could... = ကျွန်တော်တို့ ... လုပ်နိုင်ပါတယ်။",
        "We should... = ကျွန်တော်တို့ ... လုပ်သင့်ပါတယ်။",
        "I suggest that... = ကျွန်တော် အကြံပြုတာက...",
        "The main reason is... = အဓိကအကြောင်းရင်းက...",
        "ပထမဆုံး ပြဿနာကို ရှင်းပြပြီးနောက် ဖြေရှင်းနည်းကို တင်ပြပါ။"
      ],
      examples:[
        {en:"The problem is that the internet is slow.",mm:"ပြဿနာက အင်တာနက်နှေးနေတာပါ။"},
        {en:"One possible solution is to restart the router.",mm:"ဖြစ်နိုင်တဲ့ ဖြေရှင်းနည်းတစ်ခုက router ကို ပြန်စတာပါ။"}
      ],
      mistakes:[
        {wrong:"We should to restart it.",right:"We should restart it.",why:"Should နောက်မှာ to မထည့်ဘဲ verb မူရင်းပုံစံ သုံးပါတယ်။"}
      ],
      practice:[
        {q:"ကျွန်တော်တို့ အနားယူသင့်တယ်။",a:"We should take a break.",options:["We should to take a break.","We should take a break.","We should taking a break."],explain:"Should နောက်မှာ base verb သုံးပါတယ်။"}
      ]
    },
    {
      id:"adv-g-01",
      level:"advanced",
      subject:"grammar",
      title:"Advanced Tense Review & Time Relationships",
      description:"Tense များကို အချိန်ဆက်စပ်မှုအလိုက် မှန်ကန်စွာ ရွေးချယ်အသုံးပြုခြင်း",
      objectives:["Tense များကို နှိုင်းယှဉ်နားလည်ရန်","အချိန်ဆက်စပ်မှုကို ဖော်ပြရန်","ရှုပ်ထွေးသော ဝါကျများ တည်ဆောက်ရန်"],
      explanation:"Advanced အဆင့်မှာ tense တစ်ခုချင်းစီကို သီးခြားမှတ်မိရုံသာမက အဖြစ်အပျက်နှစ်ခုရဲ့ အချိန်ဆက်စပ်မှုအပေါ် မူတည်ပြီး မှန်ကန်တဲ့ tense ကို ရွေးချယ်တတ်ဖို့ လိုပါတယ်။",
      formula:"Past event before another past event: Past Perfect.\nAction continuing until a past time: Past Perfect Continuous.\nAction continuing until now: Present Perfect Continuous.",
      steps:[
        "Past Perfect: had + V3။ အတိတ်ဖြစ်ရပ်တစ်ခုမတိုင်မီ ပြီးဆုံးခဲ့တဲ့ အလုပ်ကို ဖော်ပြပါတယ်။",
        "She had left before I arrived. = ကျွန်တော်မရောက်ခင် သူမ ထွက်သွားခဲ့ပြီ။",
        "Past Perfect Continuous: had been + V-ing။ အတိတ်အချိန်တစ်ခုအထိ ဆက်လုပ်နေခဲ့တာကို ဖော်ပြပါတယ်။",
        "He had been working for three hours before lunch. = နေ့လယ်စာမစားခင် သုံးနာရီကြာ အလုပ်လုပ်နေခဲ့တယ်။",
        "Present Perfect Continuous: have/has been + V-ing။ အတိတ်ကစပြီး ယခုအချိန်အထိ ဆက်လုပ်နေမှုကို ဖော်ပြပါတယ်။",
        "I have been studying English for two years. = အင်္ဂလိပ်စာကို နှစ်နှစ်ကြာ လေ့လာနေပါတယ်။",
        "For ကို ကြာချိန်နဲ့၊ Since ကို စတင်ချိန်နဲ့ သုံးပါတယ်။"
      ],
      examples:[
        {en:"By the time we arrived, the movie had started.",mm:"ကျွန်တော်တို့ရောက်တဲ့အချိန်မှာ ရုပ်ရှင်စပြီးနေပြီ။"},
        {en:"She has been learning English since 2022.",mm:"သူမ ၂၀၂၂ ခုနှစ်ကတည်းက အင်္ဂလိပ်စာလေ့လာနေပါတယ်။"}
      ],
      mistakes:[
        {wrong:"I have been study for two years.",right:"I have been studying for two years.",why:"Perfect Continuous မှာ been နောက် V-ing သုံးရပါတယ်။"}
      ],
      practice:[
        {q:"By the time I arrived, they ____ left.",a:"had",options:["have","had","has"],explain:"အတိတ်ဖြစ်ရပ်တစ်ခုမတိုင်မီ ပြီးဆုံးခဲ့တာဖြစ်လို့ Past Perfect သုံးပါတယ်။"},
        {q:"She has been ____ English since 2020.",a:"studying",options:["study","studied","studying"],explain:"Has been နောက်မှာ V-ing သုံးပါတယ်။"}
      ]
    },
    {
      id:"adv-g-02",
      level:"advanced",
      subject:"grammar",
      title:"Reported Speech",
      description:"တစ်စုံတစ်ယောက်ပြောခဲ့သော စကားကို ပြန်လည်ဖော်ပြခြင်း",
      objectives:["Direct နဲ့ Reported Speech ကွာခြားချက် နားလည်ရန်","Tense ပြောင်းလဲပုံ သိရှိရန်","မေးခွန်းများကို ပြန်လည်ဖော်ပြရန်"],
      explanation:"Reported Speech မှာ တစ်စုံတစ်ယောက်ရဲ့ ပြောစကားကို quotation mark မသုံးဘဲ ပြန်လည်ဖော်ပြပါတယ်။ Reporting verb က past ဖြစ်တဲ့အခါ tense နောက်ဆုတ်ပြောင်းလဲတတ်ပါတယ်။",
      formula:"Direct: He said, 'I am tired.'\nReported: He said (that) he was tired.",
      steps:[
        "Present Simple → Past Simple။",
        "Present Continuous → Past Continuous။",
        "Past Simple → Past Perfect (အခြေအနေအရ)။",
        "Will → Would။",
        "Can → Could။",
        "May → Might။",
        "Pronoun နဲ့ အချိန်/နေရာ စကားလုံးတွေကို အခြေအနေအလိုက် ပြောင်းပါ။",
        "Direct: She said, 'I will come.'",
        "Reported: She said that she would come.",
        "Yes/No question ကို if/whether နဲ့ ပြန်ဖော်ပြနိုင်ပါတယ်။",
        "Reported question မှာ statement word order ကို သုံးပါ။"
      ],
      examples:[
        {en:"He said, 'I am busy.' → He said that he was busy.",mm:"သူက အလုပ်များနေတယ်လို့ ပြောခဲ့တယ်။"},
        {en:"She asked, 'Do you like coffee?' → She asked if I liked coffee.",mm:"ကော်ဖီကြိုက်လားလို့ သူမ မေးခဲ့တယ်။"}
      ],
      mistakes:[
        {wrong:"He said that he is tired. (when backshift is needed)",right:"He said that he was tired.",why:"Reporting verb က past ဖြစ်တဲ့အခါ ပုံမှန်အားဖြင့် tense နောက်ဆုတ်ပြောင်းပါတယ်။ အမှန်တရားအမြဲမှန်နေဆဲဆိုရင် မပြောင်းဘဲထားနိုင်တဲ့အခြေအနေတွေလည်း ရှိပါတယ်။"}
      ],
      practice:[
        {q:"She said, 'I am happy.' → She said that she ____ happy.",a:"was",options:["is","was","were"],explain:"Am ကို reported speech မှာ was ပြောင်းပါတယ်။"}
      ]
    },
    {
      id:"adv-v-01",
      level:"advanced",
      subject:"vocabulary",
      title:"Collocations & Natural English",
      description:"စကားလုံးများကို သဘာဝကျကျ တွဲဖက်အသုံးပြုခြင်း",
      objectives:["Collocation များ သိရှိရန်","သဘာဝကျသော အင်္ဂလိပ်စကားအသုံးအနှုန်း ရရှိရန်"],
      explanation:"Collocation ဆိုတာ အင်္ဂလိပ်ဘာသာစကားမှာ သဘာဝကျကျ အတူတွဲသုံးလေ့ရှိတဲ့ စကားလုံးအတွဲတွေ ဖြစ်ပါတယ်။ စကားလုံးတစ်လုံးချင်း ဘာသာပြန်တာထက် တွဲဖက်ပုံကို မှတ်သားပါ။",
      formula:"Verb + Noun\nAdjective + Noun\nAdverb + Adjective",
      steps:[
        "Make a decision = ဆုံးဖြတ်ချက်ချသည်။",
        "Do homework = အိမ်စာလုပ်သည်။",
        "Take a break = ခဏနားသည်။",
        "Pay attention = အာရုံစိုက်သည်။",
        "Heavy rain = မိုးသည်းထန်စွာရွာခြင်း။",
        "Strong coffee = ကော်ဖီပြင်းပြင်း။",
        "Highly recommended = အထူးအကြံပြုထားသည်။",
        "Deeply concerned = အလွန်စိုးရိမ်နေသည်။",
        "စကားလုံးတစ်လုံးတည်းမဟုတ်ဘဲ collocation အစုလိုက် မှတ်သားပါ။"
      ],
      examples:[
        {en:"We need to make a decision.",mm:"ကျွန်တော်တို့ ဆုံးဖြတ်ချက်ချဖို့ လိုတယ်။"},
        {en:"Please pay attention to the instructions.",mm:"ကျေးဇူးပြုပြီး ညွှန်ကြားချက်တွေကို အာရုံစိုက်ပါ။"},
        {en:"Let's take a short break.",mm:"ခဏလောက် နားကြရအောင်။"}
      ],
      mistakes:[
        {wrong:"Do a decision.",right:"Make a decision.",why:"Decision နဲ့ သဘာဝကျကျ တွဲသုံးတာ make ဖြစ်ပါတယ်။"}
      ],
      practice:[
        {q:"Make a ____.",a:"decision",options:["homework","decision","attention"],explain:"Make a decision ဆိုတာ ဆုံးဖြတ်ချက်ချသည်လို့ အဓိပ္ပာယ်ရပါတယ်။"}
      ]
    },
    {
      id:"adv-s-01",
      level:"advanced",
      subject:"sentence",
      title:"Complex Sentences & Clause Control",
      description:"Dependent နှင့် Independent Clauses များကို ပေါင်းစပ်တည်ဆောက်ခြင်း",
      objectives:["Clause အမျိုးအစားများ ခွဲခြားရန်","Complex sentence တည်ဆောက်ရန်","အဓိပ္ပာယ်ဆက်စပ်မှု မှန်ကန်စေရန်"],
      explanation:"Independent clause တစ်ခုဟာ တစ်ကြောင်းတည်းနဲ့ အဓိပ္ပာယ်ပြည့်စုံပါတယ်။ Dependent clause ကတော့ တစ်ခုတည်းနဲ့ အဓိပ္ပာယ်မပြည့်စုံဘဲ အခြား clause တစ်ခုကို လိုအပ်ပါတယ်။",
      formula:"Independent clause + subordinating conjunction + dependent clause.",
      steps:[
        "Although = သော်လည်း။ ဆန့်ကျင်ဘက်အဓိပ္ပာယ်ကို ဆက်ပါတယ်။",
        "Although it was raining, we went out. = မိုးရွာနေပေမဲ့ အပြင်ထွက်ခဲ့တယ်။",
        "Because = အကြောင်းပြချက်။",
        "We stayed inside because it was cold. = အေးလို့ အိမ်ထဲမှာနေခဲ့တယ်။",
        "Unless = မဟုတ်လျှင် / မလုပ်လျှင်။",
        "Unless you hurry, you will miss the bus. = မြန်မြန်မလုပ်ရင် ဘတ်စ်ကားမမီဘူး။",
        "Even though = ... ပေမဲ့။",
        "Even though he was tired, he continued working. = ပင်ပန်းနေပေမဲ့ ဆက်အလုပ်လုပ်ခဲ့တယ်။",
        "Dependent clause ကို အရင်ထားရင် comma သုံးပြီး independent clause ကို နောက်မှာထားနိုင်ပါတယ်။"
      ],
      examples:[
        {en:"Although she was nervous, she gave a great presentation.",mm:"စိတ်လှုပ်ရှားနေပေမဲ့ သူမ တင်ပြမှုကောင်းကောင်း လုပ်နိုင်ခဲ့တယ်။"},
        {en:"You won't improve unless you practice regularly.",mm:"ပုံမှန်လေ့ကျင့်မှသာ တိုးတက်လာမယ်။"}
      ],
      mistakes:[
        {wrong:"Although it was raining, but we went out.",right:"Although it was raining, we went out.",why:"Although နဲ့ but ကို ဒီပုံစံတစ်ခုတည်းမှာ ပုံမှန်အားဖြင့် တွဲမသုံးပါဘူး။"}
      ],
      practice:[
        {q:"____ he was tired, he finished the work.",a:"Although",options:["Because","Although","Unless"],explain:"ပင်ပန်းပေမဲ့ အလုပ်ပြီးအောင်လုပ်ခဲ့တယ်ဆိုတဲ့ ဆန့်ကျင်ဘက်အဓိပ္ပာယ်ဖြစ်လို့ Although သုံးပါတယ်။"}
      ]
    },
    {
      id:"adv-r-01",
      level:"advanced",
      subject:"reading",
      title:"Critical Reading & Author's Purpose",
      description:"စာရေးသူ၏ ရည်ရွယ်ချက်၊ အမြင်နှင့် အထောက်အထားများကို ခွဲခြမ်းစိတ်ဖြာခြင်း",
      objectives:["စာရေးသူရဲ့ ရည်ရွယ်ချက် ခွဲခြားရန်","Fact နဲ့ Opinion ခွဲခြားရန်","အထောက်အထားကို အကဲဖြတ်ရန်"],
      explanation:"Advanced reading မှာ စာကိုဖတ်ပြီး အချက်အလက်ကို နားလည်ရုံသာမက စာရေးသူက ဘာကြောင့်ရေးထားသလဲ၊ ဘယ်အမြင်ကို တင်ပြထားသလဲ၊ အထောက်အထားက ခိုင်လုံသလားဆိုတာပါ စဉ်းစားရပါတယ်။",
      formula:"Identify purpose → Find the claim → Evaluate evidence → Draw a conclusion",
      steps:[
        "Inform = သတင်းအချက်အလက်ပေးရန်။",
        "Persuade = ယုံကြည်လာအောင် စည်းရုံးရန်။",
        "Entertain = ဖျော်ဖြေရန်။",
        "Fact ဆိုတာ စစ်ဆေးအတည်ပြုနိုင်တဲ့ အချက်ဖြစ်ပါတယ်။",
        "Opinion ဆိုတာ ကိုယ်ပိုင်အမြင် သို့မဟုတ် ယုံကြည်ချက် ဖြစ်ပါတယ်။",
        "Claim ဆိုတာ စာရေးသူ တင်ပြထားတဲ့ အဓိကအဆို ဖြစ်ပါတယ်။",
        "Evidence ဆိုတာ အဆိုကို ထောက်ခံပေးတဲ့ အထောက်အထား ဖြစ်ပါတယ်။",
        "အထောက်အထားက အဆိုနဲ့ ကိုက်ညီသလား စစ်ဆေးပါ။",
        "စာရေးသူရဲ့ ဘက်လိုက်မှု ရှိနိုင်သလား စဉ်းစားပါ။"
      ],
      reading:{
        passage:"Many people believe that public libraries are no longer necessary because information is available online. However, libraries provide more than books and internet access. They offer quiet study spaces, community programs, and support for people who cannot afford digital devices. For these reasons, public libraries continue to play an important role in society.",
        translation:"အချက်အလက်တွေ အွန်လိုင်းမှာ ရနိုင်တဲ့အတွက် အများပြည်သူစာကြည့်တိုက်တွေ မလိုအပ်တော့ဘူးလို့ လူအများက ယုံကြည်ကြတယ်။ သို့သော် စာကြည့်တိုက်တွေက စာအုပ်နဲ့ အင်တာနက်အသုံးပြုခွင့်ထက် ပိုတဲ့အရာတွေ ပေးပါတယ်။ တိတ်ဆိတ်တဲ့ စာလေ့လာရာနေရာ၊ လူမှုအသိုင်းအဝိုင်းအစီအစဉ်နဲ့ ဒစ်ဂျစ်တယ်ပစ္စည်း မတတ်နိုင်သူတွေအတွက် အကူအညီတွေ ပေးပါတယ်။ ဒါကြောင့် အများပြည်သူစာကြည့်တိုက်တွေဟာ လူ့အဖွဲ့အစည်းမှာ အရေးပါတဲ့အခန်းကဏ္ဍ ဆက်လက်ရှိနေပါတယ်။"
      },
      examples:[
        {en:"The author argues that libraries remain important.",mm:"စာရေးသူက စာကြည့်တိုက်တွေ အရေးပါနေဆဲဖြစ်ကြောင်း တင်ပြထားတယ်။"},
        {en:"The examples of study spaces and community programs support the claim.",mm:"စာလေ့လာရာနေရာနဲ့ လူမှုအစီအစဉ်တွေက အဲဒီအဆိုကို ထောက်ခံပေးပါတယ်။"}
      ],
      mistakes:[
        {wrong:"Treating every statement as a fact.",right:"Check whether a statement can be verified or expresses an opinion.",why:"Fact နဲ့ Opinion ကို ခွဲခြားတတ်ဖို့ လိုပါတယ်။"}
      ],
      practice:[
        {q:"စာပိုဒ်ရဲ့ အဓိကရည်ရွယ်ချက်က ဘာလဲ။",a:"To explain why public libraries are still important.",options:["To explain why public libraries are still important.","To advertise a bookstore.","To teach people how to use computers."],explain:"စာပိုဒ်တစ်ခုလုံးက စာကြည့်တိုက်တွေရဲ့ ဆက်လက်အရေးပါမှုကို ရှင်းပြထားပါတယ်။"}
      ]
    },
    {
      id:"adv-l-01",
      level:"advanced",
      subject:"listening",
      title:"Fluent Discussion & Presentation Skills",
      description:"အကြောင်းအရာတစ်ခုကို ကျွမ်းကျင်စွာ ဆွေးနွေးခြင်းနှင့် တင်ပြခြင်း",
      objectives:["အမြင်များကို ချိတ်ဆက်ပြောနိုင်ရန်","ဆွေးနွေးမှုတွင် ယဉ်ကျေးစွာ ပါဝင်ရန်","တင်ပြမှုကို အစီအစဉ်တကျ ပြုလုပ်ရန်"],
      explanation:"Advanced speaking နဲ့ listening မှာ စကားလုံးသိရုံမက အမြင်ကို အစီအစဉ်တကျ တင်ပြခြင်း၊ အခြားသူပြောတာကို တုံ့ပြန်ခြင်းနဲ့ သဘောမတူတဲ့အခါ ယဉ်ကျေးစွာ ပြောဆိုခြင်းတွေ လိုအပ်ပါတယ်။",
      formula:"Opening → Main point → Supporting reasons → Example → Conclusion",
      steps:[
        "I'd like to begin by... = ... နဲ့ စတင်ချင်ပါတယ်။",
        "The main point is that... = အဓိကအချက်ကတော့...",
        "Furthermore = ထို့အပြင်။",
        "On the other hand = အခြားတစ်ဖက်မှာတော့။",
        "For instance = ဥပမာအားဖြင့်။",
        "I see your point, but... = သင့်အမြင်ကို နားလည်ပါတယ်၊ ဒါပေမဲ့...",
        "Could you clarify what you mean? = ဘာကိုဆိုလိုတာလဲ ရှင်းပြပေးနိုင်မလား။",
        "To sum up = အကျဉ်းချုပ်ရရင်။",
        "တင်ပြတဲ့အခါ အဓိကအချက်တစ်ခုစီကို ဥပမာနဲ့ ထောက်ခံပါ။"
      ],
      examples:[
        {en:"I'd like to begin by explaining the main problem.",mm:"အဓိကပြဿနာကို ရှင်းပြခြင်းနဲ့ စတင်ချင်ပါတယ်။"},
        {en:"Furthermore, we should consider the long-term effects.",mm:"ထို့အပြင် ရေရှည်အကျိုးဆက်တွေကိုလည်း ထည့်စဉ်းစားသင့်ပါတယ်။"},
        {en:"To sum up, education creates opportunities.",mm:"အကျဉ်းချုပ်ရရင် ပညာရေးက အခွင့်အလမ်းတွေ ဖန်တီးပေးပါတယ်။"}
      ],
      mistakes:[
        {wrong:"I am agree with your opinion.",right:"I agree with your opinion.",why:"Agree က verb ဖြစ်တဲ့အတွက် am မလိုပါဘူး။"}
      ],
      practice:[
        {q:"အကျဉ်းချုပ်ရရင် ဆိုတဲ့ အင်္ဂလိပ်အသုံးအနှုန်းက ဘာလဲ။",a:"To sum up",options:["On the other hand","To sum up","For instance"],explain:"To sum up က အကြောင်းအရာကို အကျဉ်းချုပ်တဲ့အခါ သုံးပါတယ်။"}
      ]
    }
  ],

  getLessons(level, subject) {
    return this.lessons.filter(lesson => {
      const levelMatch = !level || lesson.level === level;
      const subjectMatch = !subject || lesson.subject === subject;
      return levelMatch && subjectMatch;
    });
  },

  getLesson(id) {
    return this.lessons.find(lesson => lesson.id === id) || null;
  },

  getLevels() {
    return this.levels;
  },

  getSubjects() {
    return this.subjects;
  }
};

window.AEA_CURRICULUM_VERSION = "1.0.0";
