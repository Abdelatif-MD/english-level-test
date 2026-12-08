/* Built-in writing and speaking grader. No AI and no network:
   it finds common learner errors with rules, then estimates a CEFR level from
   accuracy, vocabulary range, linking words, sentence structures and length. */
window.GRADER = (() => {
const set = s => new Set(s.trim().split(/\s+/));

/* about 900 everyday words (A1–A2). Words outside this list count as wider vocabulary. */
const BASIC = set(`a about above across act action actually add address afraid after afternoon again against age ago agree air airport all almost alone along already also always am among an and angry animal another answer any anybody anyone anything anyway anywhere apartment apple april are area arm around arrive art as ask at august aunt autumn away baby back bad bag ball banana bank bath bathroom be beach beautiful because become bed bedroom been before begin beginning behind believe below best better between big bike bill bird birthday bit black blue boat body book boot bored boring born borrow boss both bottle bottom box boy bread break breakfast bridge bring brother brown build building bus business busy but butter buy by bye cafe cake call camera camp can cap car card care careful carry cat catch centre center certain chair change cheap check cheese chicken child children chips chocolate choose church cinema city class classroom clean clear climb clock close clothes cloud club coat coffee cold collect college colour color come comfortable company computer concert cook cooking cool copy corner correct cost could country countryside course cousin cream credit cross crowded cry cup cut dad dance dangerous dark date daughter day dead dear december decide degree delicious dentist describe desk dictionary did die diet different difficult dinner dirty do doctor does dog dollar door double down downstairs draw dream dress drink drive driver drop dry during each ear early earn easy eat egg eight eighteen eighty either elephant eleven else email end engineer enjoy enough enter evening event ever every everybody everyone everything everywhere exam example excellent excited exciting excuse exercise expensive explain eye face factory fall family famous fan far farm fast fat father favourite favorite february feel festival few field fifteen fifth fifty film final find fine finish fire first fish five fix flat flight floor flower fly follow food foot football for forest forget fork form forty four fourteen free fresh friday fridge friend friendly from front fruit full fun funny future game garage garden gas get gift girl girlfriend give glad glass go gold golf good goodbye got grandfather grandmother grandparents grass great green grey ground group grow guess guest guitar gym hair half hall hand happen happy hard hat hate have he head headache health healthy hear heart heavy hello help her here hers herself hi high hill him himself his history hobby hold holiday home homework hope horse hospital hot hotel hour house how however huge hundred hungry hurry hurt husband i ice idea if ill important in information inside interested interesting internet into invite is island it its itself jacket january jeans job join journey juice july jump june just keep key kid kill kilometre kind king kiss kitchen knee knife know lake lamp language large last late later laugh learn least leave left leg lemon less lesson let letter library lie life lift light like line lion list listen little live local lock long look lose lot loud love lovely low luck lucky lunch machine magazine main make man many map march market married match matter may maybe me meal mean meat medicine meet meeting member menu message metre middle midnight might mile milk million mind mine minute mirror miss mistake mobile modern moment monday money month moon more morning most mother motorbike mountain mouse mouth move movie much mum museum music must my myself name narrow near nearly need neighbour never new news newspaper next nice night nine nineteen ninety no nobody noise noisy none noon normal north nose not note nothing notice november now number nurse o'clock october of off offer office often oh oil ok okay old on once one only open opinion or orange order other our ours out outside over own page pain paint pair paper parent park part party pass passport past pay pen pencil people pepper perfect perhaps person pet phone photo photograph piano pick picnic picture piece pink pizza place plan plane plant plate platform play player please pocket point police pool poor popular possible post potato pound practice practise prefer prepare present pretty price prize probably problem programme project pull pupil purple push put quarter queen question quick quickly quiet quite radio rain read ready real really reason receive red relax remember rent repeat reply rest restaurant result return rice rich ride right ring river road rock room round rule run sad safe salad salt same sandwich saturday sauce save say school science sea season seat second see sell send sentence september serious seven seventeen seventy several shame shampoo share she sheep shelf ship shirt shoe shop shopping short should shout show shower shut sick side sign silver simple since sing singer single sister sit six sixteen sixty size skirt sky sleep slow slowly small smell smile snow so soap sock sofa some somebody someone something sometimes somewhere son song soon sorry sound soup south space speak special spell spend spoon sport spring square stairs stamp stand star start station stay steal still stomach stop story straight strange street strong student study stupid subject success sugar suit summer sun sunday sunny supermarket supper sure surprise sweater sweet swim swimming table take talk tall taxi tea teach teacher team teenager telephone television tell temperature ten tennis tent terrible test text than thank thanks that the theatre their theirs them themselves then there these they thing think third thirsty thirteen thirty this those thousand three throat through throw thursday ticket tidy tie time tired title to today together toilet tomato tomorrow tonight too tooth top total tour tourist towel town toy traffic train travel tree trip trouble trousers true try tuesday turn twelve twenty twice two type umbrella uncle under understand university until up upstairs us use useful usually vegetable very video village visit visitor voice wait waiter wake walk wall want warm wash watch water way we wear weather website wednesday week weekday weekend welcome well west wet what when where which while white who whole why wide wife will win window wine winter wish with without woman wonderful word work worker world worried worry would write writer wrong yeah year yellow yes yesterday yet you young your yours yourself zero
also because people kind ok lot lots instead tv`);

/* B2–C2 words that show real range when used */
const ADV = set(`abundant accelerate accommodate accomplish accountable accumulate accurate acknowledge acquire adequate adjacent advocate affluent aggravate albeit allocate alleviate ambiguous ambitious analyse analyze anticipate apparent appreciate arbitrary articulate aspiration assess assumption attain authentic autonomy beneficial bias bolster comprehensive compelling compromise concede conceive concise consequently considerable consistent constitute contemplate contemporary contradict controversial conventional crucial cultivate curb debatable decisive deduce deem deficiency deliberate demonstrate denote depict deteriorate detrimental devastating diminish discrepancy disproportionate distinctive diverse dominant drastic dubious elaborate eliminate eloquent embrace emerge emphasise emphasize encompass endeavour enhance ensure entail equivalent erode evaluate eventually evident exacerbate excessive explicit exploit facilitate feasible flourish fluctuate foster fundamental generate genuine hence hinder hypothesis illustrate imminent implement implication implicit imply impose incentive inclined incorporate indispensable inevitable inevitably inferior inherent initiative innovative insight integrate integrity intrinsic invaluable irrelevant justify legitimate magnitude mandatory marginal mitigate moderate moreover negligible nevertheless nonetheless notable notion notwithstanding obligation obscure obstacle obtain overwhelming paradox paramount perceive perspective phenomenon plausible pragmatic precede precise predominantly preliminary presumably prevalent profound prominent prospect provoke pursue radical rationale reconcile reinforce reluctant remarkable resilient resolve restrain rigorous robust scrutiny significant simultaneously sophisticated speculate stimulate subsequent substantial subtle sufficient superficial supplement sustain sustainable tackle tangible tendency thereby thorough thus trigger ultimately undermine unprecedented utilise utilize valid viable vulnerable whereas widespread furthermore additionally particularly considerably undoubtedly arguably admittedly crucially essentially primarily alternatively specifically underestimate underestimated outweigh consequences critically algorithms transformed enormous architecture motivated flexible discipline remote struggling enthusiasm contribute contribution diversity influence perspective priority efficient efficiently effectively increasingly relatively approximately`);

const CONN = {
  basic: ['and','but','because','so','then','also','or','first','after that','finally'],
  mid: ['however','although','though','while','whereas','therefore','in addition','on the other hand','on the one hand','for example','for instance','as a result','unless','despite','in conclusion','firstly','secondly','even though','besides','instead','that said','in my opinion','personally'],
  adv: ['nevertheless','nonetheless','furthermore','moreover','consequently','hence','thus','whereby','albeit','notwithstanding','conversely','admittedly','arguably','to some extent','provided that','in contrast','by contrast','in light of','with regard to','not only','ultimately','on balance']
};

const STRUCT = [
  ['continuous', .5, /\b(am|is|are|was|were)\s+\w+ing\b/i],
  ['past', .5, /\b(went|was|were|had|did|saw|came|made|took|got|\w{3,}ed)\b/i],
  ['future', .5, /\b(will|going to)\s+\w+/i],
  ['frequency', .3, /\b(usually|often|sometimes|always|never|rarely)\b/i],
  ['comparative', .5, /\b(more|less)\s+\w+\s+than\b|\b\w+er\s+than\b|\bthe\s+(most|best|worst)\b/i],
  ['modal', .5, /\b(should|might|could|must|would)\b/i],
  ['time', .5, /\b(after|before|when|while|as soon as|until)\s+(i|you|he|she|we|they|it)\b/i],
  ['relative', 1, /\b(who|which|whose|whom)\b|\bwhere\s+(you|people|i|we|they)\b/i],
  ['perfect', 1, /\b(have|has|had)\s+(\w+ed|been|done|seen|made|gone|taken|written|known|given|found|become|had|heard|met|told|got|come|left)\b/i],
  ['passive', 1, /\b(is|are|was|were|been|being|be)\s+(\w+ed|built|made|done|given|known|seen|taken|written|told|found|held|sold|kept|shown|born|spoken|heard)\b/i],
  ['conditional', 1, /\bif\b[^.!?]*\b(would|could|might)\b/i],
  ['perfectModal', 1.5, /\b(would|could|should|might|must)\s+have\s+\w+/i],
  ['inversion', 1.5, /\b(not only|never have|rarely|seldom|hardly|no sooner|little did|under no circumstances|only then|only after)\b/i]
];

const THIRD = v => { v = v.toLowerCase(); return {go:'goes',do:'does',have:'has'}[v] || (/(s|sh|ch|x|z|o)$/.test(v) ? v+'es' : /[^aeiou]y$/.test(v) ? v.slice(0,-1)+'ies' : v+'s'); };
const ING = v => { v = v.toLowerCase(); return /ie$/.test(v) ? v.slice(0,-2)+'ying' : /[^e]e$/.test(v) ? v.slice(0,-1)+'ing' : v+'ing'; };
const PAST = {go:'went',see:'saw',eat:'ate',have:'had',do:'did',make:'made',take:'took',come:'came',buy:'bought',meet:'met',visit:'visited',play:'played',watch:'watched',get:'got',give:'gave',write:'wrote',find:'found',leave:'left',feel:'felt',drink:'drank',swim:'swam',run:'ran',study:'studied',travel:'travelled',stay:'stayed',talk:'talked',spend:'spent',sleep:'slept',start:'started',want:'wanted',like:'liked'};
const BASE = {went:'go',saw:'see',came:'come',did:'do',had:'have',made:'make',took:'take',got:'get',gave:'give',ate:'eat',wrote:'write',said:'say',bought:'buy',thought:'think',knew:'know',goes:'go',has:'have',does:'do',wants:'want',likes:'like',makes:'make',plays:'play',works:'work',lives:'live',found:'find',met:'meet',told:'tell'};
const SPELL = {recieve:'receive',beleive:'believe',belive:'believe',definately:'definitely',wich:'which',becaus:'because',beacause:'because',becouse:'because',freind:'friend',freinds:'friends',untill:'until',tommorow:'tomorrow',tomorow:'tomorrow',accomodation:'accommodation',wierd:'weird',goverment:'government',enviroment:'environment',begining:'beginning',realy:'really',finaly:'finally',studing:'studying',writting:'writing',beautifull:'beautiful',sucess:'success',adress:'address',ofcourse:'of course',thier:'their',whith:'with',togheter:'together',diffrent:'different',neccessary:'necessary',necesary:'necessary',familly:'family',intresting:'interesting',interessting:'interesting',importent:'important',exemple:'example',hapy:'happy',verry:'very',wiht:'with',thnik:'think',languge:'language',langage:'language',problme:'problem',bcause:'because',alway:'always',allways:'always',someting:'something',tired:'tired'};
const CONTR = {dont:"don't",doesnt:"doesn't",didnt:"didn't",cant:"can't",isnt:"isn't",arent:"aren't",wasnt:"wasn't",werent:"weren't",im:"I'm",ive:"I've",youre:"you're",theyre:"they're",thats:"that's",whats:"what's",hes:"he's",shes:"she's",wouldnt:"wouldn't",couldnt:"couldn't",shouldnt:"shouldn't"};
const VERBS = 'go|do|have|want|like|love|hate|play|live|work|make|need|know|think|come|watch|eat|say|study|speak|read|write|drive|walk|travel|visit|help|try|enjoy|prefer|use|take|get|give|see|feel|believe|agree|remember|understand|teach|learn|start|finish|look|seem|cook|sleep|wake|listen|wear|buy|spend|stay|leave';
const W = (en, ar) => ({en, ar});

/* Each rule: re (global regex), f (match, ...groups) => correction, why, cat, wt (weight), w (writing only), skip */
const R = [
{re:new RegExp(`(?<!\\b(?:did|does|do|can|could|will|would|should|must|may|might|let|make|makes|made|help|helps|to|not|watch|see|hear)\\s)\\b(he|she|it)\\s+(${VERBS})\\b`,'gi'),f:(m,p,v)=>p+' '+THIRD(v),why:W('With he/she/it, add -s to the verb in the present simple.','مع he/she/it نضيف s للفعل في المضارع البسيط.')},
{re:/\b(he|she|it)\s+(don't|do not)\b/gi,f:(m,p,d)=>p+' '+(/'/.test(d)?"doesn't":'does not'),why:W('With he/she/it use "doesn\'t", not "don\'t".','مع he/she/it نستعمل doesn\'t وليس don\'t.')},
{re:/\b(I|you|we|they)\s+(doesn't|does not)\b/g,f:(m,p,d)=>p+' '+(/'/.test(d)?"don't":'do not'),why:W('With I/you/we/they use "don\'t".','مع I/you/we/they نستعمل don\'t.')},
{re:/\b(I|you|we|they)\s+has\b/g,f:(m,p)=>p+' have',why:W('With I/you/we/they use "have".','مع I/you/we/they نستعمل have.')},
{re:/\bI\s+(is|are)\b/g,f:()=>'I am',why:W('With "I" use "am".','مع I نستعمل am.')},
{re:/\b(you|we|they)\s+is\b/gi,f:(m,p)=>p+' are',why:W('With you/we/they use "are".','مع you/we/they نستعمل are.')},
{re:/\b(he|she)\s+are\b/gi,f:(m,p)=>p+' is',why:W('With he/she use "is".','مع he/she نستعمل is.')},
{re:/\b(you|we|they)\s+was\b/gi,f:(m,p)=>p+' were',why:W('With you/we/they the past of "be" is "were".','مع you/we/they ماضي be هو were.')},
{re:/\b(am|is|are|I'm)\s+agree\b/gi,f:(m,a)=>a.toLowerCase()==="i'm"?'I agree':'agree',why:W('"Agree" is a verb: say "I agree", not "I am agree".','agree فعل: نقول I agree وليس I am agree.')},
{re:/\bmore\s+(better|worse|easier|bigger|smaller|faster|cheaper|happier|older|younger|larger|longer|higher|harder|stronger|richer|busier)\b/gi,f:(m,w)=>w,why:W('Do not use "more" with a comparative that already ends in -er.','لا نستعمل more مع صفة مقارنة تنتهي أصلًا بـ er.')},
{re:/\bmore\s+good\b/gi,f:()=>'better',why:W('The comparative of "good" is "better".','صيغة المقارنة من good هي better.')},
{re:/\bthe\s+most\s+(best|worst)\b/gi,f:(m,w)=>'the '+w,why:W('"Best" and "worst" are already superlatives.','best و worst هما أصلًا صيغتا تفضيل.')},
{re:/\bI\s+have\s+(\d+|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[- ]\w+)?|thirty(?:[- ]\w+)?|forty(?:[- ]\w+)?|fifty(?:[- ]\w+)?)\s+years\b(?!\s+(?:of|ago|experience))(\s+old)?/gi,f:(m,n)=>'I am '+n+' years old',why:W('For age, use "be": I am 20 years old.','للتعبير عن العمر نستعمل be: I am 20 years old.')},
{re:/\bsince\s+(\d+|two|three|four|five|six|seven|eight|nine|ten|many|several|a few)\s+(years|months|weeks|days|hours)\b/gi,f:(m,n,u)=>'for '+n+' '+u,why:W('Use "for" with a period of time and "since" with a starting point.','نستعمل for مع المدة، و since مع نقطة البداية.')},
{re:/\bsince\s+(a\s+)?long\s+time\b/gi,f:()=>'for a long time',why:W('Say "for a long time".','نقول for a long time.')},
{re:/\bpeople\s+(is|was|has)\b/gi,f:(m,v)=>'people '+{is:'are',was:'were',has:'have'}[v.toLowerCase()],why:W('"People" is plural.','people جمع.')},
{re:/\b(informations|advices|furnitures|homeworks|knowledges|equipments|luggages|evidences|feedbacks)\b/gi,f:m=>m.slice(0,-1),why:W('This noun is uncountable and has no plural -s.','هذا الاسم غير معدود ولا يُجمع بـ s.'),cat:'vocab'},
{re:/\b(childs|mans|womans|foots|tooths)\b/gi,f:m=>({childs:'children',mans:'men',womans:'women',foots:'feet',tooths:'teeth'})[m.toLowerCase()],why:W('This noun has an irregular plural.','هذا الاسم له جمع شاذ.')},
{re:/\b(an?)\s+(information|advice|homework|furniture|news|equipment)\b/gi,f:(m,a,n)=>'some '+n,why:W('Uncountable nouns do not take "a/an". Use "some" or "a piece of".','الأسماء غير المعدودة لا تأخذ a/an. استعمل some أو a piece of.')},
{re:/\b(didn't|did not|doesn't|does not|don't|do not|can't|cannot|won't|will not|couldn't|could not|shouldn't|should not)\s+(went|saw|came|did|had|made|took|got|gave|ate|wrote|said|bought|thought|knew|goes|has|does|wants|likes|makes|plays|works|lives|found|met|told)\b/gi,f:(m,n,v)=>n+' '+BASE[v.toLowerCase()],why:W('After an auxiliary like "didn\'t" or "can\'t", use the base verb.','بعد فعل مساعد مثل didn\'t أو can\'t نستعمل الفعل في صيغته الأصلية.')},
{re:/\b(can|could|will|would|must|should|might|may)\s+to\s+(\w+)/gi,f:(m,md,v)=>md+' '+v,why:W('After a modal verb (can, must, should…) do not use "to".','بعد الأفعال الناقصة مثل can و must و should لا نستعمل to.')},
{re:/\b(can|could|will|would|must|should|might|may)\s+(goes|has|does|wants|likes|makes|plays|works|lives|went|came|saw|did)\b/gi,f:(m,md,v)=>md+' '+BASE[v.toLowerCase()],why:W('After a modal verb, use the base verb.','بعد الفعل الناقص نستعمل الفعل في صيغته الأصلية.')},
{re:/\bexplain\s+(me|him|her|us|them)\b/gi,f:(m,o)=>'explain to '+o,why:W('Say "explain to someone".','نقول explain to someone.'),cat:'vocab'},
{re:/\bdiscuss(es|ed|ing)?\s+about\b/gi,f:(m,s)=>'discuss'+(s||''),why:W('"Discuss" has no preposition after it.','لا نضع حرف جر بعد discuss.'),cat:'vocab'},
{re:/\bmarried\s+with\b/gi,f:()=>'married to',why:W('Say "married to".','نقول married to.'),cat:'vocab'},
{re:/\bdepend(s|ed|ing)?\s+of\b/gi,f:(m,s)=>'depend'+(s||'')+' on',why:W('Say "depend on".','نقول depend on.'),cat:'vocab'},
{re:/\binterested\s+(about|for|on|by)\b/gi,f:()=>'interested in',why:W('Say "interested in".','نقول interested in.'),cat:'vocab'},
{re:/\b(good|bad|better|best)\s+in\s+(\w+ing|maths|math|english|sports?|football|languages)\b/gi,f:(m,a,b)=>a+' at '+b,why:W('Say "good at" a skill.','نقول good at مع المهارات.'),cat:'vocab'},
{re:/\blisten(s|ed|ing)?\s+(music|the radio|the music|songs|him|her|me|them|it)\b/gi,f:(m,s,o)=>'listen'+(s||'')+' to '+o,why:W('Say "listen to" something.','نقول listen to.'),cat:'vocab'},
{re:/\b(go|goes|went|going)\s+(school|university|college|bed)\b/gi,f:(m,v,p)=>v+' to '+p,why:W('Say "go to school", "go to bed".','نقول go to school و go to bed.'),cat:'vocab'},
{re:/\b(make|makes|made|making)\s+(a|some|many|lots of|a lot of)\s+(photos?|pictures?)\b/gi,f:(m,v,a,n)=>({make:'take',makes:'takes',made:'took',making:'taking'})[v.toLowerCase()]+' '+a+' '+n,why:W('We "take" a photo.','نقول take a photo.'),cat:'vocab'},
{re:/\b(do|does|did|doing)\s+(a|many|some|lots of|a lot of)\s+(mistakes?)\b/gi,f:(m,v,a,n)=>({do:'make',does:'makes',did:'made',doing:'making'})[v.toLowerCase()]+' '+a+' '+n,why:W('We "make" a mistake.','نقول make a mistake.'),cat:'vocab'},
{re:/\b(make|makes|made|making)\s+(sport|sports|exercise|homework|my homework)\b/gi,f:(m,v,o)=>({make:'do',makes:'does',made:'did',making:'doing'})[v.toLowerCase()]+' '+o,why:W('We "do" sport, exercise and homework.','نقول do sport و do exercise و do homework.'),cat:'vocab'},
{re:/\b(say|says|said)\s+(me|him|her|us|them)\b/gi,f:(m,v,o)=>({say:'tell',says:'tells',said:'told'})[v.toLowerCase()]+' '+o,why:W('Use "tell" + person: tell me, told him.','نستعمل tell مع الشخص: tell me.'),cat:'vocab'},
{re:/\breturn(s|ed)?\s+back\b/gi,f:(m,s)=>'return'+(s||''),why:W('"Return" already means "go back".','return تعني أصلًا الرجوع.'),cat:'vocab'},
{re:/\b(it's|it is)\s+depends?\b/gi,f:()=>'it depends',why:W('Say "it depends".','نقول it depends.')},
{re:/\b(I|we|they|you)\s+very\s+(like|love|enjoy|want|hate)\b/gi,f:(m,p,v)=>p+' really '+v,why:W('Say "I really like" or "I like it very much".','نقول I really like أو I like it very much.')},
{re:/\b(I|he|she|we|they|you)\s+(am|is|are)\s+born\b/gi,f:(m,p,v)=>p+' '+(/^(am|is)$/i.test(v)?'was':'were')+' born',why:W('Use the past: I was born.','نستعمل الماضي: I was born.')},
{re:/\b(yesterday|last\s+(?:week|year|night|month|summer|weekend|monday|friday|saturday|sunday))(,?\s+)(I|we|they|he|she|you)\s+(go|see|eat|have|do|make|take|come|buy|meet|visit|play|watch|get|give|write|find|leave|feel|drink|swim|run|study|travel|stay|talk|spend|sleep|start|want|like)\b/gi,f:(m,tm,sp,p,v)=>tm+sp+p+' '+PAST[v.toLowerCase()],why:W('A finished past time needs the past simple.','الزمن الماضي المنتهي يحتاج الماضي البسيط.')},
{re:/\bif\s+(I|you|he|she|it|we|they)\s+will\s+(\w+)/gi,f:(m,p,v)=>'if '+p+' '+(/^(he|she|it)$/i.test(p)?THIRD(v):v),why:W('After "if" about the future, use the present simple, not "will".','بعد if للحديث عن المستقبل نستعمل المضارع البسيط وليس will.')},
{re:/\b(don't|doesn't|didn't|can't|won't)\s+(\w+)\s+nothing\b/gi,f:(m,n,v)=>n+' '+v+' anything',why:W('Avoid double negatives: "I don\'t know anything".','تجنّب النفي المزدوج: I don\'t know anything.')},
{re:/\bmuch\s+(people|friends|things|cars|books|students|countries|problems|places|times|questions|children)\b/gi,f:(m,n)=>'many '+n,why:W('Use "many" with plural countable nouns.','نستعمل many مع الأسماء المعدودة الجمع.')},
{re:/\bthere\s+is\s+(two|three|four|five|six|many|several)\b/gi,f:(m,x)=>'there are '+x,why:W('Use "there are" with plurals.','نستعمل there are مع الجمع.')},
{re:/\b(a)\s+(?!(?:uni|use|usu|eu|one|once|ur)\w*)([aeio]\w*)/gi,f:(m,a,w)=>'an '+w,why:W('Use "an" before a vowel sound.','نستعمل an قبل صوت حرف علة.')},
{re:/\ba\s+(hour|hours|honest|honour|honor|heir)\b/gi,f:(m,w)=>'an '+w,why:W('The "h" is silent here, so use "an".','حرف h لا يُنطق هنا، لذلك نستعمل an.')},
{re:/\ban\s+(?!(?:hour|honest|honou?r|heir|herb)\w*)([bcdfgjklmnpqrstvwxyz]\w*)/gi,f:(m,w)=>'a '+w,why:W('Use "a" before a consonant sound.','نستعمل a قبل صوت حرف ساكن.')},
{re:/\ban\s+(uni\w*|use\w*|usu\w*|eu\w*|one)\b/gi,f:(m,w)=>'a '+w,why:W('These words start with a "y" or "w" sound, so use "a".','هذه الكلمات تبدأ بصوت y أو w، لذلك نستعمل a.')},
{re:/\bthe\s+(nature|society)\b(?!\s+(?:of|that|which|in|we|they))/gi,f:(m,n)=>n,why:W('In general statements, "nature" and "society" take no "the".','في الكلام العام لا نضع the قبل nature و society.'),cat:'vocab'},
{re:/\b(\w+)\s+\1\b/gi,f:(m,w)=>w,skip:(m,w)=>/^(had|that|very|so|bye|no|ha|is)$/i.test(w),why:W('The same word is repeated.','الكلمة مكررة.'),wt:.5},
{re:/\balot\b/gi,f:()=>'a lot',why:W('"A lot" is two words.','a lot كلمتان منفصلتان.'),wt:.5,w:1},
{re:/\beveryday\b(?!\s+(?:life|routine|activities|things|problems|tasks|situations|clothes|language|objects|english|use|items|conversations?)\b)/gi,f:()=>'every day',why:W('"Every day" (two words) means each day; "everyday" is an adjective.','every day بكلمتين تعني كل يوم، أما everyday فهي صفة.'),wt:.5,w:1},
{re:/\bon\s+my\s+opinion\b/gi,f:()=>'in my opinion',why:W('Say "in my opinion".','نقول in my opinion.'),cat:'vocab'},
{re:/\bin\s+the\s+other\s+hand\b/gi,f:()=>'on the other hand',why:W('Say "on the other hand".','نقول on the other hand.'),cat:'vocab'},
{re:/\baccording\s+(with|for)\b/gi,f:()=>'according to',why:W('Say "according to".','نقول according to.'),cat:'vocab'},
{re:/\b(afraid|scared)\s+from\b/gi,f:(m,a)=>a+' of',why:W('Say "afraid of".','نقول afraid of.'),cat:'vocab'},
{re:/\bresponsible\s+of\b/gi,f:()=>'responsible for',why:W('Say "responsible for".','نقول responsible for.'),cat:'vocab'},
{re:/\bsimilar\s+(than|as|with)\b/gi,f:()=>'similar to',why:W('Say "similar to".','نقول similar to.'),cat:'vocab'},
{re:/\b(go|goes|went|going|come|comes|came|coming|get|got)\s+to\s+home\b/gi,f:(m,v)=>v+' home',why:W('Say "go home", without "to".','نقول go home بدون to.'),cat:'vocab'},
{re:/\b(arrive|arrived|arrives|arriving)\s+to\b/gi,f:(m,v)=>v+' at',why:W('Say "arrive at" a place or "arrive in" a city.','نقول arrive at مع المكان أو arrive in مع المدينة.'),cat:'vocab'},
{re:/\b(succeed|succeeded|succeeds)\s+to\s+(\w+)/gi,f:(m,v,w)=>v+' in '+ING(w),why:W('Say "succeed in" + -ing.','نقول succeed in + ing.'),cat:'vocab'},
{re:/\bangry\s+(from|on)\b/gi,f:()=>'angry with',why:W('Say "angry with" a person.','نقول angry with مع الشخص.'),cat:'vocab'},
/* writing only: capitals, apostrophes and spelling */
{re:/(?<=(?:^|[.!?])\s*)([a-z]\w*)/g,f:(m,w)=>w[0].toUpperCase()+w.slice(1),why:W('Start every sentence with a capital letter.','ابدأ كل جملة بحرف كبير.'),wt:.5,w:1},
{re:/\bi\b(?![.\-])/g,f:()=>'I',why:W('The pronoun "I" is always a capital letter.','الضمير I يُكتب دائمًا بحرف كبير.'),wt:.5,w:1},
{re:/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|english|arabic|french|spanish|german|italian|chinese|turkish|ramadan)\b/g,f:w=>w[0].toUpperCase()+w.slice(1),why:W('Days, months and languages start with a capital letter.','أيام الأسبوع والأشهر واللغات تبدأ بحرف كبير.'),wt:.5,w:1},
{re:new RegExp(`\\b(${Object.keys(CONTR).join('|')})\\b`,'gi'),f:m=>CONTR[m.toLowerCase()],why:W('This short form needs an apostrophe.','هذا الاختصار يحتاج فاصلة علوية (\').'),wt:.5,w:1},
{re:new RegExp(`\\b(${Object.keys(SPELL).filter(k=>SPELL[k]!==k).join('|')})\\b`,'gi'),f:m=>SPELL[m.toLowerCase()],why:W('Spelling mistake.','خطأ إملائي.'),wt:.5,w:1,cat:'spelling'}
];

const capFirst = (orig, fix) => (/^[A-Z]/.test(orig) && /^[a-z]/.test(fix)) ? fix[0].toUpperCase() + fix.slice(1) : fix;
function inBasic(w) {
  if (w.includes("'")) return true;
  if (BASIC.has(w)) return true;
  const c = [w.replace(/ies$/,'y'), w.replace(/(es|s)$/,''), w.replace(/(ed|d)$/,''), w.replace(/ing$/,''), w.replace(/ing$/,'e'), w.replace(/ly$/,''), w.replace(/(er|est)$/,''), w.replace(/ied$/,'y')];
  return c.some(x => BASIC.has(x));
}
function inAdv(w) { return ADV.has(w) || ADV.has(w.replace(/(es|s)$/,'')) || ADV.has(w.replace(/(d|ed)$/,'')) || ADV.has(w.replace(/ly$/,'')); }
const has = (txt, ph) => new RegExp('\\b' + ph.replace(/ /g,'\\s+') + '\\b', 'i').test(txt);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

function assess(text, o) {
  const sp = o.kind === 'speaking';
  const found = [];
  for (const r of R) {
    if (r.w && sp) continue;
    r.re.lastIndex = 0;
    let m;
    while ((m = r.re.exec(text))) {
      if (!m[0]) { r.re.lastIndex++; continue; }
      if (r.skip && r.skip(...m)) continue;
      const fix = capFirst(m[0], r.f(...m));
      if (fix && fix !== m[0]) found.push({s:m.index, e:m.index + m[0].length, orig:m[0], fix, why:r.why, wt:r.wt || 1});
    }
  }
  found.sort((a, b) => a.s - b.s || b.e - a.e);
  const errors = []; let end = -1;
  for (const x of found) if (x.s >= end) { errors.push(x); end = x.e; }

  const toks = text.toLowerCase().replace(/[’]/g,"'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const n = toks.length;
  const sents = text.split(/[.!?]+/).filter(s => (s.match(/\S+/g) || []).length >= 2);
  const asl = sents.length ? n / sents.length : n;
  const paras = text.split(/\n+/).filter(p => (p.match(/\S+/g) || []).length >= 8).length;
  const first = toks.slice(0, 100);
  const ttr = first.length ? new Set(first).size / first.length : 0;
  const wide = toks.filter(w => w.length >= 4 && !inBasic(w)).length;
  const share = n ? wide / n : 0;
  const advFound = [...new Set(toks.filter(inAdv))];
  const conn = {basic: CONN.basic.filter(c => has(text, c)), mid: CONN.mid.filter(c => has(text, c)), adv: CONN.adv.filter(c => has(text, c))};
  const struct = STRUCT.filter(s => s[2].test(text));
  const errW = errors.reduce((a, x) => a + x.wt, 0);
  const e = n ? errW / n * 100 : 0;

  const G = n < 10 ? 0 : clamp(5 - e * 0.6, 0, 5);
  const V = clamp(0.5 + (ttr >= .55 ? .5 : 0) + (ttr >= .65 ? .5 : 0) + Math.min(2, share * 10) + Math.min(1.5, advFound.length * .3), 0, 5);
  let O = 1 + (conn.basic.length ? .5 : 0) + (conn.mid.length ? 1 : 0) + (conn.mid.length >= 3 ? .5 : 0) + (conn.adv.length ? 1 : 0);
  if (sp) O += (n >= 80 ? .5 : 0) + (n >= 150 ? .5 : 0);
  else O += (sents.length >= 3 ? .5 : 0) + (asl >= 8 && asl <= 28 ? .5 : 0) + (paras >= 2 ? .5 : 0);
  O = clamp(O, 0, 5);
  const X = clamp(struct.reduce((a, s) => a + s[1], 0), 0, 5);
  const ratio = n / o.min;
  const T = ratio < .5 ? 1 : ratio < .8 ? 2 : ratio < 1 ? 3 : n <= o.max * 1.3 ? 5 : 4;

  const c = (V + O + X * 1.4 + T * .4) / 3.8;
  let lv = c < 1.3 ? 0 : c < 2.2 ? 1 : c < 3.2 ? 2 : c < 3.9 ? 3 : c < 4.6 ? 4 : 5;
  if (n < 40) lv = Math.min(lv, 1); else if (n < 80) lv = Math.min(lv, 2); else if (n < 130) lv = Math.min(lv, 3);
  if (e > 8) lv = Math.min(lv, 1); else if (e > 5) lv = Math.min(lv, 2); else if (e > 3) lv = Math.min(lv, 3); else if (e > 1.5) lv = Math.min(lv, 4);
  if (lv === 5 && (X < 4.5 || advFound.length < 4)) lv = 4;
  if (lv >= 4 && advFound.length < 2 && share < .2) lv = 3;
  if (T <= 2) lv = Math.max(0, lv - 1);

  const strengths = [];
  if (n >= 40 && e <= 1) strengths.push({k:'accurate'});
  const cl = [...conn.adv, ...conn.mid];
  if (cl.length) strengths.push({k:'conn', list:cl.slice(0, 5)});
  if (advFound.length) strengths.push({k:'vocab', list:advFound.slice(0, 6)});
  const bigS = struct.filter(s => s[1] >= 1).map(s => s[0]);
  if (bigS.length >= 2) strengths.push({k:'struct', list:bigS});
  if (T >= 4) strengths.push({k:'length'});
  if (!strengths.length) strengths.push({k:'start'});

  const tips = [];
  if (G < 3.5) tips.push({k:'grammar'});
  if (V < 3) tips.push({k:'vocab'});
  if (O < 3) tips.push({k:'conn'});
  if (T < 4) tips.push({k:'length', min:o.min});
  tips.push({k:'next', lv});

  return {
    level: lv,
    criteria: [{k:'task', s:T}, {k:'grammar', s:G}, {k:'vocab', s:V}, {k:'org', s:O}, {k:'range', s:X}],
    errors, strengths, tips,
    stats: {words:n, sents:sp ? null : sents.length, asl:sp ? null : Math.round(asl), conn:cl, adv:advFound, struct:struct.map(s => s[0])}
  };
}
return {assess};
})();
