// ============================================================================
// Compiler Lab Exam Review Data (Pages 1–9) — Student-Friendly Edition
// ============================================================================

// Short 1-word theme names for compact header combo box + era metadata
export const THEMES = [
  {
    id: 'liquid-glass',
    label: 'Liquid',
    era: 'Apple Liquid Glass',
    years: '2025 – 2026',
    desc: 'زجاج بصري سائل شفاف مع انكسار ضوئي حقيقي، لمعان حواف تفاعلي، وعدسة تنقل مرنة مثل iOS 26'
  },
  {
    id: 'bento-minimal',
    label: 'Minimal',
    era: 'Bento Minimalism',
    years: '2023 – 2026',
    desc: 'بساطة شبكية فائقة الدقة، مساحات بيضاء متزنة، حدود شعرية ناعمة وتباين طباعي هادئ'
  },
  {
    id: 'glassmorphism',
    label: 'Glass',
    era: 'Glassmorphism',
    years: '2020 – 2023',
    desc: 'ألواح أكريليك ضبابية مطفية بملمس حبيبي خفيف فوق كرات لونية متوهجة'
  },
  {
    id: 'neumorphism',
    label: 'Soft',
    era: 'Neumorphism (Soft UI)',
    years: '2019 – 2021',
    desc: 'أسطح بارزة ومنحوتة من نفس خامة الخلفية بظلال إضاءة مزدوجة ناعمة تنغمس عند الضغط'
  },
  {
    id: 'neo-brutalism',
    label: 'Brutal',
    era: 'Neo-Brutalism',
    years: '2021 – 2024',
    desc: 'حدود سوداء سميكة، ظلال صلبة حادة، ألوان جريئة فاقعة وفيزياء ضغط ميكانيكية فورية'
  },
  {
    id: 'material',
    label: 'Material',
    era: 'Google Material Design',
    years: '2014 – 2020',
    desc: 'فيزياء الورق والارتفاعات الواقعية مع تموّج الحبر التفاعلي (Ink Ripple) عند اللمس'
  },
  {
    id: 'flat-design',
    label: 'Flat',
    era: 'Flat Design / Metro',
    years: '2012 – 2015',
    desc: 'ألوان صريحة مسطحة بالكامل، زوايا هندسية حادة، بلا ظلال ولا تدرجات ولا زخرفة'
  },
  {
    id: 'cyberpunk',
    label: 'Cyber',
    era: 'Cyberpunk Terminal HUD',
    years: '2020s',
    desc: 'واجهات مستقبلية بزوايا مشطوفة، خطوط مسح CRT، وتوهج نيون سيان وماجنتا'
  },
  {
    id: 'skeuomorphism',
    label: 'Classic',
    era: 'Skeuomorphism (iOS 6 / Aqua)',
    years: '2007 – 2012',
    desc: 'محاكاة الخامات الواقعية: جلد مخيط، ورق كتان دافئ، وأزرار زجاجية لامعة (Aqua Gloss)'
  },
  {
    id: 'web-1995',
    label: 'Retro95',
    era: 'Windows 95 / Web 1.0',
    years: '1995 – 1999',
    desc: 'نوافذ رمادية كلاسيكية بحواف ثلاثية الأبعاد مزدوجة وأزرار إغلاق وتصغير حقيقية'
  }
];

// ============================================================================
// Question 1 Data (Pages 1–4 / Original Pages 4, 5, 7, 8)
// ============================================================================

