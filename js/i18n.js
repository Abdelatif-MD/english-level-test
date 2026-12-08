/* Interface texts. Test content (questions, texts) stays in English on purpose. */
window.I18N = {
en: {
  title: 'English Level Test', brand1: 'English', brand2: 'Level Test',
  nav: {home: 'Home', challenges: 'Challenges', progress: 'Progress', lang: 'عربي'},
  lv: ['Beginner','Elementary','Intermediate','Upper intermediate','Advanced','Proficient'],
  can: ['You can use simple phrases about yourself and your family.','You can handle everyday tasks, shopping and routines.','You can deal with travel and work, and explain opinions simply.','You can talk fluently on most topics and follow complex speech.','You can understand demanding texts and express ideas flexibly.','You can use English with near-native precision and nuance.'],
  sec: {
    qcm: {name: 'Grammar and vocabulary', short: 'Grammar', desc: '30 multiple-choice questions that get harder, from A1 to C2.', meta: '30 questions, about 15 min'},
    reading: {name: 'Reading', short: 'Reading', desc: 'Two texts, one easier and one harder, with questions.', meta: '8 questions, about 12 min'},
    listening: {name: 'Listening', short: 'Listening', desc: 'Listen to two recordings, each one twice at most, and answer.', meta: '6 questions, about 8 min'},
    writing: {name: 'Writing', short: 'Writing', desc: 'Write a short text and get a level, your mistakes corrected and a model answer.', meta: '1 task, about 15 min'},
    speaking: {name: 'Speaking', short: 'Speaking', desc: 'Answer out loud. Your speech becomes text, then it is checked.', meta: '1 task, about 3 min'}
  },
  home: {
    you: 'Your last result', title: 'What is your English level?',
    text: 'Take the full test to get your level on the European CEFR scale, A1 to C2, for grammar, vocabulary, reading, listening, writing and speaking.',
    start: 'Start the full test', meta: '5 parts, about 50 minutes',
    chTitle: 'Challenges', chText: 'Short quizzes with instant corrections. Pass a level to unlock the next one.', chMeta: '{xp} XP, {s}-day streak',
    prTitle: 'Your progress', prText: 'Your levels over time, your points and every test you have taken.', prMeta: '{n} tests saved',
    practise: 'Practise one skill', practiseSub: 'Each part also gives you a level on its own.'
  },
  how: {
    t1: 'Multiple choice', p1: 'Questions are grouped by level. You reach a level when you get at least 3 of its 5 questions right.',
    t2: 'Reading and listening', p2: 'One easier and one harder text. Your score on each places you between their two levels.',
    t3: 'Writing and speaking', p3: 'A built-in checker finds common mistakes and looks at your vocabulary, linking words and sentence structures. It works offline.'
  },
  run: {
    leaveQ: 'Leave now? Your answers in this test will be lost.', leave: 'Leave', stay: 'Keep going',
    part: 'Part {i} of {n}', quit: 'Quit', qnum: 'Question {i} of {n}', back: 'Back', next: 'Next', finishPart: 'Finish this part',
    tip: 'Tip: press 1–4 or A–D to choose, Enter for next.',
    text: 'Text {i} of 2', questions: 'Questions', nextText: 'Next text',
    rec: 'Recording {i} of 2', play: 'Play recording', playing: 'Playing…', playTwice: 'You can play it twice.', playOnce: 'You can play it once more.', noPlays: 'No plays left. Answer from memory.',
    noAudio: 'Your browser cannot read text aloud, so read the transcript instead. Your listening level will be less exact.', nextRec: 'Next recording',
    speak: 'Start speaking', stop: 'Stop', noMic: 'Speech-to-text is not available in this browser (try Chrome or Edge). Record yourself, then type what you said, or use your keyboard\'s microphone button.',
    micDenied: 'Microphone access was refused, so please type your answer.',
    chooseTask: 'Choose a task', phW: 'Write your answer here…', phS: 'Your spoken words appear here. You can also type.', answer: 'Your answer',
    words: '{n} words', hintS: 'Speak naturally; punctuation does not count.', hintW: 'Spelling, capitals and punctuation count.',
    edit: 'Improve my answer', skip: 'Skip this part', results: 'See my results', continue: 'Continue', submit: 'Check my answer',
    min: 'Please write or say at least 20 words first. You have {n}.'
  },
  fb: {
    sum: '{n} words checked, {e} possible mistakes found.', yourText: 'Your text', fixes: 'Corrections', noErr: 'No common mistakes found. Well done!',
    good: 'What you did well', tips: 'How to improve', statConn: 'Linking words:', statAdv: 'Advanced words:',
    statWords: '{n} words', statSent: '{n} sentences', statAvg: '{n} words per sentence',
    model: 'Show a model answer', hideModel: 'Hide the model answer', modelNote: 'Compare your answer with this example. Notice the linking words and sentence structures.',
    note: 'This is an automatic estimate. It finds common mistakes and measures range, but it cannot understand meaning, so a teacher may mark differently.'
  },
  crit: {task: 'Task and length', grammar: 'Accuracy', vocab: 'Vocabulary range', org: 'Linking and organisation', range: 'Range of structures'},
  str: {
    accurate: 'Your English is accurate: very few common mistakes.', conn: 'You used good linking words: {list}.', vocab: 'You used precise, advanced words: {list}.',
    struct: 'You used a good range of structures: {list}.', length: 'Your answer is a good length for the task.', start: 'You completed the task. Keep practising to add more detail.'
  },
  tip: {
    grammar: 'Check each verb: does it agree with its subject (he goes, they go) and is it in the right tense?',
    vocab: 'Try to use more precise words instead of very common ones, for example "enormous" instead of "very big".',
    conn: 'Join your ideas with linking words like however, although, for example and as a result.',
    length: 'Write or say more: aim for at least {min} words, with examples and reasons.',
    next: ['Next step: describe your day in the past simple (I went, I saw, I ate).','Next step: compare things (bigger than, the best) and talk about plans with "going to".','Next step: use the present perfect (I have lived here since…) and sentences with "who" and "which".','Next step: use conditionals (If I had known, I would have…) and the passive.','Next step: add advanced linking words (nevertheless, furthermore) and more formal vocabulary.','Next step: try inversion for emphasis (Not only…, Rarely have I…) and idiomatic expressions.']
  },
  struct: {continuous: 'continuous tenses', past: 'past tenses', future: 'future forms', frequency: 'frequency adverbs', comparative: 'comparisons', modal: 'modal verbs', time: 'time clauses', relative: 'relative clauses', perfect: 'perfect tenses', passive: 'the passive', conditional: 'conditionals', perfectModal: 'modal perfects', inversion: 'inversion'},
  rep: {
    est: 'Your estimated level', part: 'Your level in this part', none: 'Not enough answers', noneP: 'Answer at least one part to get a level.',
    time: 'Time: {m} min {s} s.', note: 'This is an estimate, not an official certificate.',
    again: 'Take the full test again', practise: 'Practise with challenges', bySkill: 'By skill', na: 'skipped',
    review: 'Review your mistakes', reviewN: '{n} to review. They are also added to your review challenge.', your: 'Your answer:', correct: 'Correct:', noAns: 'none'
  },
  ch: {
    title: 'Challenges', sub: 'Every answer is corrected straight away. Correct answers earn 10 XP.',
    toReview: 'mistakes to review', daily: 'Daily challenge', dailyText: '10 questions near your level. Come back every day to keep your streak.', dailyDone: 'Done for today. Come back tomorrow!',
    review: 'Review my mistakes', reviewText: '{n} questions you got wrong. Answer them correctly to clear them.', reviewEmpty: 'No mistakes to review yet.',
    path: 'Level path', pathSub: 'Get 8 out of 10 to earn a star and unlock the next level. 9 gives two stars, 10 gives three.',
    start: 'Start', retry: 'Try again', locked: 'Pass {l} to unlock'
  },
  qz: {
    level: 'Level {l} challenge', daily: 'Daily challenge', review: 'Review my mistakes',
    pass: 'Level passed!', fail: 'Not yet. You need 8 out of 10.', doneMsg: 'Challenge complete!', xp: '+{n} XP',
    again: 'Try again', nextLevel: 'Go to {l}', back: 'Back to challenges', score: '{n} correct',
    right: 'Correct!', wrong: 'Not quite.', correctIs: 'The answer is', see: 'See my score'
  },
  pr: {
    title: 'Your progress', sub: 'Saved in this browser only. Another device or browser keeps its own progress.',
    xp: 'XP', streak: 'day streak', answered: 'questions answered', acc: 'accuracy', best: 'best level',
    chart: 'Your level over time', chartEmpty: 'Take the full test to see your level here.', stars: 'Challenge stars',
    hist: 'All tests', date: 'Date', test: 'Test', overall: 'Overall', full: 'Full test', none: 'No tests yet.',
    clear: 'Delete my progress', clearQ: 'Delete all your results, points and stars? This cannot be undone.', del: 'Delete', cancel: 'Cancel'
  }
},
ar: {
  title: 'اختبار مستوى الإنجليزية', brand1: 'اختبار', brand2: 'مستوى الإنجليزية',
  nav: {home: 'الرئيسية', challenges: 'التحديات', progress: 'تقدّمي', lang: 'English'},
  lv: ['مبتدئ','أساسي','متوسط','فوق المتوسط','متقدم','متمكن'],
  can: ['تستطيع استعمال عبارات بسيطة عن نفسك وعائلتك.','تستطيع التعامل مع المواقف اليومية والتسوق والروتين.','تستطيع التعامل مع السفر والعمل والتعبير عن آرائك ببساطة.','تستطيع التحدث بطلاقة في معظم المواضيع وفهم الكلام المعقد.','تستطيع فهم النصوص الصعبة والتعبير عن أفكارك بمرونة.','تستخدم الإنجليزية بدقة قريبة من مستوى صاحب اللغة.'],
  sec: {
    qcm: {name: 'القواعد والمفردات', short: 'القواعد', desc: '30 سؤالًا متعدد الاختيارات، تصعب تدريجيًا من A1 إلى C2.', meta: '30 سؤالًا، حوالي 15 دقيقة'},
    reading: {name: 'القراءة', short: 'القراءة', desc: 'نصّان، واحد أسهل وواحد أصعب، مع أسئلة.', meta: '8 أسئلة، حوالي 12 دقيقة'},
    listening: {name: 'الاستماع', short: 'الاستماع', desc: 'استمع إلى تسجيلين، كل واحد مرتين على الأكثر، ثم أجب.', meta: '6 أسئلة، حوالي 8 دقائق'},
    writing: {name: 'الكتابة', short: 'الكتابة', desc: 'اكتب نصًا قصيرًا واحصل على مستواك وتصحيح أخطائك وإجابة نموذجية.', meta: 'مهمة واحدة، حوالي 15 دقيقة'},
    speaking: {name: 'التحدث', short: 'التحدث', desc: 'أجب بصوتك. يتحول كلامك إلى نص ثم يُصحَّح.', meta: 'مهمة واحدة، حوالي 3 دقائق'}
  },
  home: {
    you: 'نتيجتك الأخيرة', title: 'ما هو مستواك في الإنجليزية؟',
    text: 'خذ الاختبار الكامل لتعرف مستواك على السلّم الأوروبي CEFR من A1 إلى C2، في القواعد والمفردات والقراءة والاستماع والكتابة والتحدث.',
    start: 'ابدأ الاختبار الكامل', meta: '5 أجزاء، حوالي 50 دقيقة',
    chTitle: 'التحديات', chText: 'اختبارات قصيرة مع تصحيح فوري. انجح في مستوى لتفتح المستوى الذي بعده.', chMeta: '{xp} نقطة، سلسلة {s} يوم',
    prTitle: 'تقدّمك', prText: 'مستوياتك عبر الزمن، ونقاطك، وكل الاختبارات التي أجريتها.', prMeta: '{n} اختبارات محفوظة',
    practise: 'تدرّب على مهارة واحدة', practiseSub: 'كل جزء يعطيك مستواك فيه وحده أيضًا.'
  },
  how: {
    t1: 'الأسئلة متعددة الاختيارات', p1: 'الأسئلة مقسّمة حسب المستوى. تنجح في المستوى إذا أجبت على 3 من أسئلته الخمسة إجابة صحيحة على الأقل.',
    t2: 'القراءة والاستماع', p2: 'نص أسهل ونص أصعب. نتيجتك في كل منهما تضعك بين مستوييهما.',
    t3: 'الكتابة والتحدث', p3: 'مصحّح مدمج في الموقع يكتشف الأخطاء الشائعة ويقيس تنوّع مفرداتك وأدوات الربط وتراكيب الجمل. يعمل بدون إنترنت.'
  },
  run: {
    leaveQ: 'هل تريد الخروج الآن؟ ستضيع إجاباتك في هذا الاختبار.', leave: 'خروج', stay: 'متابعة',
    part: 'الجزء {i} من {n}', quit: 'خروج', qnum: 'السؤال {i} من {n}', back: 'رجوع', next: 'التالي', finishPart: 'إنهاء هذا الجزء',
    tip: 'نصيحة: اضغط 1–4 أو A–D للاختيار، و Enter للانتقال.',
    text: 'النص {i} من 2', questions: 'الأسئلة', nextText: 'النص التالي',
    rec: 'التسجيل {i} من 2', play: 'تشغيل التسجيل', playing: 'جارٍ التشغيل…', playTwice: 'يمكنك تشغيله مرتين.', playOnce: 'يمكنك تشغيله مرة أخرى فقط.', noPlays: 'انتهت مرات التشغيل. أجب مما تتذكره.',
    noAudio: 'متصفحك لا يستطيع قراءة النص بصوت، لذلك اقرأ النص المكتوب. ستكون نتيجة الاستماع أقل دقة.', nextRec: 'التسجيل التالي',
    speak: 'ابدأ التحدث', stop: 'توقف', noMic: 'تحويل الكلام إلى نص غير متاح في هذا المتصفح (جرّب Chrome أو Edge). يمكنك أن تسجّل صوتك ثم تكتب ما قلته، أو تستعمل زر الميكروفون في لوحة المفاتيح.',
    micDenied: 'تم رفض استعمال الميكروفون، لذلك اكتب إجابتك.',
    chooseTask: 'اختر موضوعًا', phW: 'اكتب إجابتك هنا بالإنجليزية…', phS: 'سيظهر كلامك هنا. يمكنك الكتابة أيضًا.', answer: 'إجابتك',
    words: '{n} كلمة', hintS: 'تكلّم بشكل طبيعي، علامات الترقيم لا تُحسب.', hintW: 'الإملاء والحروف الكبيرة وعلامات الترقيم تُحسب.',
    edit: 'حسّن إجابتي', skip: 'تخطَّ هذا الجزء', results: 'اعرض نتيجتي', continue: 'متابعة', submit: 'صحّح إجابتي',
    min: 'اكتب أو قل 20 كلمة على الأقل أولًا. لديك الآن {n}.'
  },
  fb: {
    sum: 'تم فحص {n} كلمة، ووُجد {e} خطأ محتمل.', yourText: 'نصّك', fixes: 'التصحيحات', noErr: 'لم نجد أخطاء شائعة. أحسنت!',
    good: 'ما أحسنت فيه', tips: 'كيف تتحسّن', statConn: 'أدوات الربط:', statAdv: 'كلمات متقدمة:',
    statWords: '{n} كلمة', statSent: '{n} جملة', statAvg: '{n} كلمة في الجملة',
    model: 'اعرض إجابة نموذجية', hideModel: 'أخفِ الإجابة النموذجية', modelNote: 'قارن إجابتك بهذا المثال، ولاحظ أدوات الربط وتراكيب الجمل.',
    note: 'هذا تقييم آلي تقديري. يكتشف الأخطاء الشائعة ويقيس التنوّع، لكنه لا يفهم المعنى، لذلك قد يختلف تقييم الأستاذ.'
  },
  crit: {task: 'المهمة والطول', grammar: 'الدقة', vocab: 'تنوّع المفردات', org: 'الربط والتنظيم', range: 'تنوّع التراكيب'},
  str: {
    accurate: 'لغتك دقيقة: أخطاء شائعة قليلة جدًا.', conn: 'استعملت أدوات ربط جيدة: {list}.', vocab: 'استعملت كلمات دقيقة ومتقدمة: {list}.',
    struct: 'استعملت تراكيب متنوعة: {list}.', length: 'طول إجابتك مناسب للمهمة.', start: 'أكملت المهمة. واصل التدرّب لتضيف تفاصيل أكثر.'
  },
  tip: {
    grammar: 'راجع كل فعل: هل يتوافق مع فاعله (he goes، they go)؟ وهل هو في الزمن الصحيح؟',
    vocab: 'حاول استعمال كلمات أدق بدل الكلمات الشائعة جدًا، مثلًا enormous بدل very big.',
    conn: 'اربط أفكارك بأدوات ربط مثل however و although و for example و as a result.',
    length: 'اكتب أو تكلّم أكثر: حاول الوصول إلى {min} كلمة على الأقل، مع أمثلة وأسباب.',
    next: ['الخطوة التالية: صف يومك بالماضي البسيط (I went, I saw, I ate).','الخطوة التالية: قارن بين الأشياء (bigger than, the best) وتحدث عن خططك بـ going to.','الخطوة التالية: استعمل المضارع التام (I have lived here since…) والجمل الموصولة بـ who و which.','الخطوة التالية: استعمل الجمل الشرطية (If I had known, I would have…) والمبني للمجهول.','الخطوة التالية: أضف أدوات ربط متقدمة (nevertheless, furthermore) ومفردات أكثر رسمية.','الخطوة التالية: جرّب القلب للتوكيد (Not only…, Rarely have I…) والتعابير الاصطلاحية.']
  },
  struct: {continuous: 'الأزمنة المستمرة', past: 'أزمنة الماضي', future: 'صيغ المستقبل', frequency: 'ظروف التكرار', comparative: 'المقارنة', modal: 'الأفعال الناقصة', time: 'جمل الزمن', relative: 'الجمل الموصولة', perfect: 'الأزمنة التامة', passive: 'المبني للمجهول', conditional: 'الجمل الشرطية', perfectModal: 'الأفعال الناقصة التامة', inversion: 'القلب'},
  rep: {
    est: 'مستواك التقديري', part: 'مستواك في هذا الجزء', none: 'الإجابات غير كافية', noneP: 'أجب على جزء واحد على الأقل لتحصل على مستوى.',
    time: 'الوقت: {m} دقيقة و {s} ثانية.', note: 'هذه نتيجة تقديرية وليست شهادة رسمية.',
    again: 'أعد الاختبار الكامل', practise: 'تدرّب بالتحديات', bySkill: 'حسب المهارة', na: 'تم تخطيه',
    review: 'راجع أخطاءك', reviewN: '{n} للمراجعة. أُضيفت أيضًا إلى تحدي مراجعة الأخطاء.', your: 'إجابتك:', correct: 'الصحيح:', noAns: 'لا شيء'
  },
  ch: {
    title: 'التحديات', sub: 'كل إجابة تُصحَّح فورًا. كل إجابة صحيحة تعطيك 10 نقاط.',
    toReview: 'أخطاء للمراجعة', daily: 'تحدي اليوم', dailyText: '10 أسئلة قريبة من مستواك. عد كل يوم لتحافظ على سلسلتك.', dailyDone: 'أنهيت تحدي اليوم. عد غدًا!',
    review: 'راجع أخطائي', reviewText: '{n} أسئلة أخطأت فيها. أجب عليها بشكل صحيح لتزيلها.', reviewEmpty: 'لا توجد أخطاء للمراجعة بعد.',
    path: 'مسار المستويات', pathSub: 'احصل على 8 من 10 لتربح نجمة وتفتح المستوى التالي. 9 تعطيك نجمتين، و 10 تعطيك ثلاث نجوم.',
    start: 'ابدأ', retry: 'حاول مجددًا', locked: 'انجح في {l} لفتحه'
  },
  qz: {
    level: 'تحدي المستوى {l}', daily: 'تحدي اليوم', review: 'مراجعة أخطائي',
    pass: 'نجحت في المستوى!', fail: 'ليس بعد. تحتاج 8 من 10.', doneMsg: 'أكملت التحدي!', xp: '+{n} نقطة',
    again: 'حاول مجددًا', nextLevel: 'انتقل إلى {l}', back: 'العودة إلى التحديات', score: '{n} صحيحة',
    right: 'صحيح!', wrong: 'ليس تمامًا.', correctIs: 'الإجابة الصحيحة هي', see: 'اعرض نتيجتي'
  },
  pr: {
    title: 'تقدّمك', sub: 'محفوظ في هذا المتصفح فقط. كل جهاز أو متصفح يحفظ تقدّمه وحده.',
    xp: 'نقطة', streak: 'أيام متتالية', answered: 'سؤال تمت الإجابة عليه', acc: 'نسبة الصواب', best: 'أفضل مستوى',
    chart: 'مستواك عبر الزمن', chartEmpty: 'خذ الاختبار الكامل لترى مستواك هنا.', stars: 'نجوم التحديات',
    hist: 'كل الاختبارات', date: 'التاريخ', test: 'الاختبار', overall: 'المستوى العام', full: 'الاختبار الكامل', none: 'لا توجد اختبارات بعد.',
    clear: 'احذف تقدّمي', clearQ: 'هل تريد حذف كل نتائجك ونقاطك ونجومك؟ لا يمكن التراجع عن ذلك.', del: 'حذف', cancel: 'إلغاء'
  }
}
};