export const COMPILATION_PIPELINE = [
  {
    step: 1,
    name: 'Source Code',
    nameAr: 'الكود المصدري',
    example: 'a = b + c * d',
    tool: 'المدخل الأول',
    desc: 'السطر البرمجي الذي يكتبه المبرمج. هنا مثلاً نريد حساب c * d أولاً ثم جمعه مع b وتخزين الناتج في a.'
  },
  {
    step: 2,
    name: 'Lexical Analyzer (Lex)',
    nameAr: 'المحلل المعجمي (Scanner)',
    example: 'id1 = id2 + id3 * id4',
    tool: 'Lex + patterns',
    desc: 'يقرأ Lex ملف الأنماط (patterns) ويولّد Scanner بلغة C. يقطّع الكود إلى Tokens (تمثيلات رقمية)، ويسجّل أسماء المتغيرات في جدول الرموز (Symbol Table) مع نوعها وموقعها بالذاكرة.'
  },
  {
    step: 3,
    name: 'Syntax Analyzer (Yacc)',
    nameAr: 'المحلل النحوي (Parser)',
    example: 'Syntax Tree (= , + , *)',
    tool: 'Yacc + grammar',
    desc: 'يقرأ Yacc ملف القواعد (grammar) ويولّد Parser بلغة C. يتأكد من صحة التركيب ويبني شجرة الإعراب (Syntax Tree) التي تضبط أولوية العمليات (الضرب * قبل الجمع +).'
  },
  {
    step: 4,
    name: 'Code Generator',
    nameAr: 'مولّد الكود',
    example: 'load id3 → mul id4 → add id2 → store id1',
    tool: 'Depth-First Walk',
    desc: 'يمر على الشجرة بطريقة البحث بالعمق أولاً (Depth-First Walk) ليولّد كود التجميع (Assembly) أو كود الآلة (Machine Code).'
  }
];

export const BUILD_COMMANDS = [
  {
    step: '1',
    cmd: 'yacc -d bas.y',
    outputs: 'y.tab.h , y.tab.c',
    desc: 'يقرأ القواعد من bas.y ويولّد دالة yyparse داخل y.tab.c. انتبه للخيار -d: هو الذي يولّد ملف تعريفات التوكنز y.tab.h!'
  },
  {
    step: '2',
    cmd: 'lex bas.l',
    outputs: 'lex.yy.c',
    desc: 'يقرأ الأنماط من bas.l (الذي يضمّن y.tab.h) ويولّد دالة yylex داخل ملف lex.yy.c.'
  },
  {
    step: '3',
    cmd: 'cc lex.yy.c y.tab.c -obas.exe',
    outputs: 'bas.exe',
    desc: 'يترجم ويربط الملفين لإنتاج الكومبايلر bas.exe. عند التشغيل: main تستدعي yyparse، و yyparse تستدعي yylex تلقائياً لكل Token.'
  }
];

export const LEX_TABLE_1 = [
  { meta: '.', matches: 'any character except newline', ar: 'أي حرف واحد ما عدا السطر الجديد', good: 'a , 5 , @', bad: 'سطر جديد \\n', regex: '^.$', sample: 'a' },
  { meta: '\\n', matches: 'newline', ar: 'سطر جديد فقط', good: '\\n', bad: 'a', regex: '^\\n$', sample: '\n' },
  { meta: '*', matches: 'zero or more copies', ar: 'صفر أو أكثر من الرمز السابق', good: 'a , ab , abbb', bad: 'ac', regex: '^ab*$', sample: 'abbb' },
  { meta: '+', matches: 'one or more copies', ar: 'واحد أو أكثر من الرمز السابق', good: 'ab , abbb', bad: 'a (صفر غير مقبول)', regex: '^ab+$', sample: 'ab' },
  { meta: '?', matches: 'zero or one copy', ar: 'صفر أو مرة واحدة (اختياري)', good: 'a , ab', bad: 'abb', regex: '^ab?$', sample: 'a' },
  { meta: '^', matches: 'beginning of line', ar: 'بداية السطر (لكن أول حرف داخل [] يعني نفي!)', good: 'abc في البداية', bad: 'xabc', regex: '^abc', sample: 'abc' },
  { meta: '$', matches: 'end of line', ar: 'نهاية السطر', good: 'xyzabc', bad: 'abcx', regex: 'abc$', sample: 'xyzabc' },
  { meta: 'a|b', matches: 'a or b', ar: 'إما a أو b', good: 'a , b', bad: 'ab , c', regex: '^(a|b)$', sample: 'b' },
  { meta: '(ab)+', matches: 'one or more copies of ab (grouping)', ar: 'تكرار المجموعة ab مرة أو أكثر', good: 'ab , abab', bad: 'aba', regex: '^(ab)+$', sample: 'abab' },
  { meta: '"a+b"', matches: 'literal "a+b" (C escapes still work)', ar: 'النص الحرفي a+b كما هو بدون معنى خاص لـ +', good: 'a+b', bad: 'ab , aab', regex: '^a\\+b$', sample: 'a+b' },
  { meta: '[]', matches: 'character class', ar: 'حرف واحد فقط مما بداخل الأقواس المربعة', good: 'a أو b أو c', bad: 'ab (حرفين)', regex: '^[abc]$', sample: 'b' }
];

export const LEX_TABLE_2 = [
  { expr: 'abc', matches: 'abc', ar: 'النص abc حرفياً فقط', good: 'abc', bad: 'ab', jsRegex: '^abc$', sample: 'abc' },
  { expr: 'abc*', matches: 'ab abc abcc abccc ...', ar: 'ab متبوعة بصفر أو أكثر من c (النجمة على c فقط!)', good: 'ab , abc , abcc', bad: 'ac', jsRegex: '^abc*$', sample: 'ab' },
  { expr: 'abc+', matches: 'abc abcc abccc ...', ar: 'ab متبوعة بواحد أو أكثر من c', good: 'abc , abcc', bad: 'ab', jsRegex: '^abc+$', sample: 'abcc' },
  { expr: 'a(bc)+', matches: 'abc abcbc abcbcbc ...', ar: 'a متبوعة بتكرار bc مرة أو أكثر', good: 'abc , abcbc', bad: 'a', jsRegex: '^a(bc)+$', sample: 'abcbc' },
  { expr: 'a(bc)?', matches: 'a abc', ar: 'إما a وحدها، أو abc مرة واحدة فقط', good: 'a , abc', bad: 'abcbc', jsRegex: '^a(bc)?$', sample: 'a' },
  { expr: '[abc]', matches: 'one of: a, b, c', ar: 'حرف واحد فقط: a أو b أو c', good: 'a , b , c', bad: 'ab', jsRegex: '^[abc]$', sample: 'b' },
  { expr: '[a-z]', matches: 'any letter, a-z', ar: 'أي حرف صغير من a إلى z (الشرطة بين حرفين = مدى)', good: 'm , z', bad: 'M , 5', jsRegex: '^[a-z]$', sample: 'm' },
  { expr: '[a\\-z]', matches: 'one of: a, -, z', ar: 'حرف واحد من: a أو الشرطة - أو z (تم تهريب - بـ \\)', good: 'a , - , z', bad: 'm', jsRegex: '^[a\\-z]$', sample: '-' },
  { expr: '[-az]', matches: 'one of: -, a, z', ar: 'حرف واحد من: - أو a أو z (الشرطة بالبداية = حرف عادي)', good: '- , a , z', bad: 'b', jsRegex: '^[-az]$', sample: '-' },
  { expr: '[A-Za-z0-9]+', matches: 'one or more alphanumeric', ar: 'حرف أو رقم واحد أو أكثر', good: 'Lab2026', bad: 'lab_1', jsRegex: '^[A-Za-z0-9]+$', sample: 'Lab2026' },
  { expr: '[ \\t\\n]+', matches: 'whitespace', ar: 'مسافة أو Tab أو سطر جديد (واحد أو أكثر)', good: '   ', bad: 'a', jsRegex: '^[ \\t\\n]+$', sample: '   ' },
  { expr: '[^ab]', matches: 'anything except: a, b', ar: 'أي حرف واحد ما عدا a و b (^ بأول [] = نفي)', good: 'c , 9 , $', bad: 'a , b', jsRegex: '^[^ab]$', sample: 'z' },
  { expr: '[a^b]', matches: 'one of: a, ^, b', ar: 'حرف واحد من: a أو ^ أو b (^ بالوسط = حرف عادي!)', good: 'a , ^ , b', bad: 'c', jsRegex: '^[a^b]$', sample: '^' },
  { expr: '[a|b]', matches: 'one of: a, |, b', ar: 'حرف واحد من: a أو | أو b (| داخل [] = حرف عادي!)', good: 'a , | , b', bad: 'ab', jsRegex: '^[a|b]$', sample: '|' },
  { expr: 'a|b', matches: 'one of: a, b', ar: 'إما a أو b (هنا | يعمل كـ OR)', good: 'a , b', bad: '|', jsRegex: '^(a|b)$', sample: 'a' }
];

export const LEX_PREDEFINED = [
  { name: 'ECHO', type: 'Macro', desc: 'يطبع النص المطابق إلى yyout (افتراضياً stdout). تعريفه: fwrite(yytext, yyleng, 1, yyout)' },
  { name: 'yytext', type: 'char *', desc: 'مؤشر يشير إلى النص الذي تمت مطابقته (ينتهي بـ NULL).' },
  { name: 'yyleng', type: 'int', desc: 'عدد حروف (طول) النص المطابق في yytext.' },
  { name: 'yyout', type: 'FILE *', desc: 'ملف المخرجات وافتراضياً هو stdout (والمدخلات stdin).' },
  { name: 'yywrap()', type: 'Function', desc: 'تُستدعى عند انتهاء المدخلات: ترجع 1 عند الانتهاء، أو 0 لو في ملفات أخرى.' },
  { name: 'yylex()', type: 'Function', desc: 'دالة تشغيل المحلل المعجمي، يستدعيها main أو yyparse تلقائياً.' }
];

export const Q1_QUIZ = [
  {
    q: 'ما الملف الذي يولّده الأمر `yacc -d bas.y` ليحوي تعريفات التوكنز (Token Definitions)؟',
    options: ['y.tab.h', 'lex.yy.c', 'bas.exe', 'yywrap.h'],
    correct: 0,
    explain: 'الخيار -d في أمر yacc -d bas.y يولّد ملف y.tab.h الذي يحتوي تعريفات التوكنز ليستخدمها Lex.'
  },
  {
    q: 'لماذا لا يستطيع Lex التعرف على الأقواس المتداخلة مثل `(( ))`؟',
    options: [
      'لأنه يعتمد على FSA فقط بدون Stack، بعكس Yacc الذي يضيف Stack',
      'لأن Lex لا يدعم الأقواس في التعابير النمطية',
      'لأن Lex يعمل على لغة Python فقط',
      'لأن Lex لا يملك دالة yylex'
    ],
    correct: 0,
    explain: 'Lex يبني FSA (حالات وانتقالات بدون Stack)، بينما Yacc يضيف Stack للـ FSA ولذلك يعالج التداخل بسهولة.'
  },
  {
    q: 'أي من النصوص التالية يطابق التعبير `abc*` في جدول Table 2؟',
    options: ['ab و abc و abcc', 'abc و abcc فقط (لا يطابق ab)', 'ababc فقط', 'a و b و c فقط'],
    correct: 0,
    explain: 'الرمز * يطبق على الحرف السابق له مباشرة وهو c (صفر أو أكثر)، لذلك ab مقبولة (صفر من c)!'
  },
  {
    q: 'ما الفرق بين `[^ab]` و `[a^b]`؟',
    options: [
      '[^ab] يطابق أي حرف ما عدا a و b، بينما [a^b] يطابق a أو ^ أو b',
      'كلاهما يعنيان نفي a و b',
      '[a^b] يعني بداية السطر',
      '[^ab] يطابق النص ab فقط'
    ],
    correct: 0,
    explain: 'داخل [] الرمز ^ يعني النفي فقط إذا جاء أول حرف! إذا جاء في الوسط مثل [a^b] يصبح حرفاً عادياً.'
  },
  {
    q: 'ما الفرق بين `[a|b]` و `a|b`؟',
    options: [
      '[a|b] يطابق a أو | أو b، بينما a|b يطابق a أو b فقط',
      'كلاهما متطابقان تماماً',
      '[a|b] يطابق النص a|b كاملاً',
      'a|b يطابق الرمز | أيضاً'
    ],
    correct: 0,
    explain: 'داخل الأقواس المربعة [] يفقد الرمز | معناه الخاص كـ OR ويصبح حرفاً عادياً يمكن مطابقته.'
  },
  {
    q: 'إذا طابق نمطان نفس النص في Lex، أي واحد يفوز؟',
    options: [
      'أطول مطابقة (Longest Match)، وعند التساوي يُختار المكتوب أولاً',
      'أقصر مطابقة دائماً',
      'النمط الأخير في الملف',
      'يحدث خطأ ويتوقف البرنامج'
    ],
    correct: 0,
    explain: 'قاعدة Lex (ص 8): Longest match wins، وإذا تساوى الطول يُختار النمط الأول في الترتيب.'
  },
  {
    q: 'ما هو أقصر ملف Lex صالح للعمل، وماذا يفعل؟',
    options: [
      'يحتوي على %% فقط، وينسخ المدخلات من stdin إلى stdout حرفاً بحرف',
      'ملف فارغ تماماً بدون أي رمز',
      'ملف يحتوي على main() فقط',
      'ملف يحتوي على ECHO فقط'
    ],
    correct: 0,
    explain: 'قسم القواعد إلزامي لذلك %% هي الحد الأدنى، والإجراء الافتراضي هو ECHO لنسخ المدخلات للمخرجات.'
  },
  {
    q: 'ما وظيفة `yytext` و `yyleng` في Lex؟',
    options: [
      'yytext مؤشر للنص المطابق، و yyleng طول النص المطابق',
      'yytext ملف المخرجات، و yyleng عدد الأسطر',
      'yytext اسم الملف، و yyleng عدد التوكنز',
      'yytext دالة البداية، و yyleng رقم الخطأ'
    ],
    correct: 0,
    explain: 'yytext يحمل النص الذي طابق النمط (NULL-terminated)، و yyleng يحمل طوله.'
  },
  {
    q: 'ما التعبير الذي يطابق `a` و `abc` فقط (ولا يطابق `abcbc`)؟',
    options: ['a(bc)?', 'a(bc)+', 'a(bc)*', 'abc?'],
    correct: 0,
    explain: 'علامة ? تعني صفر أو مرة واحدة للمجموعة (bc)، فينتج إما a أو abc فقط.'
  },
  {
    q: 'كيف يتم استدعاء الدوال عند تشغيل الكومبايلر الناتج من Lex و Yacc؟',
    options: [
      'main() تستدعي yyparse()، و yyparse() تستدعي yylex() تلقائياً لكل Token',
      'yylex() تستدعي yyparse() في النهاية',
      'yywrap() تستدعي main() تلقائياً',
      'لا توجد علاقة بين yyparse و yylex'
    ],
    correct: 0,
    explain: 'كما في ص 5: main تستدعي yyparse، و yyparse تستدعي yylex تلقائياً لجلب التوكنز واحداً تلو الآخر.'
  }
];

export const Q2_PRESETS = [
  { label: 'مثال ص 5: 19 + 97 * 8.9', expr: '19 + 97 * 8.9', mode: 'rightmost', terminal: 'num' },
  { label: 'السبورة ص 6-7: 6 + 7 / 2', expr: '6 + 7 / 2', mode: 'rightmost', terminal: 'id' },
  { label: 'تدريب: 5 * 3 + 8 - 2', expr: '5 * 3 + 8 - 2', mode: 'rightmost', terminal: 'num' },
  { label: 'بأقواس: (4 + 6) * 2', expr: '(4 + 6) * 2', mode: 'leftmost', terminal: 'num' }
];

export const Q3_PRESETS = [
  { label: 'مثال الملزمة ص 8-9: (a|b)*abb', regex: '(a|b)*abb' },
  { label: 'تدريب: (a|b)*a', regex: '(a|b)*a' },
  { label: 'تدريب: a(a|b)*b', regex: 'a(a|b)*b' },
  { label: 'تدريب: (a|b)*aba', regex: '(a|b)*aba' },
  { label: 'تدريب: ab*a', regex: 'ab*a' }
];
