import type { SlideTheme } from '../components/IslamicOrnaments';
import type { TriText } from '../i18n/LanguageContext';

export interface AnimationCue {
  step: number;
  effect: 'Fade In' | 'Float In' | 'Wipe' | 'Appear' | 'Zoom';
  label: TriText;
  target: TriText;
}

export interface MultiSlideMeta {
  id: number;
  section: TriText;
  title: TriText;
  questionLabel: TriText;
  questions: number[];
  theme: SlideTheme;
  totalSteps: number;
  presenterNote: TriText;
  animationPlan: AnimationCue[];
  /** Chapter number (1–5) used by the Professional Model top breadcrumb bar */
  chapterIndex?: number;
  /** Corresponding slide in the opposite deck model for smooth cross-linking */
  linkedSlideId?: number;
}

export const BOOK_TITLE: TriText = {
  ar: 'الجواهر الكلامية في إيضاح العقيدة الإسلامية',
  en: 'Al-Jawāhir al-Kalāmiyyah fī Īḍāḥ al-‘Aqīdah al-Islāmiyyah',
  ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ ഫീ ഈളാഹിൽ അഖീദതിൽ ഇസ്‌ലാമിയ്യ',
};

export const BOOK_TOPIC: TriText = {
  ar: 'اليوم الآخر',
  en: 'The Hereafter',
  ml: 'അന്ത്യദിനം',
};

export const REF_RANGE: TriText = {
  ar: 'الأسئلة ٦٠ – ٧٨',
  en: 'Questions 60 – 78',
  ml: 'ചോദ്യങ്ങൾ 60 – 78',
};

export const AUDIENCE_LABEL: TriText = {
  ar: 'لطلاب العلم الشرعي',
  en: 'For Students of Islamic Knowledge',
  ml: 'ഇസ്‌ലാമിക വിജ്ഞാന വിദ്യാർത്ഥികൾക്കായി',
};

export const ACADEMIC_BADGE: TriText = {
  ar: 'عرض تعليمي أكاديمي في العقيدة الإسلامية',
  en: 'Academic Islamic Creed Presentation',
  ml: 'ഇസ്‌ലാമിക വിശ്വാസശാസ്ത്ര പഠന അവതരണം',
};

const FX = {
  fade: { ar: 'تلاشي', en: 'Fade In', ml: 'ഫേഡ് ഇൻ' },
  float: { ar: 'تحليق', en: 'Float In', ml: 'ഫ്ലോട്ട് ഇൻ' },
  wipe: { ar: 'مسح', en: 'Wipe', ml: 'വൈപ്പ്' },
  appear: { ar: 'ظهور', en: 'Appear', ml: 'തെളിയൽ' },
  zoom: { ar: 'تكبير', en: 'Zoom', ml: 'സൂം' },
} as const;

/* ──────────────────────────────────────────────────────────────────────────
   ALL 19 TEXTBOOK QUESTIONS (60–78) — VERBATIM ARABIC + ENGLISH + MALAYALAM
   ────────────────────────────────────────────────────────────────────────── */
export const Q_CONTENT = {
  60: {
    q: {
      ar: 'ما اليوم الآخر، وما معنى الإيمان به؟',
      en: 'What is the Last Day (al-Yawm al-Ākhir), and what is the meaning of believing in it?',
      ml: 'അന്ത്യദിനം (യൗമുൽ ആഖിർ) എന്നാൽ എന്ത്? അതിലുള്ള വിശ്വാസത്തിന്റെ അർത്ഥമെന്ത്?',
    },
    syncloLead: {
      ar: 'أما اليوم الآخر فهو يوم عظيم الأهوال، تشيب فيه الأطفال.',
      en: 'As for the Last Day, it is a day of tremendous terrors in which children will turn grey-haired.',
      ml: 'അന്ത്യദിനം എന്നത് കുട്ടികൾ പോലും നരച്ചുപോകുന്ന അതിഭയങ്കരമായ വിപത്തുകളുള്ള ഒരു ദിവസമാണ്.',
    },
    part1: {
      ar: 'أما اليوم الآخر فهو يوم عظيم الأهوال، تشيب فيه الأطفال. تقوم الناس فيه من قبورهم، ويحشرون إلى صعيدٍ واحدٍ للحساب، ثم يؤول أمرهم إلى النعيم أو العذاب.',
      en: 'As for the Last Day, it is a day of tremendous terrors in which children will turn grey-haired. On it, people will rise from their graves and be gathered onto a single plain for reckoning; then their affair will end in either bliss or punishment.',
      ml: 'അന്ത്യദിനം എന്നത് കുട്ടികൾ പോലും നരച്ചുപോകുന്ന അതിഭയങ്കരമായ വിപത്തുകളുള്ള ഒരു ദിവസമാണ്. അന്ന് ജനങ്ങൾ തങ്ങളുടെ ഖബറുകളിൽ നിന്ന് എഴുന്നേൽക്കുകയും വിചാരണയ്ക്കായി ഒരൊറ്റ മൈതാനത്തേക്ക് ഒരുമിച്ചുകൂട്ടപ്പെടുകയും ചെയ്യും. തുടർന്ന് അവരുടെ പര്യവസാനം സുഖാനുഗ്രഹത്തിലേക്കോ ശിക്ഷയിലേക്കോ ആയിത്തീരും.',
    },
    part2: {
      ar: 'وأما الإيمان به فهو التصديق بأنه لا بُدَّ أن يأتي وأن يظهر فيه جميع ما وَرَدَ في القرآن والحديث في شأنه.',
      en: 'As for believing in it, it is firm conviction that it will inevitably come and that everything reported in the Qur’an and Hadith concerning it will certainly appear.',
      ml: 'അതിലുള്ള വിശ്വാസമെന്നത്, ആ ദിവസം നിശ്ചയമായും വന്നെത്തുമെന്നും അതിനെക്കുറിച്ച് ഖുർആനിലും ഹദീസിലും വന്നിട്ടുള്ള സകല കാര്യങ്ങളും അന്ന് വെളിപ്പെടുമെന്നും ദൃഢമായി സത്യപ്പെടുത്തലാണ്.',
    },
  },
  61: {
    q: {
      ar: 'ماذا تعتقد في اليوم الآخر وما يتعلق به؟',
      en: 'What do you believe regarding the Last Day and what is connected to it?',
      ml: 'അന്ത്യദിനത്തെക്കുറിച്ചും അതുമായി ബന്ധപ്പെട്ട കാര്യങ്ങളെക്കുറിച്ചും നീ എന്താണ് വിശ്വസിക്കുന്നത്?',
    },
    steps: [
      {
        label: { ar: 'المرحلة الأولى', en: 'Stage 1', ml: 'ഘട്ടം 1' },
        text: {
          ar: 'أعتقد أولاً بسؤال القبر،',
          en: 'First, I believe in the questioning of the grave,',
          ml: 'ഒന്നാമതായി ഖബറിലെ ചോദ്യത്തിൽ ഞാൻ വിശ്വസിക്കുന്നു,',
        },
      },
      {
        label: { ar: 'المرحلة الثانية', en: 'Stage 2', ml: 'ഘട്ടം 2' },
        text: {
          ar: 'ثم بنعيمه أو عذابه،',
          en: 'then in its bliss or its punishment,',
          ml: 'തുടർന്ന് ഖബറിലെ സുഖാനുഗ്രഹത്തിലോ ശിക്ഷയിലോ,',
        },
      },
      {
        label: { ar: 'المرحلة الثالثة', en: 'Stage 3', ml: 'ഘട്ടം 3' },
        text: {
          ar: 'ثم بحشر الأجساد، وأن الخلق كما بدىء يُعاد،',
          en: 'then in the resurrection of bodies, and that creation is restored as it was begun,',
          ml: 'തുടർന്ന് ശരീരങ്ങളുടെ പുനരുത്ഥാനത്തിലും സൃഷ്ടിപ്പ് ആദ്യം പോലെ ആവർത്തിക്കപ്പെടും എന്നതിലും,',
        },
      },
      {
        label: { ar: 'المرحلة الرابعة', en: 'Stage 4', ml: 'ഘട്ടം 4' },
        text: {
          ar: 'ثم بالحساب والميزان،',
          en: 'then in the Reckoning and the Scale (al-Mīzān),',
          ml: 'തുടർന്ന് വിചാരണയിലും (ഹിസാബ്) തുലാസിലും (മീസാൻ),',
        },
      },
      {
        label: { ar: 'المرحلة الخامسة', en: 'Stage 5', ml: 'ഘട്ടം 5' },
        text: {
          ar: 'ثم بإعطاء الكتاب إما باليمين وإما بالشمال،',
          en: 'then in the giving of the Book—in the right hand or the left,',
          ml: 'തുടർന്ന് കർമ്മരേഖ വലതുകയ്യിലോ ഇടതുകയ്യിലോ നൽകപ്പെടുന്നതിലും,',
        },
      },
      {
        label: { ar: 'المرحلة السادسة', en: 'Stage 6', ml: 'ഘട്ടം 6' },
        text: {
          ar: 'ثم بالصراط',
          en: 'then in the Bridge (aṣ-Ṣirāṭ),',
          ml: 'തുടർന്ന് സ്വിറാത്വ് പാലത്തിലും,',
        },
      },
    ],
    finalStage: {
      label: { ar: 'المرحلة السابعة · المآل الأخير', en: 'Stage 7 · Final Abode', ml: 'ഘട്ടം 7 · അന്തിമ വാസസ്ഥലം' },
      text: {
        ar: 'ثم بدخول المؤمنين الجنة دار النعيم. ودخول الكافرين جهنم دار العذاب الأليم.',
        en: 'and then in the entry of the believers into Paradise, the abode of bliss, and the entry of the disbelievers into Hellfire, the abode of painful punishment.',
        ml: 'തുടർന്ന് സത്യവിശ്വാസികൾ സുഖാനുഗ്രഹത്തിന്റെ ഭവനമായ സ്വർഗ്ഗത്തിൽ പ്രവേശിക്കുന്നതിലും, സത്യനിഷേധികൾ വേദനയേറിയ ശിക്ഷയുടെ ഭവനമായ നരകത്തിൽ പ്രവേശിക്കുന്നതിലും ഞാൻ വിശ്വസിക്കുന്നു.',
      },
    },
  },
  62: {
    q: {
      ar: 'كيف اعتقادك بسؤال القبر ثم نعيمه أو عذابه؟',
      en: 'What is your belief concerning the questioning in the grave, and then its bliss or punishment?',
      ml: 'ഖബറിലെ ചോദ്യത്തെക്കുറിച്ചും തുടർന്നുള്ള സുഖാനുഗ്രഹത്തെയോ ശിക്ഷയെയോ കുറിച്ചുള്ള നിന്റെ വിശ്വാസം എങ്ങനെയാണ്?',
    },
    soulReturn: {
      ar: 'أعتقد أن الميت إذا وضع في قبره تُعَادُ رُوحُه إلى جسده بقدرِ ما يَفْهمُ الخطاب، ويرد الجواب',
      en: 'I believe that when a deceased person is placed in their grave, their soul is returned to their body to the extent needed to understand the address and return an answer.',
      ml: 'മരണപ്പെട്ട വ്യക്തിയെ ഖബറിൽ വെച്ചുകഴിഞ്ഞാൽ, സംസാരം മനസ്സിലാക്കാനും മറുപടി നൽകാനും ആവശ്യമായ അളവിൽ അവന്റെ ആത്മാവ് ശരീരത്തിലേക്ക് മടക്കപ്പെടും എന്ന് ഞാൻ വിശ്വസിക്കുന്നു.',
    },
    angelsIntro: {
      ar: 'ثم يأتيه مَلَكَانِ فَيَسْأَلانه عن:',
      en: 'Then two angels come to them and question them about:',
      ml: 'തുടർന്ന് രണ്ട് മലക്കുകൾ അവന്റെ അടുക്കൽ വരികയും ഇവയെക്കുറിച്ച് ചോദ്യം ചെയ്യുകയും ചെയ്യും:',
    },
    topics: [
      { ar: 'ربه', en: 'Their Lord', ml: 'അവന്റെ രക്ഷിതാവ്' },
      { ar: 'ونبيه', en: 'Their Prophet', ml: 'അവന്റെ പ്രവാചകൻ' },
      { ar: 'وعن دينه الذي كان عليه،', en: 'The religion they followed', ml: 'അവൻ നിലകൊണ്ടിരുന്ന മതം' },
      {
        ar: 'وعن الفرائض التي كان أمره الله تعالى بأدائها.',
        en: 'The obligations Allah Almighty commanded them to fulfill.',
        ml: 'അല്ലാഹു കൽപ്പിച്ച നിർബന്ധ കടമകൾ.',
      },
    ],
    believerBody: {
      ar: 'فإن كان الميت من الذين آمنوا وعملوا الصالحات أجاب عن السؤال بتوفيق الله تعالى أحسن جواب، من غير خوف منهما ولا اضطراب فيكشف الله عن بصره ويفتح له باباً من أبواب الجنة فيحظى بالنعيم العظيم ويُقال له :',
      en: 'If the deceased is among those who believed and did righteous deeds, they answer—by Allah’s guidance—with the finest reply, without fear or distress. Allah unveils their sight and opens a gate of Paradise for them, so they enjoy immense bliss, and it is said to them:',
      ml: 'മരിച്ചയാൾ സത്യവിശ്വാസം സ്വീകരിക്കുകയും സൽകർമ്മങ്ങൾ പ്രവർത്തിക്കുകയും ചെയ്തവനാണെങ്കിൽ, ഭയമോ പരിഭ്രമമോ കൂടാതെ അല്ലാഹുവിന്റെ തൗഫീഖ് കൊണ്ട് ഏറ്റവും മികച്ച മറുപടി നൽകും. അപ്പോൾ അല്ലാഹു അവന്റെ കാഴ്ചയിൽ നിന്ന് മറ നീക്കി സ്വർഗ്ഗത്തിന്റെ ഒരു വാതിൽ തുറന്നുകൊടുക്കുകയും അവൻ മഹത്തായ സുഖാനുഗ്രഹം അനുഭവിക്കുകയും ചെയ്യും. അവനോട് പറയപ്പെടും:',
    },
    believerQuote: {
      ar: '«هذا جزاء من كان في دنياه على الصراط المستقيم.»',
      en: '“This is the reward of one who remained upon the straight path in their worldly life.”',
      ml: '“ഇഹലോകത്ത് നേർമാർഗ്ഗത്തിൽ നിലകൊണ്ടവന്റെ പ്രതിഫലമാണിത്.”',
    },
    disbelieverBody: {
      ar: 'وإن كان الميت كافراً أو منافقاً يدهش ولا يدري ما يقول في الجواب فيعذبانه حينئذ أشدَّ العذاب. ويُكشف عن بصره فيفتح له باب من أبواب جهنم. وتنوع له أنواع العذاب والألم ويقولان له:',
      en: 'If the deceased is a disbeliever or a hypocrite, they are bewildered and do not know what to answer, so the two angels punish them with the most severe punishment. Their sight is unveiled, a gate of Hellfire is opened for them, diverse kinds of punishment and pain are inflicted, and they say to them:',
      ml: 'മരിച്ചയാൾ സത്യനിഷേധിയോ കപടവിശ്വാസിയോ ആണെങ്കിൽ, അവൻ അമ്പരന്നുപോകുകയും മറുപടി അറിയാതെ കുഴങ്ങുകയും ചെയ്യും. അപ്പോൾ ഇരു മലക്കുകളും അവനെ അതികഠിനമായി ശിക്ഷിക്കും. അവന്റെ കാഴ്ചയിൽ നിന്ന് മറ നീക്കി നരകത്തിന്റെ ഒരു വാതിൽ തുറക്കപ്പെടുകയും വിവിധതരം ശിക്ഷകളും വേദനകളും നൽകപ്പെടുകയും ചെയ്യും. ഇരുവരും പറയും:',
    },
    disbelieverQuote: {
      ar: '«هذا جزاء من كفر بمولاه واتبع نفسه وهواه.»',
      en: '“This is the recompense of one who disbelieved in their Lord and followed their own desires and whims.”',
      ml: '“തന്റെ യജമാനനെ നിഷേധിക്കുകയും സ്വന്തം മനസ്സിനെയും ദേഹേച്ഛയെയും പിന്തുടർന്നവന്റെ പ്രതിഫലമാണിത്.”',
    },
    // Structured table rows matching the Synclo editorial card model
    tableRows: {
      labels: [
        { ar: 'الجواب', en: 'Answer', ml: 'മറുപടി' },
        { ar: 'الباب', en: 'Gate Opened', ml: 'തുറക്കുന്ന വാതിൽ' },
        { ar: 'يُقال له', en: 'Proclaimed', ml: 'പറയപ്പെടുന്നത്' },
      ],
      disbelieverThirdLabel: { ar: 'يقولان له', en: 'The Angels Say', ml: 'മലക്കുകൾ പറയുന്നത്' },
      believer: [
        {
          ar: 'أجاب بتوفيق الله أحسن جواب',
          en: 'Answers with the finest reply by Allah’s guidance',
          ml: 'അല്ലാഹുവിന്റെ തൗഫീഖ് കൊണ്ട് ഏറ്റവും മികച്ച മറുപടി നൽകും',
        },
        {
          ar: 'يفتح له باباً من أبواب الجنة',
          en: 'A gate from the gates of Paradise is opened for them',
          ml: 'സ്വർഗ്ഗത്തിന്റെ വാതിലുകളിൽ ഒന്ന് അവനായി തുറക്കപ്പെടും',
        },
        {
          ar: 'هذا جزاء من كان على الصراط المستقيم',
          en: 'This is the reward of one who was on the straight path',
          ml: 'നേർമാർഗ്ഗത്തിൽ നിലകൊണ്ടവന്റെ പ്രതിഫലമാണിത്',
        },
      ],
      disbeliever: [
        {
          ar: 'يدهش ولا يدري ما يقول',
          en: 'Bewildered and does not know what to say',
          ml: 'അമ്പരന്നുപോകുകയും മറുപടി അറിയാതെ കുഴങ്ങുകയും ചെയ്യും',
        },
        {
          ar: 'يفتح له باباً من أبواب جهنم',
          en: 'A gate from the gates of Hellfire is opened for them',
          ml: 'നരകത്തിന്റെ വാതിലുകളിൽ ഒന്ന് അവനായി തുറക്കപ്പെടും',
        },
        {
          ar: 'هذا جزاء من كفر بمولاه',
          en: 'This is the recompense of one who disbelieved in their Lord',
          ml: 'തന്റെ യജമാനനെ നിഷേധിച്ചവന്റെ പ്രതിഫലമാണിത്',
        },
      ],
    },
  },
  63: {
    q: {
      ar: 'إذا أكل السبع إنساناً وصار في بطنه أو وقع في البحر فأكلته الأسماك، فهل يُسأل أو يُعذب أو يُنعم ؟',
      en: 'If a wild beast devours a person so they end up in its belly, or they fall into the sea and fish eat them, are they still questioned, punished, or blessed?',
      ml: 'ഒരാളെ വന്യമൃഗം തിന്ന് അതിന്റെ വയറ്റിലാവുകയോ കടലിൽ വീണ് മത്സ്യങ്ങൾ ഭക്ഷിക്കുകയോ ചെയ്താൽ അവനും ചോദ്യം ചെയ്യപ്പെടുകയോ ശിക്ഷിക്കപ്പെടുകയോ അനുഗ്രഹിക്കപ്പെടുകയോ ചെയ്യുമോ?',
    },
    intro: {
      ar: 'نعم كل من مات يسأل ثم يعذب أو ينعم، ولا فرق بين:',
      en: 'Yes; everyone who dies is questioned and then punished or blessed, with no difference between:',
      ml: 'അതെ; മരണപ്പെടുന്ന എല്ലാവരും ചോദ്യം ചെയ്യപ്പെടുകയും തുടർന്ന് ശിക്ഷിക്കപ്പെടുകയോ അനുഗ്രഹിക്കപ്പെടുകയോ ചെയ്യും. വ്യത്യാസമില്ല:',
    },
    cases: [
      {
        tag: { ar: 'الموضع المعتاد', en: 'Burial', ml: 'ഖബറടക്കം' },
        text: { ar: 'من دُفِنَ في القبر،', en: 'One buried in a grave,', ml: 'ഖബറിൽ മറവു ചെയ്യപ്പെട്ടവൻ,' },
      },
      {
        tag: { ar: 'في البراري', en: 'On Land', ml: 'കരയിൽ' },
        text: {
          ar: 'أو صار في بطن السبع',
          en: 'or in the belly of a wild beast,',
          ml: 'വന്യമൃഗത്തിന്റെ വയറ്റിലായവൻ,',
        },
      },
      {
        tag: { ar: 'في الأعماق', en: 'At Sea', ml: 'കടലിൽ' },
        text: {
          ar: 'أو في قعر البحر',
          en: 'or in the depths of the sea—',
          ml: 'കടലിന്റെ ആഴങ്ങളിൽ അകപ്പെട്ടവൻ—',
        },
      },
    ],
    closing: {
      ar: 'فالله على كل شيء قدير وبكل شيء عليم خبير.',
      en: 'for Allah is All-Powerful over all things, and All-Knowing, All-Aware of everything.',
      ml: 'കാരണം അല്ലാഹു എല്ലാ കാര്യത്തിനും കഴിവുള്ളവനും, എല്ലാത്തിനെക്കുറിച്ചും പൂർണ്ണമായി അറിയുന്നവനും സൂക്ഷ്മജ്ഞാനിയുമാണ്.',
    },
  },
  64: {
    q: {
      ar: 'إذا كان الميت تعاد إليه روحه، ويُسأل ثم يُعذب أو ينعم فلأي شيء لا ترى الناس شيئاً من ذلك؟',
      en: 'If the deceased’s soul is returned and they are questioned, then punished or blessed, why do people see nothing of that?',
      ml: 'മരിച്ചയാളുടെ ആത്മാവ് മടക്കപ്പെടുകയും ചോദ്യം ചെയ്യപ്പെടുകയും ശിക്ഷിക്കപ്പെടുകയോ അനുഗ്രഹിക്കപ്പെടുകയോ ചെയ്യുന്നുണ്ടെങ്കിൽ, ജനങ്ങൾ എന്തുകൊണ്ടാണ് അതിലൊന്നും കാണാത്തത്?',
    },
    headline: {
      ar: 'إن الله يحجب أبصارهم عن ذلك امتحاناً لهم',
      en: 'Allah veils their eyes from it as a test for them',
      ml: 'ജനങ്ങളെ പരീക്ഷിക്കുന്നതിനായി അല്ലാഹു അവരുടെ കണ്ണുകളിൽ നിന്ന് അത് മറച്ചുവെച്ചിരിക്കുന്നു',
    },
    part1: {
      ar: 'إن الله يحجب أبصارهم عن ذلك امتحاناً لهم ليظهر من يؤمن بالغيب، ومن لا يؤمن به من ذوي الشك والرَّيْبِ،',
      en: 'Allah veils their eyes from it as a test for them, so that those who believe in the unseen appear distinct from those who do not believe among the people of doubt and skepticism.',
      ml: 'ജനങ്ങളെ പരീക്ഷിക്കുന്നതിനായി അല്ലാഹു അവരുടെ കണ്ണുകളിൽ നിന്ന് അത് മറച്ചുവെച്ചിരിക്കുകയാണ്; അദൃശ്യകാര്യങ്ങളിൽ വിശ്വസിക്കുന്നവരെയും സംശയവും സന്ദേഹവും പുലർത്തി വിശ്വസിക്കാത്തവരെയും വേർതിരിച്ചറിയാൻ വേണ്ടിയാണത്.',
    },
    part2: {
      ar: 'ولو رأى الناس ذلك لآمنوا كلهم، ولم يصر فرق بين الناس ولم يتميز الخبيث من الطيب والردىء من الجيد.',
      en: 'Had people seen it, all of them would have believed; no distinction would remain among people, and the impure would not be distinguished from the pure, nor the bad from the good.',
      ml: 'ജനങ്ങൾ അത് നേരിൽ കണ്ടിരുന്നെങ്കിൽ അവരെല്ലാവരും വിശ്വസിച്ചുപോകുമായിരുന്നു. അപ്പോൾ ജനങ്ങൾക്കിടയിൽ വ്യത്യാസമില്ലാതാവുകയും നല്ലതും ചീത്തയും ശുദ്ധവും അശുദ്ധവും വേർതിരിക്കപ്പെടാതെ വരികയും ചെയ്യുമായിരുന്നു.',
    },
    syncloBody: {
      ar: 'ليظهر من يؤمن بالغيب ومن لا يؤمن به من ذوي الشك والرَّيْبِ، ولو رأى الناس ذلك لآمنوا كلهم، ولم يتميز الخبيث من الطيب والردىء من الجيد.',
      en: 'So that those who believe in the unseen may be distinguished from those who doubt. Had people seen it, all would have believed, and the impure would not be separated from the pure, nor the bad from the good.',
      ml: 'അദൃശ്യത്തിൽ വിശ്വസിക്കുന്നവരെയും സംശയാലുക്കളെയും വേർതിരിച്ചറിയാനാണിത്. ജനങ്ങൾ അത് നേരിൽ കണ്ടിരുന്നെങ്കിൽ എല്ലാവരും വിശ്വസിക്കുകയും നല്ലതും ചീത്തയും ശുദ്ധവും അശുദ്ധവും വേർതിരിക്കപ്പെടാതിരിക്കുകയും ചെയ്യുമായിരുന്നു.',
    },
  },
  65: {
    q: {
      ar: 'هل لهذه المسألة مثال يقربها للذهن؟',
      en: 'Is there an example that brings this matter closer to the mind?',
      ml: 'ഈ വിഷയം ബുദ്ധിക്ക് എളുപ്പം മനസ്സിലാക്കാൻ പറ്റുന്ന ഒരു ഉദാഹരണമുണ്ടോ?',
    },
    sleeper: {
      ar: 'نعم، مثال ذلك النائم الذي يرى في منامه أشياء يُسَرُّ بها ويتنعم، أو أشياء يحزن بها ويتألم، والذي يكون قاعداً لجنبه مشاهداً له لا يدري بذلك، ولا يشعر بما هنالك.',
      en: 'Yes. An example is a sleeping person who sees in their dream things that delight them and bring pleasure, or things that sadden them and cause pain—while someone sitting right beside them, watching them, knows nothing of it and feels nothing of what is occurring.',
      ml: 'അതെ; ഉറങ്ങുന്ന വ്യക്തിയാണ് ഇതിന് ഉദാഹരണം. അവൻ സ്വപ്നത്തിൽ തന്നെ സന്തോഷിപ്പിക്കുകയും ആനന്ദിപ്പിക്കുകയും ചെയ്യുന്ന കാര്യങ്ങളോ ദുഃഖിപ്പിക്കുകയും വേദനിപ്പിക്കുകയും ചെയ്യുന്ന കാര്യങ്ങളോ കാണുന്നു. എന്നാൽ അവന്റെ അടുത്തിരുന്ന് നോക്കുന്ന വ്യക്തി ഇതൊന്നും അറിയുകയോ അനുഭവിക്കുകയോ ചെയ്യുന്നില്ല.',
    },
    deceased: {
      ar: 'وكذلك الميت يُسأل في قبره ويجيب ويتنعم أو يتألم، ولا يدري به أحد من الأحياء ولا يعلم.',
      en: 'Likewise, the deceased is questioned in the grave, answers, and experiences bliss or pain, while none among the living perceives or knows of it.',
      ml: 'അതുപോലെതന്നെയാണ് മരിച്ചയാളും; അവൻ ഖബറിൽ ചോദ്യം ചെയ്യപ്പെടുകയും മറുപടി നൽകുകയും സുഖമോ വേദനയോ അനുഭവിക്കുകയും ചെയ്യുന്നു. എന്നാൽ ജീവിച്ചിരിക്കുന്ന ആരും അത് അറിയുകയോ മനസ്സിലാക്കുകയോ ചെയ്യുന്നില്ല.',
    },
  },
  66: {
    q: {
      ar: 'كيف الإعتقاد بحشر الأجساد وأن الخلق كما بدىء يعاد؟',
      en: 'What is the belief concerning the resurrection of bodies and that creation will be restored as it was begun?',
      ml: 'ശരീരങ്ങളെ ഒരുമിച്ചുകൂട്ടുന്നതിനെക്കുറിച്ചും (ഹശ്ർ) സൃഷ്ടിപ്പ് ആദ്യം തുടങ്ങിയതുപോലെ ആവർത്തിക്കപ്പെടുമെന്നതിനെക്കുറിച്ചുമുള്ള വിശ്വാസം എങ്ങനെയാണ്?',
    },
    answer: {
      ar: 'هو أن نعتقد أن الناس بعد موتهم جميعاً ينشئهم الله نشأة أخرى تشاكل النشأة الأولى، فيقومون من قبورهم ويحشرون إلى محل واحد يسمى الموقف.',
      en: 'It is to believe that after all people have died, Allah will bring them forth in a new creation resembling the first creation; they will rise from their graves and be gathered to a single place called the Station of Standing (al-Mawqif).',
      ml: 'ജനങ്ങളെല്ലാം മരണപ്പെട്ടതിനു ശേഷം ആദ്യ സൃഷ്ടിപ്പിനോട് സാദൃശ്യമുള്ള മറ്റൊരു സൃഷ്ടിപ്പായി അല്ലാഹു അവരെ വീണ്ടും ഉയിർത്തെഴുന്നേൽപ്പിക്കുമെന്ന് നാം വിശ്വസിക്കലാണത്. അവർ ഖബറുകളിൽ നിന്ന് എഴുന്നേറ്റ് ‘മൗഖിഫ്’ എന്ന് വിളിക്കപ്പെടുന്ന ഒരൊറ്റ സ്ഥലത്തേക്ക് ഒരുമിച്ചുകൂട്ടപ്പെടും.',
    },
    line1: {
      ar: 'ينشئهم الله نشأة أخرى تشاكل الأولى',
      en: 'Allah creates them anew in a creation resembling the first',
      ml: 'ആദ്യ സൃഷ്ടിപ്പിനോട് സാദൃശ്യമുള്ള മറ്റൊരു സൃഷ്ടിപ്പായി അല്ലാഹു അവരെ വീണ്ടും സൃഷ്ടിക്കും',
    },
    line2: {
      ar: 'فيقومون ويحشرون إلى محل واحد يسمى الموقف',
      en: 'They rise and are gathered to a single place called al-Mawqif',
      ml: 'അവർ എഴുന്നേറ്റ് ‘മൗഖിഫ്’ എന്ന ഒരൊറ്റ സ്ഥലത്തേക്ക് ഒരുമിച്ചുകൂട്ടപ്പെടും',
    },
    stages: [
      {
        title: { ar: 'الإعادة والإنشاء', en: 'New Creation', ml: 'പുനർസൃഷ്ടി' },
        phrase: {
          ar: 'ينشئهم الله نشأة أخرى تشاكل النشأة الأولى',
          en: 'Resembling the first creation',
          ml: 'ആദ്യ സൃഷ്ടിപ്പിന് സമാനമായി',
        },
      },
      {
        title: { ar: 'البعث والقيام', en: 'Resurrection', ml: 'ഉയിർത്തെഴുന്നേൽപ്പ്' },
        phrase: {
          ar: 'فيقومون من قبورهم',
          en: 'They rise from their graves',
          ml: 'ഖബറുകളിൽ നിന്ന് എഴുന്നേൽക്കുന്നു',
        },
      },
      {
        title: { ar: 'الجمع والحشر', en: 'The Gathering', ml: 'ഒരുമിച്ചുകൂട്ടൽ' },
        phrase: {
          ar: 'ويحشرون إلى محل واحد يسمى الموقف',
          en: 'Gathered at al-Mawqif',
          ml: '‘മൗഖിഫ്’ എന്ന ഒരൊറ്റ സ്ഥലത്ത്',
        },
      },
    ],
  },
  67: {
    q: {
      ar: 'كيف اعتقادك بالحساب؟',
      en: 'What is your belief concerning the Reckoning (al-Ḥisāb)?',
      ml: 'വിചാരണയെക്കുറിച്ചുള്ള (ഹിസാബ്) നിന്റെ വിശ്വാസം എങ്ങനെയാണ്?',
    },
    answer: {
      ar: 'أعتقد أن الله سبحانه وتعالى بعد أن يجمع الناس إلى المحشر يحاسب كل واحد ويقرره على ما فعل من خير أو شر وتشهد على الجاحدين جوارحهم وتظهر للكل فضائحهم، وتقوم عليهم الحجة، ولا يبقى لهم العذر من محجة',
      en: 'I believe that after Allah the Exalted gathers humanity to the place of assembly (al-Maḥshar), He calls every single person to account and confronts them with what they did of good or evil. The limbs of the deniers will testify against them, their hidden wrongs will be exposed before all, the proof will be established against them, and no path of excuse will remain for them:',
      ml: 'അല്ലാഹു സുബ്ഹാനഹു വ തആല ജനങ്ങളെ മഹ്ശറിലേക്ക് ഒരുമിച്ചുകൂട്ടിയതിനു ശേഷം ഓരോരുത്തരെയും വിചാരണ ചെയ്യുകയും അവർ ചെയ്ത നന്മതിന്മകളെക്കുറിച്ച് സമ്മതിപ്പിക്കുകയും ചെയ്യുമെന്ന് ഞാൻ വിശ്വസിക്കുന്നു. നിഷേധികൾക്കെതിരെ അവരുടെ അവയവങ്ങൾ തന്നെ സാക്ഷ്യം വഹിക്കും; അവരുടെ രഹസ്യങ്ങൾ എല്ലാവർക്കും മുമ്പിൽ വെളിപ്പെടും; അവർക്കെതിരെ തെളിവ് സ്ഥാപിക്കപ്പെടുകയും ഒഴികഴിവിന് യാതൊരു മാർഗ്ഗവും അവശേഷിക്കാതിരിക്കുകയും ചെയ്യും:',
    },
    pillars: [
      {
        ar: 'يجمع الناس إلى المحشر ويحاسب كل واحد',
        en: 'All gathered & individually called to account',
        ml: 'മഹ്ശറിൽ ഒരുമിച്ചുകൂട്ടി ഓരോരുത്തരെയും വിചാരണ ചെയ്യും',
      },
      {
        ar: 'يقرره على ما فعل من خير أو شر',
        en: 'Confronted with every deed of good or evil',
        ml: 'ചെയ്ത നന്മതിന്മകൾ ബോധ്യപ്പെടുത്തും',
      },
      {
        ar: 'تشهد على الجاحدين جوارحهم وتقوم عليهم الحجة',
        en: 'Limbs testify against deniers; proof is established',
        ml: 'അവയവങ്ങൾ സാക്ഷ്യം വഹിക്കും; തെളിവ് സ്ഥാപിക്കപ്പെടും',
      },
    ],
    verseAr: 'فَمَنْ يَعمل مثقال ذرَّةٍ خيراً يره * ومن يعمل مثقال ذرَّةٍ شَرّاً يَرَه',
    verseEn: '“So whoever does an atom’s weight of good will see it, and whoever does an atom’s weight of evil will see it.”',
    verseMl: '“ആകയാൽ, ആരെങ്കിലും ഒരു അണുത്തൂക്കം നന്മ ചെയ്തിട്ടുണ്ടെങ്കിൽ അവനത് കാണും; ആരെങ്കിലും ഒരു അണുത്തൂക്കം തിന്മ ചെയ്തിട്ടുണ്ടെങ്കിൽ അവനതും കാണും.”',
    surah: { ar: 'سورة الزلزلة', en: 'Surah Az-Zalzalah', ml: 'സൂറതുസ്സൽസല' },
  },
  68: {
    q: {
      ar: 'كيف اعتقادك بالميزان وإعطاء الكتب؟',
      en: 'What is your belief concerning the Scale (al-Mīzān) and the giving of the records of deeds?',
      ml: 'തുലാസിനെയും (മീസാൻ) കർമ്മരേഖകൾ നൽകപ്പെടുന്നതിനെയും കുറിച്ചുള്ള നിന്റെ വിശ്വാസം എങ്ങനെയാണ്?',
    },
    intro: {
      ar: 'أعتقد أن الله سبحانه وتعالى بعد أن يحاسب الناس ويقررهم على أفعالهم توزن أعمالهم لينكشف لكل واحد مقدار عمله،',
      en: 'I believe that after Allah the Exalted calls people to account and confronts them with their deeds, their actions will be weighed so that the measure of each person’s work is revealed:',
      ml: 'അല്ലാഹു ജനങ്ങളെ വിചാരണ ചെയ്യുകയും പ്രവർത്തനങ്ങൾ ബോധ്യപ്പെടുത്തുകയും ചെയ്തതിനു ശേഷം, ഓരോരുത്തർക്കും തങ്ങളുടെ കർമ്മങ്ങളുടെ അളവ് വ്യക്തമാകുന്നതിനായി കർമ്മങ്ങൾ തൂക്കപ്പെടുമെന്ന് ഞാൻ വിശ്വസിക്കുന്നു:',
    },
    goodTitle: { ar: 'من رجح خيره', en: 'Whose Good Outweighs', ml: 'നന്മ ഭാരം തൂങ്ങിയവൻ' },
    goodBullets: [
      { ar: 'أعطي كتابه بيمينه', en: 'Given their book in the right hand', ml: 'കർമ്മരേഖ വലതുകയ്യിൽ നൽകപ്പെടും' },
      { ar: 'وفاز فوزاً عظيماً', en: 'Attains a tremendous triumph', ml: 'മഹത്തായ വിജയം നേടും' },
    ],
    goodFull: {
      ar: 'فمن رجح خيره على شره أعطي كتابه بيمينه وفاز فوزاً عظيماً،',
      en: 'Whoever’s good outweighs their evil will be given their record in their right hand and will attain a tremendous triumph;',
      ml: 'ആരുടെ നന്മ തിന്മയെക്കാൾ ഭാരം തൂങ്ങുന്നുവോ അവന് തന്റെ കർമ്മരേഖ വലതുകയ്യിൽ നൽകപ്പെടുകയും അവൻ മഹത്തായ വിജയം നേടുകയും ചെയ്യും;',
    },
    badTitle: { ar: 'من رجح شره', en: 'Whose Evil Outweighs', ml: 'തിന്മ ഭാരം തൂങ്ങിയവൻ' },
    badBullets: [
      { ar: 'أُعطي كتابه بشماله', en: 'Given their book in the left hand', ml: 'കർമ്മരേഖ ഇടതുകയ്യിൽ നൽകപ്പെടും' },
      { ar: 'وخسِرَ خسراناً مبيناً', en: 'Suffers a manifest loss', ml: 'വ്യക്തമായ നഷ്ടത്തിലാകും' },
    ],
    badFull: {
      ar: 'ومن رجح شره على خيره أُعطي كتابه بشماله وخسِرَ خسراناً مبيناً.',
      en: 'and whoever’s evil outweighs their good will be given their record in their left hand and will suffer a manifest loss.',
      ml: 'ആരുടെ തിന്മ നന്മയെക്കാൾ ഭാരം തൂങ്ങുന്നുവോ അവന് തന്റെ കർമ്മരേഖ ഇടതുകയ്യിൽ നൽകപ്പെടുകയും അവൻ വ്യക്തമായ നഷ്ടത്തിലാവുകയും ചെയ്യും.',
    },
  },
  69: {
    q: {
      ar: 'كيف اعتقادك بالصراط ؟',
      en: 'What is your belief concerning the Bridge (aṣ-Ṣirāṭ)?',
      ml: 'സ്വിറാത്വ് പാലത്തെക്കുറിച്ചുള്ള നിന്റെ വിശ്വാസം എങ്ങനെയാണ്?',
    },
    def: {
      ar: 'الصراط جسر ممدود على ظهر جهنم ليمر الناس عليه',
      en: 'The Ṣirāṭ is a bridge stretched across the back of Hellfire for people to pass over.',
      ml: 'ജനങ്ങൾക്ക് കടന്നുപോകുന്നതിനായി നരകത്തിന്റെ മുകളിലൂടെ നീട്ടപ്പെട്ട ഒരു പാലമാണ് സ്വിറാത്വ്.',
    },
    believersLead: {
      ar: 'فتثبت عليه أقدام المؤمنين الطائعين ويمرون عليه إلى الجنة.',
      en: 'The feet of the obedient believers remain firm upon it, and they cross over to Paradise:',
      ml: 'അനുസരണയുള്ള സത്യവിശ്വാസികളുടെ പാദങ്ങൾ അതിന്മേൽ ഉറച്ചുനിൽക്കുകയും അവർ സ്വർഗ്ഗത്തിലേക്ക് കടന്നുപോകുകയും ചെയ്യും:',
    },
    speeds: [
      {
        title: { ar: 'كالبرق', en: 'Like Lightning', ml: 'മിന്നൽപ്പിണർ പോലെ' },
        text: {
          ar: 'فمنهم من يمر عليه كالبرق،',
          en: 'Some cross it like lightning,',
          ml: 'ചിലർ മിന്നൽപ്പിണർ പോലെ കടന്നുപോകും,',
        },
        syncloText: {
          ar: 'تثبت أقدام المؤمنين الطائعين ويمرون عليه إلى الجنة',
          en: 'The feet of obedient believers stand firm and cross to Paradise like lightning',
          ml: 'അനുസരണയുള്ള വിശ്വാസികളുടെ പാദങ്ങൾ ഉറച്ചുനിന്ന് മിന്നൽ പോലെ സ്വർഗ്ഗത്തിലേക്ക് കടക്കും',
        },
      },
      {
        title: { ar: 'كالجواد', en: 'Like a Swift Steed', ml: 'വേഗമേറിയ കുതിരയെപ്പോലെ' },
        text: {
          ar: 'ومنهم من يمر عليه كالجواد',
          en: 'some cross it like a swift steed,',
          ml: 'ചിലർ വേഗതയേറിയ കുതിരയെപ്പോലെ കടന്നുപോകും,',
        },
        syncloText: {
          ar: 'ومنهم من يمر عليه كالجواد',
          en: 'And some cross over it swiftly like a racing steed',
          ml: 'ചിലർ വേഗതയേറിയ കുതിരയെപ്പോലെ അതിലൂടെ കടന്നുപോകും',
        },
      },
      {
        title: { ar: 'بطيء السير', en: 'Walking Slowly', ml: 'സാവധാനം നടക്കുന്നവർ' },
        text: {
          ar: 'ومنهم من يكون بطيء السير عليه،',
          en: 'and some walk across it slowly.',
          ml: 'മറ്റു ചിലർ അതിന്മേൽ സാവധാനം നടക്കുന്നവരായിരിക്കും.',
        },
        syncloText: {
          ar: 'ومنهم من يكون بطيء السير عليه',
          en: 'And some proceed slowly across the Bridge to safety',
          ml: 'മറ്റു ചിലർ അതിന്മേൽ സാവധാനം നടക്കുന്നവരായിരിക്കും',
        },
      },
    ],
    slipTitle: { ar: 'تزل الأقدام', en: 'Slipping Feet', ml: 'വഴുതിവീഴുന്നവർ' },
    slip: {
      ar: 'وتزلُّ عنه أقدام الكافرين والعصاة من المؤمنين فيقعون في النار.',
      en: 'And the feet of the disbelievers and the disobedient among the believers slip from it, and they fall into the Fire.',
      ml: 'എന്നാൽ സത്യനിഷേധികളുടെയും വിശ്വാസികളിൽ പെട്ട പാപികളുടെയും പാദങ്ങൾ അതിൽ നിന്ന് വഴുതിപ്പോവുകയും അവർ നരകത്തിൽ വീഴുകയും ചെയ്യും.',
    },
    maxim: {
      ar: '«ولا يُستغرب أن ييسر السير عليه للسعداء، من يسير الطير في الهواء.»',
      en: '“Nor is it strange that the One who guides birds through the air makes crossing it easy for the blessed.”',
      ml: '“ആകാശത്ത് പക്ഷികളെ സഞ്ചരിപ്പിക്കുന്ന അല്ലാഹുവിന്, സൗഭാഗ്യവാന്മാർക്ക് അതിലൂടെയുള്ള യാത്ര എളുപ്പമാക്കുന്നതിൽ യാതൊരു അത്ഭുതവുമില്ല.”',
    },
  },
  70: {
    q: {
      ar: 'هل يشفع أحد ذلك اليوم؟',
      en: 'Will anyone intercede on that Day?',
      ml: 'ആ ദിവസം ആരെങ്കിലും ശുപാർശ (ശഫാഅത്ത്) ചെയ്യുമോ?',
    },
    lead: { ar: 'يشفع:', en: 'Intercession is made by:', ml: 'ശുപാർശ ചെയ്യുന്നവർ:' },
    groups: [
      { ar: 'الأنبياء', en: 'The Prophets', ml: 'പ്രവാചകന്മാർ' },
      { ar: 'والأولياء', en: 'The Saints (Awliyā’)', ml: 'ഔലിയാക്കൾ' },
      { ar: 'والعلماء العاملون', en: 'Practicing Scholars', ml: 'പ്രവർത്തിക്കുന്ന പണ്ഡിതർ' },
      { ar: 'والشهداء.', en: 'The Martyrs', ml: 'ശുഹദാക്കൾ' },
    ],
  },
  71: {
    q: {
      ar: 'فيمن يشفع من أذن له بالشفاعة؟',
      en: 'For whom will those granted permission to intercede make intercession?',
      ml: 'ശുപാർശയ്ക്ക് അനുവാദം നൽകപ്പെട്ടവർ ആർക്കുവേണ്ടിയാണ് ശുപാർശ ചെയ്യുക?',
    },
    a: {
      ar: 'يشفعون في بعض المؤمنين العاصين.',
      en: 'They will intercede for some of the disobedient believers.',
      ml: 'സത്യവിശ്വാസികളിൽ പെട്ട ചില പാപികൾക്കുവേണ്ടിയാണ് അവർ ശുപാർശ ചെയ്യുക.',
    },
  },
  72: {
    q: {
      ar: 'هل يشفع أحد في أحد من الكفار ؟',
      en: 'Will anyone intercede for any of the disbelievers?',
      ml: 'സത്യനിഷേധികളിൽ ആർക്കെങ്കിലും വേണ്ടി ആരെങ്കിലും ശുപാർശ ചെയ്യുമോ?',
    },
    a: {
      ar: 'لا يستطيع أحد من الأنبياء - فضلا عن غيرهم - أن يخاطب الله تعالى في أحد من الكفار، لعلمهم بأن كلمة العذاب قد حقت عليهم وأن الله سبحانه لا يأذن بذلك',
      en: 'Not even any of the Prophets—let alone anyone else—can address Allah the Exalted on behalf of any disbeliever, for they know that the decree of punishment has become binding upon them and that Allah the Exalted does not grant permission for that.',
      ml: 'പ്രവാചകന്മാർക്ക് പോലും—മറ്റുള്ളവരുടെ കാര്യം പറയേണ്ടതില്ലല്ലോ—സത്യനിഷേധികളിൽ ആർക്കെങ്കിലും വേണ്ടി അല്ലാഹുവിനോട് സംസാരിക്കാൻ സാധിക്കുകയില്ല. അവരുടെ മേൽ ശിക്ഷയുടെ വചനം സ്ഥിരപ്പെട്ടുവെന്നും അല്ലാഹു അതിന് അനുവാദം നൽകുകയില്ലെന്നും അവർക്കറിയാം.',
    },
    v1Intro: { ar: 'قال جل شأنه:', en: 'He, Majestic is His glory, said:', ml: 'പ്രതാപവാനായ അല്ലാഹു പറഞ്ഞു:' },
    v1Ar: 'مَنْ ذا الذي يشفع عنده إلا بإذنه',
    v1En: '“Who is it that can intercede with Him except by His permission?”',
    v1Ml: '“അവന്റെ അനുവാദപ്രകാരമല്ലാതെ അവന്റെ അടുക്കൽ ശുപാർശ നടത്തുവാൻ ആർക്കാണുള്ളത്?”',
    v2Intro: { ar: 'وقال تعالى :', en: 'And the Exalted said:', ml: 'അല്ലാഹു തആല പറഞ്ഞു:' },
    v2Ar: 'يومئذ لا تنفع الشفاعةُ إِلَّا مَنْ أَذِنَ لَهُ الرَّحْمنُ وَرَضِيَ له قولاً',
    v2En: '“That Day, no intercession will benefit except that of one to whom the Most Merciful grants permission and whose word He approves.”',
    v2Ml: '“പരമകാരുണികൻ അനുവാദം നൽകുകയും ആരുടെ വാക്കിൽ അവൻ തൃപ്തിപ്പെടുകയും ചെയ്തുവോ അവർക്കല്ലാതെ അന്ന് ശുപാർശ പ്രയോജനപ്പെടുകയില്ല.”',
  },
  73: {
    q: {
      ar: 'ما الكوثر الذي أعطاه الله سبحانه وتعالى لنبينا محمد ﷺ وأشار إليه بقوله عز شأنه : ﴿إنَّا أعطيناك الكوثر﴾ ؟',
      en: 'What is al-Kawthar, which Allah bestowed upon our Prophet Muhammad ﷺ and referred to in His statement: “Indeed, We have granted you al-Kawthar”?',
      ml: 'നമ്മുടെ പ്രവാചകൻ മുഹമ്മദ് നബി ﷺ ക്ക് അല്ലാഹു നൽകിയതും “തീർച്ചയായും നാം താങ്കൾക്ക് കൗസർ നൽകിയിരിക്കുന്നു” എന്ന് സൂചിപ്പിച്ചതുമായ ‘കൗസർ’ എന്നാൽ എന്ത്?',
    },
    verseAr: 'إنَّا أعطيناك الكوثر',
    verseEn: '“Indeed, We have granted you al-Kawthar.”',
    verseMl: '“തീർച്ചയായും നാം താങ്കൾക്ക് കൗസർ നൽകിയിരിക്കുന്നു.”',
    def: {
      ar: 'الكوثر نهر في الجنة',
      en: 'Al-Kawthar is a river in Paradise',
      ml: 'കൗസർ സ്വർഗ്ഗത്തിലെ ഒരു നദിയാണ്',
    },
    traits: [
      {
        label: { ar: 'لونه وصفاؤه', en: 'Its Purity', ml: 'നിറവും ശുദ്ധിയും' },
        text: { ar: 'ماؤه أبيض من اللبن،', en: 'Its water is whiter than milk,', ml: 'വെള്ളം പാലിനേക്കാൾ വെളുത്തത്,' },
      },
      {
        label: { ar: 'طعمه وحلاوته', en: 'Its Sweetness', ml: 'രുചിയും മധുരവും' },
        text: { ar: 'وأحلى من العسل', en: 'and sweeter than honey,', ml: 'തേനിനേക്കാൾ മധുരമുള്ളത്,' },
      },
      {
        label: { ar: 'بركته وأثره', en: 'Its Blessing', ml: 'അതിന്റെ ഫലം' },
        text: {
          ar: 'من شرب من مائه شَرْبةً لا يعطش بعدها أبداً.',
          en: 'whoever drinks one draught from it will never thirst thereafter.',
          ml: 'അതിൽ നിന്ന് ഒരിക്കൽ കുടിച്ചവന് പിന്നീടൊരിക്കലും ദാഹിക്കുകയില്ല.',
        },
      },
    ],
  },
  74: {
    q: {
      ar: 'ما حكم المؤمن الطائع بعد الحساب؟',
      en: 'What is the ruling regarding the obedient believer after the Reckoning?',
      ml: 'വിചാരണയ്ക്കു ശേഷം അനുസരണയുള്ള സത്യവിശ്വാസിയുടെ വിധി എന്ത്?',
    },
    a: {
      ar: 'حكم المؤمن الطائع بعد الحساب، دخول الجنة خالداً أبداً في نعيمها المستطاب.',
      en: 'The ruling for the obedient believer after the Reckoning is entry into Paradise, abiding therein eternally in its delightful bliss.',
      ml: 'വിചാരണയ്ക്കു ശേഷം അനുസരണയുള്ള സത്യവിശ്വാസിയുടെ വിധി, സ്വർഗ്ഗത്തിന്റെ ആസ്വാദ്യകരമായ സുഖാനുഗ്രഹങ്ങളിൽ ശാശ്വതമായി വസിക്കാനായി സ്വർഗ്ഗപ്രവേശനം ലഭിക്കലാണ്.',
    },
    short: {
      ar: 'الجنة خالداً أبداً',
      en: 'Paradise forever',
      ml: 'സ്വർഗ്ഗം ശാശ്വതമായി',
    },
  },
  75: {
    q: {
      ar: 'ما حكم الكافر أو المنافق بعد الحساب؟',
      en: 'What is the ruling regarding the disbeliever or hypocrite after the Reckoning?',
      ml: 'വിചാരണയ്ക്കു ശേഷം സത്യനിഷേധിയുടെയോ കപടവിശ്വാസിയുടെയോ വിധി എന്ത്?',
    },
    a: {
      ar: 'حكم الكافر أو المنافق بعد الحساب، دخول النار خالداً فيها أبداً لا يفتر عنه الألم والعذاب.',
      en: 'The ruling for the disbeliever or hypocrite after the Reckoning is entry into the Fire, abiding therein eternally, where pain and punishment are never eased.',
      ml: 'വിചാരണയ്ക്കു ശേഷം സത്യനിഷേധിയുടെയോ കപടവിശ്വാസിയുടെയോ വിധി, വേദനയും ശിക്ഷയും ഒരിക്കലും ലഘൂകരിക്കപ്പെടാത്ത നരകത്തിൽ ശാശ്വതമായി പ്രവേശിക്കലാണ്.',
    },
    short: {
      ar: 'النار خالداً فيها أبداً',
      en: 'Hellfire forever',
      ml: 'നരകം ശാശ്വതമായി',
    },
  },
  76: {
    q: {
      ar: 'ما حكم المؤمن العاصي بعد الحساب؟',
      en: 'What is the ruling regarding the disobedient believer after the Reckoning?',
      ml: 'വിചാരണയ്ക്കു ശേഷം പാപിയായ സത്യവിശ്വാസിയുടെ വിധി എന്ത്?',
    },
    root: {
      ar: 'حكم المؤمن العاصي بعد الحساب',
      en: 'Ruling on the Disobedient Believer',
      ml: 'പാപിയായ സത്യവിശ്വാസിയുടെ വിധി',
    },
    branch1: {
      ar: 'إن غفر الله له أن يدخل الجنة من أول الأمر خالداً فيها أبداً،',
      en: 'If Allah forgives them, they enter Paradise from the very beginning, abiding eternally;',
      ml: 'അല്ലാഹു പൊറുത്തുകൊടുക്കുകയാണെങ്കിൽ ആദ്യം തന്നെ സ്വർഗ്ഗത്തിൽ പ്രവേശിച്ച് ശാശ്വതമായി വസിക്കും;',
    },
    branch2: {
      ar: 'وإن لم يغفر له أن يعذَّبَ في النار مُدَّةً على مقدار ذنبه،',
      en: 'if He does not forgive them, they are punished in the Fire for a period proportional to their sin,',
      ml: 'പൊറുത്തുകൊടുത്തില്ലെങ്കിൽ പാപത്തിന്റെ തോതനുസരിച്ച് നിശ്ചിത കാലം നരകത്തിൽ ശിക്ഷിക്കപ്പെടും,',
    },
    final: {
      ar: 'ثم يخرج منها ويدخل الجنة خالداً فيها أبداً.',
      en: 'then exit from it and enter Paradise, abiding therein eternally.',
      ml: 'തുടർന്ന് അതിൽ നിന്ന് പുറത്തുകടന്ന് സ്വർഗ്ഗത്തിൽ ശാശ്വതമായി പ്രവേശിക്കും.',
    },
    short: {
      ar: 'المغفرة أو العذاب ثم الجنة',
      en: 'Forgiveness, or punishment then Paradise',
      ml: 'പൊറുക്കൽ, അല്ലെങ്കിൽ ശിക്ഷയ്ക്കു ശേഷം സ്വർഗ്ഗം',
    },
  },
  77: {
    name: { ar: 'الجنة', en: 'Paradise', ml: 'സ്വർഗ്ഗം' },
    q: {
      ar: 'ما الجنة؟',
      en: 'What is Paradise (al-Jannah)?',
      ml: 'സ്വർഗ്ഗം (അൽ-ജന്ന) എന്നാൽ എന്ത്?',
    },
    line1: {
      ar: 'هي دار النعيم المقيم',
      en: 'It is the abode of everlasting bliss;',
      ml: 'അത് ശാശ്വത സുഖാനുഗ്രഹത്തിന്റെ ഭവനമാണ്;',
    },
    line2: {
      ar: 'دار فيها ما تشتهيه الأنفُسُ وتلذ الأعين.',
      en: 'an abode containing whatever souls desire and eyes delight in.',
      ml: 'മനസ്സുകൾ കൊതിക്കുന്നതും കണ്ണുകൾക്ക് ആനന്ദം പകരുന്നതുമായ സകലതും അവിടെയുണ്ട്.',
    },
    line3: {
      ar: 'دار فيها ما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر.',
      en: 'An abode holding what no eye has seen, no ear has heard, and what has never crossed the human heart.',
      ml: 'ഒരു കണ്ണും കണ്ടിട്ടില്ലാത്തതും, ഒരു കാതും കേട്ടിട്ടില്ലാത്തതും, ഒരു മനുഷ്യഹൃദയത്തിലും ഉദിച്ചിട്ടില്ലാത്തതുമായ അനുഗ്രഹങ്ങളുള്ള ഭവനമാണത്.',
    },
  },
  78: {
    name: { ar: 'جهنم', en: 'Hellfire', ml: 'നരകം' },
    q: {
      ar: 'ما جهنم؟',
      en: 'What is Hellfire (Jahannam)?',
      ml: 'നരകം (ജഹന്നം) എന്നാൽ എന്ത്?',
    },
    line1: {
      ar: 'هي دار العذاب المقيم.',
      en: 'It is the abode of everlasting punishment.',
      ml: 'അത് ശാശ്വത ശിക്ഷയുടെ ഭവനമാണ്.',
    },
    line2: {
      ar: 'دار فيها جميع أنواع الآلام التي لا تخطر على الأفهام.',
      en: 'An abode containing every kind of pain beyond human imagination.',
      ml: 'മനുഷ്യബുദ്ധിക്ക് സങ്കൽപ്പിക്കാൻ പോലും കഴിയാത്ത സകലവിധ വേദനകളും അടങ്ങിയ ഭവനമാണത്.',
    },
  },
} as const;

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO EDITORIAL MODEL — 10 SLIDE METADATA
   ────────────────────────────────────────────────────────────────────────── */
export const SYNCLO_META: MultiSlideMeta[] = [
  {
    id: 1,
    section: { ar: 'الشريحة الافتتاحية', en: 'Opening Cover', ml: 'മുഖപത്രം' },
    title: { ar: 'الجواهر الكلامية — اليوم الآخر', en: 'Al-Jawāhir al-Kalāmiyyah — The Hereafter', ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ — അന്ത്യദിനം' },
    questionLabel: REF_RANGE,
    questions: [],
    theme: 'emerald',
    totalSteps: 3,
    linkedSlideId: 1,
    presenterNote: {
      ar: 'البطاقة الافتتاحية بالنموذج التحريري المختصر (١٠ شرائح) مع إمكانية التبديل الفوري إلى العرض الأكاديمي الكامل (٢٢ شريحة) وأي من اللغات الست.',
      en: 'Opening editorial card (10-slide model). Switch freely between all 6 language options or open the complete 22-slide verbatim Q60–78 deck from the toolbar.',
      ml: '10 സ്ലൈഡുകളുള്ള സംഗ്രഹ അവതരണത്തിന്റെ മുഖപത്രം. മുകളിലെ ബാറിൽ നിന്ന് 6 ഭാഷാ രീതികളും 22 സ്ലൈഡുകളുള്ള പൂർണ്ണ പതിപ്പും ഒറ്റ ക്ലിക്കിൽ മാറ്റാവുന്നതാണ്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان الكتاب والشارة', en: 'Book title & label', ml: 'ഗ്രന്ഥനാമവും ലേബലും' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'اليوم الآخر (٦٠–٧٨)', en: 'The Hereafter (60–78)', ml: 'അന്ത്യദിനം (60–78)' } },
      { step: 3, effect: 'Zoom', label: FX.zoom, target: { ar: 'الصورة المعمارية والأزرار', en: 'Architectural visual & actions', ml: 'ചിത്രവും ബട്ടണുകളും' } },
    ],
  },
  {
    id: 2,
    section: { ar: 'اليوم الآخر والإيمان به', en: 'The Hereafter & Faith', ml: 'അന്ത്യദിനവും വിശ്വാസവും' },
    title: { ar: 'اليوم الآخر ومعنى الإيمان به + مخطط المراحل', en: 'Meaning, Belief & Stages Flowchart', ml: 'അർത്ഥവും ഘട്ടങ്ങളുടെ ഫ്ലോചാർട്ടും' },
    questionLabel: { ar: 'س ٦٠ – ٦١', en: 'Q 60 – 61', ml: 'ചോ 60 – 61' },
    questions: [60, 61],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'يجمع مطلع السؤال ٦٠ وركن الإيمان به مع مخطط انسيابي عمودي لمنازل اليوم الآخر كما وردت في السؤال ٦١.',
      en: 'Pairs Q60’s definition and core belief with a vertical architectural flowchart summarizing all stages from Q61.',
      ml: 'ചോദ്യം 60-ലെ നിർവചനവും ചോദ്യം 61-ലെ അന്ത്യദിന ഘട്ടങ്ങളുടെ ലംബ ഫ്ലോചാർട്ടും ഒരുമിച്ച് അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان الرئيس', en: 'Main heading', ml: 'പ്രധാന തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'نص س ٦٠', en: 'Q60 key statement', ml: 'ചോദ്യം 60 സംഗ്രഹം' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'خطوات المخطط الانسيابي', en: 'Flowchart stages', ml: 'ഫ്ലോചാർട്ട് ഘട്ടങ്ങൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'المآل: الجنة وجهنم', en: 'Paradise & Hellfire nodes', ml: 'സ്വർഗ്ഗവും നരകവും' } },
    ],
  },
  {
    id: 3,
    section: { ar: 'القبر ونعيمه أو عذابه', en: 'The Grave', ml: 'ഖബർ ജീവിതം' },
    title: { ar: 'سؤال القبر ونعيمه وعذابه', en: 'Questioning, Bliss & Punishment of the Grave', ml: 'ഖബറിലെ ചോദ്യവും സുഖശിക്ഷകളും' },
    questionLabel: { ar: 'س ٦٢ – ٦٣', en: 'Q 62 – 63', ml: 'ചോ 62 – 63' },
    questions: [62, 63],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 5,
    presenterNote: {
      ar: 'مقارنة جدولية واضحة بين حال المؤمن وحال الكافر أو المنافق في القبر (الجواب، الباب، ما يُقال له)، مع إشارة شمول السؤال لكل من مات (س ٦٣).',
      en: 'Clean side-by-side comparison tables contrasting the Believer and the Disbeliever/Hypocrite in the grave, with Q63’s universality summary below.',
      ml: 'ഖബറിലെ സത്യവിശ്വാസിയുടെയും സത്യനിഷേധിയുടെയും അവസ്ഥകൾ താരതമ്യം ചെയ്യുന്ന പട്ടിക. താഴെ ചോദ്യം 63-ലെ സാർവത്രിക നിയമവും ചേർത്തിട്ടുണ്ട്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'جدول المؤمن', en: 'Believer table', ml: 'വിശ്വാസിയുടെ പട്ടിക' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'جدول الكافر أو المنافق', en: 'Disbeliever/Hypocrite table', ml: 'നിഷേധിയുടെ പട്ടിക' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'قاعدة شمول السؤال (س ٦٣)', en: 'Universality note (Q63)', ml: 'സാർവത്രിക നിയമം (ചോ 63)' } },
    ],
  },
  {
    id: 4,
    section: { ar: 'حكمة الغيب', en: 'Wisdom of the Unseen', ml: 'അദൃശ്യത്തിന്റെ യുക്തി' },
    title: { ar: 'حكمة الغيب في القبر ومثاله', en: 'Wisdom of Veiling the Grave & Analogy', ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തിയും ഉദാഹരണവും' },
    questionLabel: { ar: 'س ٦٤ – ٦٥', en: 'Q 64 – 65', ml: 'ചോ 64 – 65' },
    questions: [64, 65],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 8,
    presenterNote: {
      ar: 'تخطيط عمود جانبي مميّز يُبرز حكمة حجب أحوال القبر امتحاناً للإيمان بالغيب (س ٦٤) متبوعاً بمثال النائم لتقريب المعنى للذهن (س ٦٥).',
      en: 'Sidebar rail layout highlighting Allah’s wisdom in veiling the grave as a test (Q64) alongside the sleeper analogy (Q65).',
      ml: 'സൈഡ്‌ബാർ മാതൃകയിൽ ഖബർ അവസ്ഥകൾ മറച്ചുവെച്ചതിന്റെ യുക്തിയും (ചോ 64) ഉറങ്ങുന്നവന്റെ ഉദാഹരണവും (ചോ 65) വിശദീകരിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العمود الجانبي والعنوان', en: 'Sidebar heading rail', ml: 'സൈഡ്‌ബാർ തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'العبارة المحورية الذهبية', en: 'Highlighted core statement', ml: 'പ്രധാന വാചകം' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'بيان الحكمة (س ٦٤)', en: 'Wisdom explanation (Q64)', ml: 'യുക്തി വിശദീകരണം (ചോ 64)' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'مثال النائم (س ٦٥)', en: 'Sleeper analogy (Q65)', ml: 'ഉറങ്ങുന്നവന്റെ ഉദാഹരണം (ചോ 65)' } },
    ],
  },
  {
    id: 5,
    section: { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' },
    title: { ar: 'حشر الأجساد: الخلق كما بدىء يُعاد', en: 'Resurrection: Creation Restored', ml: 'ഹശ്ർ: സൃഷ്ടിപ്പ് ആദ്യം പോലെ ആവർത്തിക്കും' },
    questionLabel: { ar: 'س ٦٦', en: 'Q 66', ml: 'ചോ 66' },
    questions: [66],
    theme: 'emerald',
    totalSteps: 3,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'صورة أفق فجر واسع بملء الشريحة مع بطاقة مؤطّرة في أسفل المشهد لإبراز معنى النشأة الأخرى والاجتماع في الموقف.',
      en: 'Full-bleed dawn horizon photography with a lower-corner framed card stating the second creation and gathering at al-Mawqif.',
      ml: 'പൂർണ്ണ സ്‌ക്രീൻ പശ്ചാത്തല ചിത്രത്തോടൊപ്പം താഴ്ഭാഗത്ത് ഫ്രെയിം ചെയ്ത കാർഡിൽ പുനരുത്ഥാനവും മൗഖിഫിലെ സംഗമവും അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان في أعلى المشهد', en: 'Top scene title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'البطاقة المؤطّرة بالنشأة والموقف', en: 'Framed resurrection card', ml: 'പുനരുത്ഥാന കാർഡ്' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'وسم السؤال المرجعي', en: 'Reference pill', ml: 'സൂചന ബാഡ്ജ്' } },
    ],
  },
  {
    id: 6,
    section: { ar: 'الحساب', en: 'The Day of Reckoning', ml: 'വിചാരണ ദിനം' },
    title: { ar: 'الحساب وشهادة الجوارح', en: 'The Reckoning & Testimony of Limbs', ml: 'വിചാരണയും അവയവങ്ങളുടെ സാക്ഷ്യവും' },
    questionLabel: { ar: 'س ٦٧', en: 'Q 67', ml: 'ചോ 67' },
    questions: [67],
    theme: 'ivory',
    totalSteps: 3,
    linkedSlideId: 11,
    presenterNote: {
      ar: 'عرض متقابل يضع الآية الكريمة بخطٍ واضحٍ بارز في عمود، وبجانبها بطاقة مؤطّرة لنص السؤال ٦٧ حول المحشر وشهادة الجوارح.',
      en: 'Two-column showcase placing the Qur’anic verse prominently beside a framed card presenting Q67 on accountability and limbs testifying.',
      ml: 'ഖുർആൻ വചനം പ്രാധാന്യത്തോടെ ഒരു വശത്തും ചോദ്യം 67-ലെ വിചാരണാ വിശ്വാസം മറുവശത്തുമായി അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Heading', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Zoom', label: FX.zoom, target: { ar: 'الآية الكريمة (سورة الزلزلة)', en: 'Qur’anic verse (Az-Zalzalah)', ml: 'ഖുർആൻ വചനം (സൂറതുസ്സൽസല)' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'بطاقة نص س ٦٧', en: 'Framed Q67 statement', ml: 'ചോദ്യം 67 കാർഡ്' } },
    ],
  },
  {
    id: 7,
    section: { ar: 'الميزان وإعطاء الكتب', en: 'Scale & Records', ml: 'മീസാനും കർമ്മരേഖയും' },
    title: { ar: 'الميزان وإعطاء الكتب', en: 'The Scale & Records of Deeds', ml: 'തുലാസും കർമ്മരേഖ നൽകലും' },
    questionLabel: { ar: 'س ٦٨', en: 'Q 68', ml: 'ചോ 68' },
    questions: [68],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 12,
    presenterNote: {
      ar: 'انتشار ثلاثي الأعمدة: من رجح خيره في طرف، ورمز الميزان الهندسي في المنتصف، ومن رجح شره في الطرف المقابل.',
      en: 'Three-column spread placing those whose good outweighs evil opposite those whose evil outweighs good, anchored by the brass balance emblem.',
      ml: 'മൂന്ന് കോളങ്ങളിലായി നന്മ ഭാരം തൂങ്ങുന്നവരെയും തിന്മ ഭാരം തൂങ്ങുന്നവരെയും മധ്യഭാഗത്ത് മീസാൻ ചിഹ്നത്തോടൊപ്പം കാണിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان والمبدأ الجامع', en: 'Title & principle', ml: 'തലക്കെട്ടും തത്വവും' } },
      { step: 2, effect: 'Zoom', label: FX.zoom, target: { ar: 'رمز الميزان', en: 'Balance emblem', ml: 'തുലാസ് ചിഹ്നം' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'من رجح خيره', en: 'Good outweighs', ml: 'നന്മ ഭാരം തൂങ്ങിയവർ' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'من رجح شره', en: 'Evil outweighs', ml: 'തിന്മ ഭാരം തൂങ്ങിയവർ' } },
    ],
  },
  {
    id: 8,
    section: { ar: 'الصراط', en: 'The Bridge', ml: 'സ്വിറാത്വ് പാലം' },
    title: { ar: 'الصراط: جسر على ظهر جهنم', en: 'Aṣ-Ṣirāṭ: A Bridge Over Hellfire', ml: 'സ്വിറാത്വ്: നരകത്തിന് മുകളിലെ പാലം' },
    questionLabel: { ar: 'س ٦٩', en: 'Q 69', ml: 'ചോ 69' },
    questions: [69],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 13,
    presenterNote: {
      ar: 'تخطيط عمود جانبي مع أربعة صفوف مسطّرة من الأعلى تبيّن أحوال الناس على الصراط: كالبرق، كالجواد، بطيء السير، وتزل الأقدام.',
      en: 'Sidebar rail layout with four crisp top-ruled strips describing crossing states: lightning, swift steed, slow walker, and slipping feet.',
      ml: 'സൈഡ്‌ബാർ ശൈലിയിൽ സ്വിറാത്വ് പാലം കടക്കുന്ന നാല് വിഭാഗങ്ങളെ വ്യക്തമായ നാല് വരികളിൽ അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العمود الجانبي ومشهد الصراط', en: 'Sidebar rail & visual', ml: 'സൈഡ്‌ബാറും ചിത്രവും' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'كالبرق وكالجواد', en: 'Lightning & swift steed', ml: 'മിന്നലും കുതിരയും പോലെ' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'بطيء السير وتزل الأقدام', en: 'Slow walk & slipping feet', ml: 'സാവധാനവും വഴുതിവീഴുന്നതും' } },
      { step: 4, effect: 'Fade In', label: FX.fade, target: { ar: 'تشبيه الطير في الهواء', en: 'Bird in air analogy', ml: 'പക്ഷിയുടെ ഉപമ' } },
    ],
  },
  {
    id: 9,
    section: { ar: 'الشفاعة والكوثر', en: 'Intercession & Al-Kawthar', ml: 'ശഫാഅത്തും കൗസറും' },
    title: { ar: 'الشفاعة والكوثر', en: 'Intercession & Al-Kawthar', ml: 'ശഫാഅത്തും കൗസർ നദിയും' },
    questionLabel: { ar: 'س ٧٠ – ٧٣', en: 'Q 70 – 73', ml: 'ചോ 70 – 73' },
    questions: [70, 71, 72, 73],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 14,
    presenterNote: {
      ar: 'ثلاث بطاقات متساوية مؤطّرة تلخّص الأسئلة ٧٠–٧٣: من يشفع وفيمن، عدم الشفاعة في الكفار مع الآيتين، ووصف نهر الكوثر مع الآية.',
      en: 'Three framed comparative columns covering Q70–73: who intercedes & for whom, no intercession for disbelievers with both verses, and Al-Kawthar.',
      ml: 'ചോദ്യം 70–73 സംഗ്രഹിക്കുന്ന മൂന്ന് ഫ്രെയിം കാർഡുകൾ: ശുപാർശക്കാർ, സത്യനിഷേധികൾക്ക് ശഫാഅത്തില്ലെന്ന തെളിവുകൾ, കൗസർ നദിയുടെ വിവരണം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Heading', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'بطاقة: من يشفع (س ٧٠–٧١)', en: 'Who Intercedes (Q70–71)', ml: 'ശുപാർശക്കാർ (ചോ 70–71)' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'بطاقة: لا شفاعة في الكفار (س ٧٢)', en: 'No Intercession (Q72)', ml: 'നിഷേധികൾക്കില്ല (ചോ 72)' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'بطاقة: الكوثر (س ٧٣)', en: 'Al-Kawthar (Q73)', ml: 'കൗസർ നദി (ചോ 73)' } },
    ],
  },
  {
    id: 10,
    section: { ar: 'المصير النهائي', en: 'Final Destiny', ml: 'അന്തിമ പര്യവസാനം' },
    title: { ar: 'المصير: الجنة وجهنم', en: 'Final Destiny: Paradise & Hellfire', ml: 'പര്യവസാനം: സ്വർഗ്ഗവും നരകവും' },
    questionLabel: { ar: 'س ٧٤ – ٧٨', en: 'Q 74 – 78', ml: 'ചോ 74 – 78' },
    questions: [74, 75, 76, 77, 78],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 17,
    presenterNote: {
      ar: 'الشريحة الختامية في النموذج المختصر بجدول واضح للأحكام الثلاثة بعد الحساب وتعريف الجنة وجهنم، مع زر للانتقال إلى العرض الكامل (٢٢ شريحة).',
      en: 'Concluding destiny split card pairing the Paradise & Hellfire definitions with the 3-row final judgments table and a shortcut to the full 22-slide deck.',
      ml: 'സംഗ്രഹ പതിപ്പിലെ അവസാന സ്ലൈഡ്. മൂന്ന് വിഭാഗങ്ങളുടെയും അന്തിമ വിധി പട്ടികയും സ്വർഗ്ഗ-നരക നിർവചനങ്ങളും ഇതിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان المصير ونطاق الأسئلة', en: 'Destiny display title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'جدول الأحكام النهائية', en: 'Final rulings table', ml: 'അന്തിമ വിധി പട്ടിക' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'وصف الجنة وجهنم', en: 'Paradise & Hellfire notes', ml: 'സ്വർഗ്ഗ-നരക വിവരണം' } },
      { step: 4, effect: 'Fade In', label: FX.fade, target: { ar: 'خاتمة العرض', en: 'Closing actions', ml: 'സമാപന ബട്ടണുകൾ' } },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   FULL VERBATIM ACADEMIC MODEL — 22 SLIDE METADATA
   ────────────────────────────────────────────────────────────────────────── */
export const FULL_META: MultiSlideMeta[] = [
  {
    id: 1,
    section: { ar: 'الشريحة الافتتاحية', en: 'Opening Title', ml: 'മുഖപത്രം' },
    title: { ar: 'الجواهر الكلامية — اليوم الآخر', en: 'Al-Jawāhir al-Kalāmiyyah — The Hereafter', ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ — അന്ത്യദിനം' },
    questionLabel: REF_RANGE,
    questions: [],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 1,
    presenterNote: {
      ar: 'شريحة افتتاحية رسمية للعرض الكامل (٢٢ شريحة) الذي يتضمن النص الكامل للأسئلة من ٦٠ إلى ٧٨.',
      en: 'Official title slide for the full 22-slide verbatim deck covering Questions 60–78 completely.',
      ml: 'ചോദ്യം 60 മുതൽ 78 വരെയുള്ള മുഴുവൻ പാഠഭാഗവും ഉൾക്കൊള്ളുന്ന 22 സ്ലൈഡുകളുടെ പൂർണ്ണ പതിപ്പ്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'الشعار واسم الكتاب', en: 'Medallion & book title', ml: 'ചിഹ്നവും ഗ്രന്ഥനാമവും' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'العنوان الرئيس', en: 'Main topic title', ml: 'പ്രധാന തലക്കെട്ട്' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'الفاصل الذهبي', en: 'Gold divider', ml: 'സ്വർണ്ണ വര' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'نطاق الأسئلة ٦٠–٧٨', en: 'Questions 60–78 range', ml: 'ചോദ്യങ്ങൾ 60–78' } },
    ],
  },
  {
    id: 2,
    section: { ar: 'مقدمة وخريطة العرض', en: 'Introduction & Roadmap', ml: 'ആമുഖവും രൂപരേഖയും' },
    title: { ar: 'مراحل اليوم الآخر وفهرس الأسئلة', en: 'Lesson Roadmap & Sections', ml: 'അന്ത്യദിന ഘട്ടങ്ങളും സൂചികയും' },
    questionLabel: { ar: 'نظرة تمهيدية', en: 'Overview', ml: 'ആമുഖം' },
    questions: [],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'خريطة تفاعلية للعشرة محاور؛ انقر على أي محور للانتقال إلى شريحته مباشرة.',
      en: 'Interactive 10-section roadmap; click any section to jump directly to its slide.',
      ml: 'പത്ത് വിഷയങ്ങളുടെ സംവേദനാത്മക പട്ടിക; ഏതെങ്കിലും വിഷയത്തിൽ ക്ലിക്ക് ചെയ്ത് നേരിട്ട് പോകാം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان المقدمة', en: 'Intro title', ml: 'ആമുഖ തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'شريط السياق', en: 'Academic note bar', ml: 'പഠന കുറിപ്പ്' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'المحاور ١–٥', en: 'Sections 1–5', ml: 'വിഷയങ്ങൾ 1–5' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'المحاور ٦–١٠', en: 'Sections 6–10', ml: 'വിഷയങ്ങൾ 6–10' } },
    ],
  },
  {
    id: 3,
    section: { ar: 'معنى اليوم الآخر والإيمان به', en: 'Meaning & Belief', ml: 'അർത്ഥവും വിശ്വാസവും' },
    title: { ar: 'تعريف اليوم الآخر ومعنى الإيمان به', en: 'Definition of the Last Day & Belief in It', ml: 'അന്ത്യദിന നിർവചനവും വിശ്വാസവും' },
    questionLabel: { ar: 'سؤال ٦٠', en: 'Question 60', ml: 'ചോദ്യം 60' },
    questions: [60],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'ينقسم الجواب إلى ركنين: تعريف اليوم الآخر وأهواله ومآله، ثم معنى الإيمان به وهو التصديق بكل ما ورد في القرآن والحديث.',
      en: 'Two clear pillars: the reality of the Last Day and its end, then belief in it as firm conviction in all Qur’anic and Hadith reports.',
      ml: 'മറുപടി രണ്ട് ഭാഗങ്ങളാണ്: അന്ത്യദിനത്തിന്റെ യാഥാർത്ഥ്യം, ഖുർആനിലും ഹദീസിലും വന്നവ ദൃഢമായി വിശ്വസിക്കൽ.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان المحور', en: 'Section title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٠', en: 'Question 60', ml: 'ചോദ്യം 60' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'تعريف اليوم الآخر', en: 'Definition', ml: 'നിർവചനം' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'معنى الإيمان به', en: 'Meaning of belief', ml: 'വിശ്വാസത്തിന്റെ അർത്ഥം' } },
    ],
  },
  {
    id: 4,
    section: { ar: 'مجمل الاعتقاد في اليوم الآخر', en: 'Core Beliefs in Sequence', ml: 'വിശ്വാസങ്ങളുടെ ക്രമം' },
    title: { ar: 'تسلسل الإيمان بما يتعلق باليوم الآخر', en: 'Ordered Sequence of Hereafter Beliefs', ml: 'അന്ത്യദിന വിശ്വാസങ്ങളുടെ ക്രമം' },
    questionLabel: { ar: 'سؤال ٦١', en: 'Question 61', ml: 'ചോദ്യം 61' },
    questions: [61],
    theme: 'ivory',
    totalSteps: 5,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'تسلسل المراحل السبع كما جاءت مرتّبة في سؤال ٦١.',
      en: 'The seven sequential stages listed in Question 61.',
      ml: 'ചോദ്യം 61-ൽ പറഞ്ഞ ഏഴ് ഘട്ടങ്ങൾ ക്രമമായി.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦١', en: 'Question 61', ml: 'ചോദ്യം 61' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'المراحل ١–٣', en: 'Stages 1–3', ml: 'ഘട്ടങ്ങൾ 1–3' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'المراحل ٤–٦', en: 'Stages 4–6', ml: 'ഘട്ടങ്ങൾ 4–6' } },
      { step: 5, effect: 'Wipe', label: FX.wipe, target: { ar: 'المرحلة ٧: الجنة أو جهنم', en: 'Stage 7: Final abode', ml: 'ഘട്ടം 7: അന്തിമ ഭവനം' } },
    ],
  },
  {
    id: 5,
    section: { ar: 'سؤال القبر', en: 'Questioning in the Grave', ml: 'ഖബറിലെ ചോദ്യം' },
    title: { ar: 'عودة الروح وسؤال الملكين', en: 'Return of the Soul & Two Angels', ml: 'ആത്മാവിന്റെ മടക്കവും മലക്കുകളുടെ ചോദ്യവും' },
    questionLabel: { ar: 'سؤال ٦٢ · ١/٢', en: 'Q62 · 1/2', ml: 'ചോ 62 · 1/2' },
    questions: [62],
    theme: 'emerald',
    totalSteps: 5,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'الجزء الأول من جواب سؤال ٦٢: إعادة الروح للجسد والمحاور الأربعة لسؤال الملكين.',
      en: 'First half of Q62: return of the soul and the four subjects asked by the two angels.',
      ml: 'ചോദ്യം 62-ന്റെ ഒന്നാം ഭാഗം: ആത്മാവിന്റെ മടക്കവും മലക്കുകൾ ചോദിക്കുന്ന നാല് കാര്യങ്ങളും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٢', en: 'Question 62', ml: 'ചോദ്യം 62' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'عودة الروح', en: 'Return of soul', ml: 'ആത്മാവിന്റെ മടക്കം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'أسئلة الملكين الأربعة', en: 'Four topics', ml: 'നാല് ചോദ്യവിഷയങ്ങൾ' } },
      { step: 5, effect: 'Fade In', label: FX.fade, target: { ar: 'رابط التتمة', en: 'Continuation link', ml: 'തുടർച്ചാ ലിങ്ക്' } },
    ],
  },
  {
    id: 6,
    section: { ar: 'نعيم القبر وعذابه', en: 'Blessings & Punishment', ml: 'ഖബറിലെ സുഖവും ശിക്ഷയും' },
    title: { ar: 'مآل المؤمن ومآل الكافر أو المنافق في القبر', en: 'Outcome of Believer vs. Disbeliever', ml: 'വിശ്വാസിയുടെയും നിഷേധിയുടെയും അവസ്ഥ' },
    questionLabel: { ar: 'سؤال ٦٢ · ٢/٢', en: 'Q62 · 2/2', ml: 'ചോ 62 · 2/2' },
    questions: [62],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'تتمة النص الكامل لجواب سؤال ٦٢ في مقارنة متوازنة بين نعيم المؤمن وعذاب الكافر أو المنافق.',
      en: 'Second half of Q62 comparing the believer’s bliss and the disbeliever/hypocrite’s punishment.',
      ml: 'ചോദ്യം 62-ന്റെ രണ്ടാം ഭാഗം: വിശ്വാസിയുടെ സുഖാനുഗ്രഹവും സത്യനിഷേധിയുടെ ശിക്ഷയും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'تتمة س ٦٢', en: 'Q62 header', ml: 'ചോദ്യം 62 തുടർച്ച' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'نعيم القبر', en: 'Bliss of grave', ml: 'ഖബറിലെ സുഖം' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'عذاب القبر', en: 'Punishment of grave', ml: 'ഖബറിലെ ശിക്ഷ' } },
    ],
  },
  {
    id: 7,
    section: { ar: 'نعيم القبر وعذابه', en: 'Universality of Questioning', ml: 'ചോദ്യത്തിന്റെ സാർവത്രികത' },
    title: { ar: 'شمول السؤال والنعيم والعذاب لكل من مات', en: 'Everyone Who Dies Is Questioned', ml: 'മരിച്ച എല്ലാവരും ചോദ്യം ചെയ്യപ്പെടും' },
    questionLabel: { ar: 'سؤال ٦٣', en: 'Question 63', ml: 'ചോദ്യം 63' },
    questions: [63],
    theme: 'ivory',
    totalSteps: 5,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'قدرة الله وعلمه محيطان بكل شيء، فلا يتوقف السؤال على الدفن المعتاد.',
      en: 'Allah’s power and knowledge encompass all; questioning does not depend on ordinary burial.',
      ml: 'അല്ലാഹുവിന്റെ കഴിവും അറിവും സമഗ്രമാണ്; ചോദ്യം ചെയ്യൽ ഖബറടക്കത്തെ മാത്രം ആശ്രയിച്ചല്ല.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٣', en: 'Question 63', ml: 'ചോദ്യം 63' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'القاعدة الجامعة', en: 'Universal rule', ml: 'സാർവത്രിക നിയമം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'الحالات الثلاث', en: 'Three cases', ml: 'മൂന്ന് സാഹചര്യങ്ങൾ' } },
      { step: 5, effect: 'Zoom', label: FX.zoom, target: { ar: 'القدرة والعلم الإلهي', en: 'Divine omnipotence', ml: 'അല്ലാഹുവിന്റെ കഴിവ്' } },
    ],
  },
  {
    id: 8,
    section: { ar: 'نعيم القبر وعذابه', en: 'Wisdom of the Unseen', ml: 'അദൃശ്യത്തിന്റെ യുക്തി' },
    title: { ar: 'الحكمة من حجب رؤية أحوال القبر', en: 'Why the Grave Is Veiled from Sight', ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തി' },
    questionLabel: { ar: 'سؤال ٦٤', en: 'Question 64', ml: 'ചോദ്യം 64' },
    questions: [64],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 4,
    presenterNote: {
      ar: 'يقوم التكليف على الامتحان والإيمان بالغيب ليتميز الطيب من الخبيث.',
      en: 'Moral accountability rests on belief in the unseen so the pure is distinguished from the impure.',
      ml: 'നല്ലവരെയും ചീത്തവരെയും വേർതിരിക്കാനുള്ള പരീക്ഷണമാണ് അദൃശ്യവിശ്വാസം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٤', en: 'Question 64', ml: 'ചോദ്യം 64' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'مقصد الامتحان', en: 'Purpose of test', ml: 'പരീക്ഷണ ലക്ഷ്യം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'لو انكشف الغيب', en: 'If it were visible', ml: 'നേരിൽ കണ്ടിരുന്നെങ്കിൽ' } },
    ],
  },
  {
    id: 9,
    section: { ar: 'مثال يقرب المسألة للذهن', en: 'Illustrative Analogy', ml: 'ലളിത ഉദാഹരണം' },
    title: { ar: 'مثال يقرب مسألة القبر للذهن', en: 'The Analogy of the Sleeper', ml: 'ഉറങ്ങുന്നവന്റെ ഉദാഹരണം' },
    questionLabel: { ar: 'سؤال ٦٥', en: 'Question 65', ml: 'ചോദ്യം 65' },
    questions: [65],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 4,
    presenterNote: {
      ar: 'مثال النائم بجوار المستيقظ يقرّب إمكان النعيم والألم دون إدراك الحاضرين.',
      en: 'The sleeper beside an awake companion illustrates unseen joy or pain.',
      ml: 'ഉറങ്ങുന്നയാളും അടുത്തിരിക്കുന്നയാളും തമ്മിലുള്ള ഉദാഹരണം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٥', en: 'Question 65', ml: 'ചോദ്യം 65' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'حالة النائم', en: 'The sleeper', ml: 'ഉറങ്ങുന്നവൻ' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'حالة الميت', en: 'The deceased', ml: 'മരിച്ചയാൾ' } },
    ],
  },
  {
    id: 10,
    section: { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' },
    title: { ar: 'النشأة الأخرى والقيام إلى الموقف', en: 'Second Creation & Gathering at al-Mawqif', ml: 'പുനർസൃഷ്ടിയും മൗഖിഫിലെ സംഗമവും' },
    questionLabel: { ar: 'سؤال ٦٦', en: 'Question 66', ml: 'ചോദ്യം 66' },
    questions: [66],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 5,
    presenterNote: {
      ar: 'يعرّف سؤال ٦٦ حشر الأجساد وإعادة الخلق والاجتماع في الموقف.',
      en: 'Defines bodily resurrection, new creation, and gathering at al-Mawqif.',
      ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനവും മൗഖിഫിലെ ഒരുമിച്ചുകൂട്ടലും വിവരിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٦', en: 'Question 66', ml: 'ചോദ്യം 66' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'الجواب الكامل', en: 'Full answer', ml: 'പൂർണ്ണ മറുപടി' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'المراحل الثلاث', en: 'Three stages', ml: 'മൂന്ന് ഘട്ടങ്ങൾ' } },
    ],
  },
  {
    id: 11,
    section: { ar: 'الحساب', en: 'The Day of Reckoning', ml: 'വിചാരണ ദിനം' },
    title: { ar: 'تقرير العباد وشهادة الجوارح', en: 'Reckoning & Testimony of Limbs', ml: 'വിചാരണയും അവയവങ്ങളുടെ സാക്ഷ്യവും' },
    questionLabel: { ar: 'سؤال ٦٧', en: 'Question 67', ml: 'ചോദ്യം 67' },
    questions: [67],
    theme: 'emerald',
    totalSteps: 5,
    linkedSlideId: 6,
    presenterNote: {
      ar: 'يتضمن الجواب مشهد الحساب وشهادة الجوارح وقيام الحجة مع الآية الكريمة.',
      en: 'Covers individual accounting, limbs testifying, established proof, and the Qur’anic verse.',
      ml: 'വ്യക്തിഗത വിചാരണ, അവയവങ്ങളുടെ സാക്ഷ്യം, ഖുർആൻ വചനം എന്നിവ ഉൾക്കൊള്ളുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٧', en: 'Question 67', ml: 'ചോദ്യം 67' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'نص الجواب', en: 'Answer text', ml: 'മറുപടി' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'محطات الحساب', en: 'Key points', ml: 'പ്രധാന പോയിന്റുകൾ' } },
      { step: 5, effect: 'Zoom', label: FX.zoom, target: { ar: 'الآية الكريمة', en: 'Qur’anic verse', ml: 'ഖുർആൻ വചനം' } },
    ],
  },
  {
    id: 12,
    section: { ar: 'الميزان وإعطاء الكتب', en: 'Scale & Records of Deeds', ml: 'മീസാനും കർമ്മരേഖയും' },
    title: { ar: 'وزن الأعمال وأصحاب اليمين والشمال', en: 'Weighing of Deeds: Right & Left Hand', ml: 'കർമ്മങ്ങളുടെ തൂക്കവും രേഖകളും' },
    questionLabel: { ar: 'سؤال ٦٨', en: 'Question 68', ml: 'ചോദ്യം 68' },
    questions: [68],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 7,
    presenterNote: {
      ar: 'وزن الأعمال لينكشف لكل إنسان مقدار عمله، وانقسام الناس إلى أصحاب اليمين وأصحاب الشمال.',
      en: 'Deeds are weighed so every person sees their exact measure: right hand vs. left hand.',
      ml: 'ഓരോരുത്തരുടെയും കർമ്മങ്ങളുടെ അളവ് വ്യക്തമാകുന്ന വിചാരണയ്ക്ക് ശേഷമുള്ള തുലാസ്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٨', en: 'Question 68', ml: 'ചോദ്യം 68' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'حقيقة وزن الأعمال', en: 'Weighing principle', ml: 'തൂക്കത്തിന്റെ തത്വം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'اليمين والشمال', en: 'Right & left hand', ml: 'വലതും ഇടതും' } },
    ],
  },
  {
    id: 13,
    section: { ar: 'الصراط', en: 'The Bridge', ml: 'സ്വിറാത്വ് പാലം' },
    title: { ar: 'أحوال الناس في المرور على الصراط', en: 'Crossing the Bridge (aṣ-Ṣirāṭ)', ml: 'സ്വിറാത്വ് പാലം കടക്കുന്ന അവസ്ഥകൾ' },
    questionLabel: { ar: 'سؤال ٦٩', en: 'Question 69', ml: 'ചോദ്യം 69' },
    questions: [69],
    theme: 'emerald',
    totalSteps: 5,
    linkedSlideId: 8,
    presenterNote: {
      ar: 'تعريف الصراط، وتفاوت سرعة المؤمنين عليه، وسقوط الكافرين والعصاة، وتشبيه تسيير الطير.',
      en: 'Definition of the Bridge, varying crossing speeds, those who slip, and the birds analogy.',
      ml: 'സ്വിറാത്വിന്റെ നിർവചനം, കടന്നുപോകുന്ന വേഗതകൾ, വഴുതിവീഴുന്നവർ, പക്ഷിയുടെ ഉപമ.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٩', en: 'Question 69', ml: 'ചോദ്യം 69' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'تعريف الصراط', en: 'Definition', ml: 'നിർവചനം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'أحوال العبور', en: 'Crossing states', ml: 'കടന്നുപോകുന്ന രീതികൾ' } },
      { step: 5, effect: 'Zoom', label: FX.zoom, target: { ar: 'من يسير الطير في الهواء', en: 'Closing maxim', ml: 'സമാപന വാചകം' } },
    ],
  },
  {
    id: 14,
    section: { ar: 'الشفاعة', en: 'Intercession', ml: 'ശഫാഅത്ത് (ശുപാർശ)' },
    title: { ar: 'من يشفع يوم القيامة وفيمن يشفعون؟', en: 'Who Intercedes & For Whom?', ml: 'ആരാണ് ശുപാർശ ചെയ്യുക? ആർക്കുവേണ്ടി?' },
    questionLabel: { ar: 'س ٧٠ و٧١ · ١/٢', en: 'Q70–71 · 1/2', ml: 'ചോ 70–71 · 1/2' },
    questions: [70, 71],
    theme: 'ivory',
    totalSteps: 5,
    linkedSlideId: 9,
    presenterNote: {
      ar: 'الأصناف الأربعة للشفعاء وبيان أن الشفاعة تكون في بعض المؤمنين العاصين.',
      en: 'The four groups of intercessors and that they intercede for some disobedient believers.',
      ml: 'ശുപാർശ ചെയ്യുന്ന നാല് വിഭാഗങ്ങളും ശുപാർശ ലഭിക്കുന്നവരും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٠', en: 'Question 70', ml: 'ചോദ്യം 70' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'الأصناف الأربعة', en: 'Four groups', ml: 'നാല് വിഭാഗങ്ങൾ' } },
      { step: 4, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧١', en: 'Question 71', ml: 'ചോദ്യം 71' } },
      { step: 5, effect: 'Wipe', label: FX.wipe, target: { ar: 'جواب س ٧١', en: 'Answer 71', ml: 'മറുപടി 71' } },
    ],
  },
  {
    id: 15,
    section: { ar: 'الشفاعة', en: 'Intercession — Divine Permission', ml: 'ശഫാഅത്തും അനുവാദവും' },
    title: { ar: 'حكم الشفاعة في الكفار واشتراط الإذن', en: 'No Intercession for Disbelievers', ml: 'സത്യനിഷേധികൾക്ക് ശുപാർശയില്ല' },
    questionLabel: { ar: 'س ٧٢ · ٢/٢', en: 'Q72 · 2/2', ml: 'ചോ 72 · 2/2' },
    questions: [72],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 9,
    presenterNote: {
      ar: 'عدم وقوع الشفاعة في أحد من الكفار واشتراط الإذن الإلهي مع الآيتين الكريمتين.',
      en: 'Intercession is impossible for disbelievers; divine permission is absolute (two verses).',
      ml: 'സത്യനിഷേധികൾക്ക് ശുപാർശ സാധ്യമല്ലെന്നും അല്ലാഹുവിന്റെ അനുവാദം നിർബന്ധമാണെന്നും വ്യക്തമാക്കുന്ന രണ്ട് ആയത്തുകൾ.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٢', en: 'Question 72', ml: 'ചോദ്യം 72' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'الحكم وتعليله', en: 'Ruling & reason', ml: 'വിധിയും കാരണവും' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'الآيتان الكريمتان', en: 'Two Qur’anic verses', ml: 'രണ്ട് ഖുർആൻ വചനങ്ങൾ' } },
    ],
  },
  {
    id: 16,
    section: { ar: 'الكوثر', en: 'Al-Kawthar', ml: 'കൗസർ നദി' },
    title: { ar: 'نهر الكوثر وأوصافه الشريفة', en: 'The River al-Kawthar & Its Qualities', ml: 'കൗസർ നദിയും അതിന്റെ സവിശേഷതകളും' },
    questionLabel: { ar: 'سؤال ٧٣', en: 'Question 73', ml: 'ചോദ്യം 73' },
    questions: [73],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 9,
    presenterNote: {
      ar: 'تعريف نهر الكوثر وأوصافه الثلاثة: اللون والطعم وأثر الشرب منه.',
      en: 'Definition of al-Kawthar and its three blessed attributes.',
      ml: 'കൗസർ നദിയുടെ നിർവചനവും മൂന്ന് ഗുണങ്ങളും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٣', en: 'Question 73', ml: 'ചോദ്യം 73' } },
      { step: 3, effect: 'Zoom', label: FX.zoom, target: { ar: 'نهر في الجنة', en: 'River in Paradise', ml: 'സ്വർഗ്ഗത്തിലെ നദി' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'الأوصاف الثلاثة', en: 'Three traits', ml: 'മൂന്ന് ഗുണങ്ങൾ' } },
    ],
  },
  {
    id: 17,
    section: { ar: 'أحكام العباد بعد الحساب', en: 'Final Judgments', ml: 'വിചാരണയ്ക്ക് ശേഷമുള്ള വിധികൾ' },
    title: { ar: 'حكم المؤمن الطائع وحكم الكافر أو المنافق', en: 'Obedient Believer vs. Disbeliever', ml: 'അനുസരണയുള്ള വിശ്വാസിയും നിഷേധിയും' },
    questionLabel: { ar: 'س ٧٤ و٧٥ · ١/٢', en: 'Q74–75 · 1/2', ml: 'ചോ 74–75 · 1/2' },
    questions: [74, 75],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'مقارنة حكم المؤمن الطائع بحكم الكافر أو المنافق بعد الحساب.',
      en: 'Contrasts the final ruling of the obedient believer with that of the disbeliever or hypocrite.',
      ml: 'വിചാരണയ്ക്ക് ശേഷം അനുസരണയുള്ള വിശ്വാസിയുടെയും സത്യനിഷേധിയുടെയും അന്തിമ വിധി.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'سؤال وجواب ٧٤', en: 'Q&A 74', ml: 'ചോദ്യോത്തരം 74' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'سؤال وجواب ٧٥', en: 'Q&A 75', ml: 'ചോദ്യോത്തരം 75' } },
      { step: 4, effect: 'Fade In', label: FX.fade, target: { ar: 'رابط سؤال ٧٦', en: 'Link to Q76', ml: 'ചോദ്യം 76 ലിങ്ക്' } },
    ],
  },
  {
    id: 18,
    section: { ar: 'أحكام العباد بعد الحساب', en: 'Disobedient Believer', ml: 'പാപിയായ സത്യവിശ്വാസി' },
    title: { ar: 'حكم المؤمن العاصي بعد الحساب', en: 'Ruling on the Disobedient Believer', ml: 'പാപിയായ സത്യവിശ്വാസിയുടെ വിധി' },
    questionLabel: { ar: 'س ٧٦ · ٢/٢', en: 'Q76 · 2/2', ml: 'ചോ 76 · 2/2' },
    questions: [76],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'مخطط المسارين للمؤمن العاصي: المغفرة الابتدائية أو التعذيب بقدر الذنب ثم الخلود في الجنة.',
      en: 'Two-branch flow: immediate forgiveness, or finite punishment followed by eternal Paradise.',
      ml: 'രണ്ട് സാധ്യതകൾ: ആദ്യം തന്നെ പൊറുക്കൽ, അല്ലെങ്കിൽ നിശ്ചിത ശിക്ഷയ്ക്കു ശേഷം ശാശ്വത സ്വർഗ്ഗം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٦', en: 'Question 76', ml: 'ചോദ്യം 76' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'الاحتمالان', en: 'Two branches', ml: 'രണ്ട് വഴികൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'المآل النهائي: الجنة', en: 'Eternal Paradise', ml: 'അന്തിമ ഫലം: സ്വർഗ്ഗം' } },
    ],
  },
  {
    id: 19,
    section: { ar: 'المآل الأخير · الجنة', en: 'Final Destination — Paradise', ml: 'അന്തിമ ഭവനം · സ്വർഗ്ഗം' },
    title: { ar: 'الجنة: دار النعيم المقيم', en: 'Paradise: Abode of Everlasting Bliss', ml: 'സ്വർഗ്ഗം: ശാശ്വത സുഖാനുഗ്രഹ ഭവനം' },
    questionLabel: { ar: 'سؤال ٧٧', en: 'Question 77', ml: 'ചോദ്യം 77' },
    questions: [77],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'تعريف الجنة وجمل وصفها الثلاث الواردة في السؤال ٧٧.',
      en: 'Definition of Paradise and its three descriptions from Q77.',
      ml: 'ചോദ്യം 77-ലെ സ്വർഗ്ഗത്തിന്റെ മൂന്ന് വർണ്ണനകൾ.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان الجنة', en: 'Paradise heading', ml: 'സ്വർഗ്ഗം തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٧', en: 'Question 77', ml: 'ചോദ്യം 77' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'وصف دار النعيم', en: 'Bliss description', ml: 'വിവരണം' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'ما لا عين رأت', en: 'No eye has seen', ml: 'കണ്ണുകൾ കാണാത്തവ' } },
    ],
  },
  {
    id: 20,
    section: { ar: 'المآل الأخير · جهنم', en: 'Final Destination — Hellfire', ml: 'അന്തിമ ഭവനം · നരകം' },
    title: { ar: 'جهنم: دار العذاب المقيم', en: 'Hellfire: Abode of Everlasting Punishment', ml: 'നരകം: ശാശ്വത ശിക്ഷാ ഭവനം' },
    questionLabel: { ar: 'سؤال ٧٨', en: 'Question 78', ml: 'ചോദ്യം 78' },
    questions: [78],
    theme: 'ember',
    totalSteps: 3,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'تعريف جهنم بأسلوب بصري وقور ورصين يراعي هيبة المقام.',
      en: 'Dignified, restrained visual design for the definition of Hellfire (Q78).',
      ml: 'ഗാംഭീര്യത്തോടെയുള്ള നരകത്തിന്റെ നിർവചനം (ചോദ്യം 78).',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان جهنم', en: 'Hellfire heading', ml: 'നരകം തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٧٨', en: 'Question 78', ml: 'ചോദ്യം 78' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'نص الجواب', en: 'Full answer', ml: 'പൂർണ്ണ മറുപടി' } },
    ],
  },
  {
    id: 21,
    section: { ar: 'خلاصة مقارنة', en: 'Academic Synthesis', ml: 'താരതമ്യ സംഗ്രഹം' },
    title: { ar: 'جدول جامع لأحوال العباد ومآلهم', en: 'Comparison Table of Final Outcomes', ml: 'മൂന്ന് വിഭാഗങ്ങളുടെയും താരതമ്യ പട്ടിക' },
    questionLabel: { ar: 'مراجعة ٦٩–٧٨', en: 'Review 69–78', ml: 'അവലോകനം 69–78' },
    questions: [],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'جدول مراجعة تعليمي يقتصر على المعاني الصريحة الواردة في الأسئلة ٦٩–٧٨.',
      en: 'Review matrix summarizing only the explicit rulings given in Questions 69–78.',
      ml: 'ചോദ്യം 69–78 അടിസ്ഥാനമാക്കിയുള്ള താരതമ്യ അവലോകന പട്ടിക.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان الجدول', en: 'Table heading', ml: 'പട്ടിക തലക്കെട്ട്' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'المؤمن الطائع', en: 'Obedient believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'المؤمن العاصي', en: 'Disobedient believer', ml: 'പാപിയായ വിശ്വാസി' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'الكافر أو المنافق', en: 'Disbeliever/Hypocrite', ml: 'സത്യനിഷേധി/കപടൻ' } },
    ],
  },
  {
    id: 22,
    section: { ar: 'الشريحة الختامية', en: 'Conclusion & Key Lesson', ml: 'ഉപസംഹാരം' },
    title: { ar: 'الدرس المستفاد وخاتمة العرض', en: 'Key Lesson & Closing', ml: 'പ്രധാന പാഠവും സമാപനവും' },
    questionLabel: { ar: 'خاتمة', en: 'Closing', ml: 'സമാപനം' },
    questions: [],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'خلاصة تربوية تربط الإيمان بالعمل الصالح والاستقامة ومراقبة الأعمال.',
      en: 'Reflective takeaway tying belief in the Hereafter to uprightness, obligations, and mindfulness of deeds.',
      ml: 'അന്ത്യദിന വിശ്വാസത്തെ സൽകർമ്മങ്ങളോടും നേർമാർഗ്ഗത്തോടും ബന്ധിപ്പിക്കുന്ന സമാപന സന്ദേശം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'الشعار والعنوان', en: 'Emblem & title', ml: 'ചിഹ്നവും തലക്കെട്ടും' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'الدرس المستفاد', en: 'Core reflection', ml: 'പ്രധാന സന്ദേശം' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'الركائز الثلاث', en: 'Three pillars', ml: 'മൂന്ന് തൂണുകൾ' } },
      { step: 4, effect: 'Fade In', label: FX.fade, target: { ar: 'الخاتمة', en: 'Closing line', ml: 'സമാപനം' } },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   PROFESSIONAL EXECUTIVE KEYNOTE MODEL — 5 CHAPTERS & 15 SLIDES (Q60–78)
   ────────────────────────────────────────────────────────────────────────── */
export interface ProChapter {
  index: number;
  roman: string;
  short: TriText;
  title: TriText;
  subtitle: TriText;
  qRange: TriText;
  startSlideId: number;
}

export const PRO_CHAPTERS: ProChapter[] = [
  {
    index: 1,
    roman: 'I',
    short: { ar: 'التأسيس', en: 'Foundations', ml: 'അടിസ്ഥാനം' },
    title: { ar: 'مفهوم اليوم الآخر وتسلسله', en: 'Foundations & Chronology', ml: 'അന്ത്യദിന സങ്കൽപ്പവും ക്രമവും' },
    subtitle: { ar: 'تعريف اليوم الآخر، معنى الإيمان به، والمراحل السبع', en: 'Definition, meaning of belief & 7 ordered stages', ml: 'നിർവചനം, വിശ്വാസത്തിന്റെ അർത്ഥം, 7 ഘട്ടങ്ങൾ' },
    qRange: { ar: 'س ٦٠ – ٦١', en: 'Q60–61', ml: 'ചോ 60–61' },
    startSlideId: 3,
  },
  {
    index: 2,
    roman: 'II',
    short: { ar: 'البرزخ', en: 'The Grave', ml: 'ഖബർ' },
    title: { ar: 'أحوال القبر وحكمة الغيب', en: 'Questioning & Realm of the Grave', ml: 'ഖബറിലെ ചോദ്യവും അദൃശ്യ യുക്തിയും' },
    subtitle: { ar: 'عودة الروح، سؤال الملكين، النعيم والعذاب، الشمول والمثال', en: 'Two angels, bliss vs. punishment, scope & analogy', ml: 'മലക്കുകളുടെ ചോദ്യം, സുഖശിക്ഷകൾ, ഉദാഹരണം' },
    qRange: { ar: 'س ٦٢ – ٦٥', en: 'Q62–65', ml: 'ചോ 62–65' },
    startSlideId: 5,
  },
  {
    index: 3,
    roman: 'III',
    short: { ar: 'الموقف', en: 'Reckoning', ml: 'വിചാരണ' },
    title: { ar: 'الحشر والحساب والميزان', en: 'Resurrection, Reckoning & Scale', ml: 'പുനരുത്ഥാനം, വിചാരണ, തുലാസ്' },
    subtitle: { ar: 'النشأة الأخرى، شهادة الجوارح، وزن الأعمال والكتب', en: 'Al-Mawqif, testimony of limbs & records of deeds', ml: 'മൗഖിഫ്, അവയവ സാക്ഷ്യം, കർമ്മരേഖകൾ' },
    qRange: { ar: 'س ٦٦ – ٦٨', en: 'Q66–68', ml: 'ചോ 66–68' },
    startSlideId: 9,
  },
  {
    index: 4,
    roman: 'IV',
    short: { ar: 'العبور', en: 'Crossing', ml: 'പാലം' },
    title: { ar: 'الصراط والشفاعة والكوثر', en: 'The Bridge, Intercession & Kawthar', ml: 'സ്വിറാത്വ്, ശഫാഅത്ത്, കൗസർ' },
    subtitle: { ar: 'أحوال المرور، الشفعاء بإذن الله، وأوصاف نهر الكوثر', en: 'Crossing speeds, divine permission & al-Kawthar', ml: 'പാലം കടക്കൽ, ശുപാർശ നിയമങ്ങൾ, കൗസർ നദി' },
    qRange: { ar: 'س ٦٩ – ٧٣', en: 'Q69–73', ml: 'ചോ 69–73' },
    startSlideId: 12,
  },
  {
    index: 5,
    roman: 'V',
    short: { ar: 'المآل', en: 'Destiny', ml: 'പര്യവസാനം' },
    title: { ar: 'الأحكام النهائية والداران', en: 'Final Judgments & Eternal Abodes', ml: 'അന്തിമ വിധികളും ശാശ്വത ഭവനങ്ങളും' },
    subtitle: { ar: 'مآل الفرق الثلاث، وصف الجنة وجهنم، والدرس المستفاد', en: 'Three rulings, Paradise, Hellfire & key lesson', ml: 'മൂന്ന് വിധികൾ, സ്വർഗ്ഗം, നരകം, പ്രധാന പാഠം' },
    qRange: { ar: 'س ٧٤ – ٧٨', en: 'Q74–78', ml: 'ചോ 74–78' },
    startSlideId: 14,
  },
];

export const PRO_META: MultiSlideMeta[] = [
  {
    id: 1,
    section: { ar: 'الغلاف التنفيذي', en: 'Executive Cover', ml: 'മുഖപത്രം' },
    title: { ar: 'الجواهر الكلامية — اليوم الآخر', en: 'Al-Jawāhir al-Kalāmiyyah — The Hereafter', ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ — അന്ത്യദിനം' },
    questionLabel: REF_RANGE,
    questions: [],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 1,
    presenterNote: {
      ar: 'الشريحة الافتتاحية للنموذج الاحترافي (١٥ شريحة): هوية جامعية معمارية رصينة تغطي جميع الأسئلة ٦٠–٧٨ مع دعم ٦ أنماط لغوية وتصدير PowerPoint مباشر.',
      en: 'Executive cover of the 15-slide Professional Model. Designed in a calm university-keynote aesthetic covering all Questions 60–78 verbatim with 6 language options and direct .pptx export.',
      ml: '15 സ്ലൈഡുകളുള്ള പ്രൊഫഷണൽ പ്രസന്റേഷന്റെ മുഖപത്രം. ചോദ്യം 60–78 പൂർണ്ണമായി 6 ഭാഷാ രീതികളിലും നേരിട്ടുള്ള PPTX ഡൗൺലോഡിലും ലഭ്യമാണ്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'بيانات الوحدة واسم الكتاب', en: 'Module tag & book title', ml: 'യൂണിറ്റ് വിവരവും ഗ്രന്ഥനാമവും' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'العنوان الرئيس: اليوم الآخر', en: 'Main title: The Hereafter', ml: 'പ്രധാന തലക്കെട്ട്' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'شريط المؤشرات الأكاديمية', en: 'Key metrics strip', ml: 'പ്രധാന സൂചികകൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'الصورة المعمارية وأزرار البدء', en: 'Architectural visual & CTAs', ml: 'ചിത്രവും ബട്ടണുകളും' } },
    ],
  },
  {
    id: 2,
    section: { ar: 'خريطة المحاور', en: 'Executive Agenda', ml: 'വിഷയക്രമം' },
    title: { ar: 'البنية المنهجية للدرس — ٥ محاور رئيسة', en: 'Structured Agenda — 5 Core Chapters', ml: 'പഠന രൂപരേഖ — 5 പ്രധാന അധ്യായങ്ങൾ' },
    questionLabel: REF_RANGE,
    questions: [],
    theme: 'ivory',
    totalSteps: 3,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'خريطة تنفيذية تختصر الأسئلة ١٩ في خمسة فصول متدرجة زمنياً؛ يمكن النقر على أي فصل للانتقال الفوري إليه.',
      en: 'Executive agenda organizing all 19 textbook questions into 5 chronological chapters. Click any chapter row to jump directly to its section.',
      ml: '19 ചോദ്യങ്ങളെ 5 പ്രധാന അധ്യായങ്ങളായി ക്രമീകരിച്ചിരിക്കുന്നു. ഏതെങ്കിലും അധ്യായത്തിൽ ക്ലിക്ക് ചെയ്ത് നേരിട്ട് പ്രവേശിക്കാം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان وعمود الإحصاءات', en: 'Heading & monograph stats', ml: 'തലക്കെട്ടും സ്ഥിതിവിവരങ്ങളും' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'الفصول ١–٣', en: 'Chapters I–III', ml: 'അധ്യായങ്ങൾ I–III' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'الفصول ٤–٥', en: 'Chapters IV–V', ml: 'അധ്യായങ്ങൾ IV–V' } },
    ],
  },
  {
    id: 3,
    chapterIndex: 1,
    section: { ar: 'المحور الأول · التأسيس', en: 'Chapter I · Foundations', ml: 'അധ്യായം I · അടിസ്ഥാനം' },
    title: { ar: 'معنى اليوم الآخر وحقيقة الإيمان به', en: 'Definition of the Last Day & Belief in It', ml: 'അന്ത്യദിനത്തിന്റെ നിർവചനവും വിശ്വാസവും' },
    questionLabel: { ar: 'سؤال ٦٠', en: 'Question 60', ml: 'ചോദ്യം 60' },
    questions: [60],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'تحليل ثنائي واضح للسؤال ٦٠: العمود الأول يبرز حقيقة اليوم الآخر ومراحله ومآله، واللوحة الزمردية تبرز ركن التصديق الجازم بكل ما ورد في القرآن والحديث.',
      en: 'Structured dual analysis of Q60: left/start defines the reality and outcome of the Last Day; the emerald monolith isolates firm conviction in the Qur’an and Hadith.',
      ml: 'ചോദ്യം 60-ന്റെ വ്യക്തമായ രണ്ട് ഭാഗങ്ങൾ: അന്ത്യദിനത്തിന്റെ യാഥാർത്ഥ്യവും, ഖുർആനിലും ഹദീസിലും വന്നവ ദൃഢമായി വിശ്വസിക്കലും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان ونص سؤال ٦٠', en: 'Title & Q60 strip', ml: 'തലക്കെട്ടും ചോദ്യം 60-ഉം' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'أولاً: تعريف اليوم الآخر', en: 'Part A: Reality of the Last Day', ml: 'ഭാഗം A: നിർവചനം' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'ثانياً: معنى الإيمان به', en: 'Part B: Essence of Belief', ml: 'ഭാഗം B: വിശ്വാസത്തിന്റെ അർത്ഥം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'المرتكزات الثلاثة المستخلصة', en: 'Key takeaway markers', ml: 'പ്രധാന ആശയങ്ങൾ' } },
    ],
  },
  {
    id: 4,
    chapterIndex: 1,
    section: { ar: 'المحور الأول · التأسيس', en: 'Chapter I · Foundations', ml: 'അധ്യായം I · അടിസ്ഥാനം' },
    title: { ar: 'التسلسل الزمني لمنازل اليوم الآخر', en: 'Chronological Sequence of the Hereafter', ml: 'അന്ത്യദിന ഘട്ടങ്ങളുടെ കാലക്രമം' },
    questionLabel: { ar: 'سؤال ٦١', en: 'Question 61', ml: 'ചോദ്യം 61' },
    questions: [61],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 2,
    presenterNote: {
      ar: 'خط زمني أفقي متكامل يعرض المراحل السبع المرتّبة في جواب سؤال ٦١، مع إبراز المحطة الختامية بين الجنة وجهنم.',
      en: 'Horizontal 7-node architectural timeline presenting the exact order given in Question 61, culminating in Paradise and Hellfire.',
      ml: 'ചോദ്യം 61-ൽ പറഞ്ഞ ഏഴ് ഘട്ടങ്ങളും തിരശ്ചീന ടൈംലൈനിൽ ക്രമമായി അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان ونص سؤال ٦١', en: 'Title & Q61 banner', ml: 'തലക്കെട്ടും ചോദ്യം 61-ഉം' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'المراحل ١–٣ على المحور', en: 'Timeline nodes 1–3', ml: 'ഘട്ടങ്ങൾ 1–3' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'المراحل ٤–٦ على المحور', en: 'Timeline nodes 4–6', ml: 'ഘട്ടങ്ങൾ 4–6' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'المرحلة ٧: الجنة دار النعيم وجهنم دار العذاب', en: 'Stage 7: Final abodes band', ml: 'ഘട്ടം 7: അന്തിമ ഭവനങ്ങൾ' } },
    ],
  },
  {
    id: 5,
    chapterIndex: 2,
    section: { ar: 'المحور الثاني · البرزخ', en: 'Chapter II · The Grave', ml: 'അധ്യായം II · ഖബർ' },
    title: { ar: 'سؤال القبر: عودة الروح وسؤال الملكين', en: 'Questioning in the Grave: Soul & Two Angels', ml: 'ഖബറിലെ ചോദ്യം: ആത്മാവും മലക്കുകളും' },
    questionLabel: { ar: 'سؤال ٦٢ · ١/٢', en: 'Q62 · 1/2', ml: 'ചോ 62 · 1/2' },
    questions: [62],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'الجزء الأول من جواب سؤال ٦٢ في تخطيط مقسوم (٤/٨): لوحة بصرية جانبية هادئة وبجانبها خطوتا عودة الروح والأسئلة الأربعة للملكين.',
      en: 'Part 1 of Q62 in an asymmetric 4/8 split pairing the lantern panel with the return of the soul and the 2×2 matrix of the two angels’ four questions.',
      ml: 'ചോദ്യം 62-ന്റെ ഒന്നാം ഭാഗം: ആത്മാവിന്റെ മടക്കവും മലക്കുകൾ ചോദിക്കുന്ന നാല് കാര്യങ്ങളും വ്യക്തമായ 2×2 ഗ്രിഡിൽ.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'اللوحة الجانبية والعنوان', en: 'Side photo panel & heading', ml: 'വശത്തെ ചിത്രവും തലക്കെട്ടും' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'نص سؤال ٦٢', en: 'Q62 question strip', ml: 'ചോദ്യം 62' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'الخطوة ١: عودة الروح للجسد', en: 'Step 01: Return of the soul', ml: 'ഘട്ടം 01: ആത്മാവിന്റെ മടക്കം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'الخطوة ٢: الأسئلة الأربعة', en: 'Step 02: Four questions grid', ml: 'ഘട്ടം 02: നാല് ചോദ്യങ്ങൾ' } },
    ],
  },
  {
    id: 6,
    chapterIndex: 2,
    section: { ar: 'المحور الثاني · البرزخ', en: 'Chapter II · The Grave', ml: 'അധ്യായം II · ഖബർ' },
    title: { ar: 'مقارنة مآل الميت: نعيم القبر وعذابه', en: 'Comparative Outcome: Bliss vs. Punishment', ml: 'താരതമ്യം: ഖബറിലെ സുഖവും ശിക്ഷയും' },
    questionLabel: { ar: 'سؤال ٦٢ · ٢/٢', en: 'Q62 · 2/2', ml: 'ചോ 62 · 2/2' },
    questions: [62],
    theme: 'ivory',
    totalSteps: 3,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'الجزء الثاني الكامل من جواب سؤال ٦٢ في لوحة مقارنة متوازنة بين نعيم المؤمن الصالح وعذاب الكافر أو المنافق مع نص الخطاب الوارد لكل فريق.',
      en: 'Complete Part 2 of Q62 displayed as a disciplined diptych contrasting the believer’s bliss and the disbeliever/hypocrite’s punishment, with each exact proclamation.',
      ml: 'ചോദ്യം 62-ന്റെ രണ്ടാം ഭാഗം: വിശ്വാസിയുടെ സുഖാനുഗ്രഹവും സത്യനിഷേധിയുടെ ശിക്ഷയും നേർക്കുനേർ താരതമ്യം ചെയ്യുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان والإحالة المرجعية', en: 'Title & Q62 reference', ml: 'തലക്കെട്ടും സൂചനയും' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'عمود المؤمن · نعيم القبر', en: 'Believer · Bliss panel', ml: 'വിശ്വാസി · സുഖാനുഗ്രഹം' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'عمود الكافر أو المنافق · العذاب', en: 'Disbeliever · Punishment panel', ml: 'നിഷേധി · ശിക്ഷ' } },
    ],
  },
  {
    id: 7,
    chapterIndex: 2,
    section: { ar: 'المحور الثاني · البرزخ', en: 'Chapter II · The Grave', ml: 'അധ്യായം II · ഖബർ' },
    title: { ar: 'شمول سؤال القبر لكل من مات', en: 'Universality of Questioning for All Who Die', ml: 'മരിച്ച എല്ലാവർക്കും ചോദ്യം ബാധകമാണ്' },
    questionLabel: { ar: 'سؤال ٦٣', en: 'Question 63', ml: 'ചോദ്യം 63' },
    questions: [63],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 3,
    presenterNote: {
      ar: 'توضيح القاعدة العقدية الشاملة في سؤال ٦٣: استواء جميع حالات الموت تحت قدرة الله تعالى وعلمه وخبرته.',
      en: 'Illustrates Q63’s universal theological rule: all circumstances of death stand equal before Allah’s absolute power and knowledge.',
      ml: 'മരണ സാഹചര്യം ഏതായാലും എല്ലാവരും ചോദ്യം ചെയ്യപ്പെടുമെന്ന ചോദ്യം 63-ലെ സാർവത്രിക നിയമം വ്യക്തമാക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان ونص سؤال ٦٣', en: 'Title & Q63 question strip', ml: 'തലക്കെട്ടും ചോദ്യം 63-ഉം' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'القاعدة الجامعة: نعم كل من مات يسأل', en: 'Affirmative universal thesis', ml: 'പ്രധാന തത്വം' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'الحالات الثلاث المتساوية', en: 'Three equal conditions', ml: 'മൂന്ന് തുല്യ സാഹചര്യങ്ങൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'الشريط الختامي للقدرة والعلم', en: 'Closing divine power banner', ml: 'സമാപന ബാനർ' } },
    ],
  },
  {
    id: 8,
    chapterIndex: 2,
    section: { ar: 'المحور الثاني · البرزخ', en: 'Chapter II · The Grave', ml: 'അധ്യായം II · ഖബർ' },
    title: { ar: 'حكمة حجب الغيب ومثال النائم التقريبي', en: 'Wisdom of the Unseen & The Sleeper Analogy', ml: 'അദൃശ്യത്തിന്റെ യുക്തിയും ഉറങ്ങുന്നവന്റെ ഉദാഹരണവും' },
    questionLabel: { ar: 'س ٦٤ – ٦٥', en: 'Q64–65', ml: 'ചോ 64–65' },
    questions: [64, 65],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 4,
    presenterNote: {
      ar: 'تجمع الشريحة في طبقتين متكاملتين: التعليل العقدي لحجب أبصار الناس امتحاناً لهم (س ٦٤)، متبوعاً بالتشبيه الحسي المقرب للذهن بين النائم والميت (س ٦٥).',
      en: 'Two-tier synthesis combining the theological reason for veiling the grave (Q64) with the side-by-side analogy of the sleeper and the deceased (Q65).',
      ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തിയും (ചോ 64) ഉറങ്ങുന്നവന്റെ ഉദാഹരണവും (ചോ 65) രണ്ട് വ്യക്തമായ തലങ്ങളിലായി.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان الشريحة', en: 'Slide title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'القسم العلوي: س ٦٤ وحكمة الامتحان', en: 'Upper band: Q64 & test of faith', ml: 'മുകൾ ഭാഗം: ചോദ്യം 64' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'ثنائيات التمايز الثلاث', en: 'Three distinction pairs', ml: 'മൂന്ന് വേർതിരിവുകൾ' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'القسم السفلي: س ٦٥ (النائم ↔ الميت)', en: 'Lower band: Q65 parallel analogy', ml: 'താഴ്ഭാഗം: ചോദ്യം 65 ഉദാഹരണം' } },
    ],
  },
  {
    id: 9,
    chapterIndex: 3,
    section: { ar: 'المحور الثالث · الموقف', en: 'Chapter III · Reckoning', ml: 'അധ്യായം III · വിചാരണ' },
    title: { ar: 'حشر الأجساد: النشأة الأخرى والموقف', en: 'Resurrection of Bodies & al-Mawqif', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനവും മൗഖിഫും' },
    questionLabel: { ar: 'سؤال ٦٦', en: 'Question 66', ml: 'ചോദ്യം 66' },
    questions: [66],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 5,
    presenterNote: {
      ar: 'شريحة سينمائية واسعة الأفق تُبرز مراحل البعث الثلاث: الإنشاء الجديد المشاكل للأول، القيام من القبور، والاجتماع في الموقف.',
      en: 'Full-bleed dawn horizon slide pairing the 3-step progression (new creation, rising from graves, gathering at al-Mawqif) with the full text of Q66.',
      ml: 'വിശാലമായ പശ്ചാത്തലത്തിൽ പുനരുത്ഥാനത്തിന്റെ മൂന്ന് ഘട്ടങ്ങളും ചോദ്യം 66-ന്റെ പൂർണ്ണ രൂപവും.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان الرئيس', en: 'Main title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Float In', label: FX.float, target: { ar: 'سؤال ٦٦', en: 'Question 66', ml: 'ചോദ്യം 66' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'المسار الثلاثي للبعث والحشر', en: '3-step resurrection progression', ml: 'മൂന്ന് ഘട്ടങ്ങൾ' } },
      { step: 4, effect: 'Wipe', label: FX.wipe, target: { ar: 'نص جواب سؤال ٦٦ الكامل', en: 'Complete Q66 answer plaque', ml: 'പൂർണ്ണ മറുപടി' } },
    ],
  },
  {
    id: 10,
    chapterIndex: 3,
    section: { ar: 'المحور الثالث · الموقف', en: 'Chapter III · Reckoning', ml: 'അധ്യായം III · വിചാരണ' },
    title: { ar: 'الحساب وشهادة الجوارح وقيام الحجة', en: 'The Day of Reckoning & Proof Established', ml: 'വിചാരണയും അവയവങ്ങളുടെ സാക്ഷ്യവും' },
    questionLabel: { ar: 'سؤال ٦٧', en: 'Question 67', ml: 'ചോദ്യം 67' },
    questions: [67],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 6,
    presenterNote: {
      ar: 'لوحة مقسومة (٥/٧) تضع الآية الكريمة من سورة الزلزلة في عمود زمردي بارز، مقابل نص السؤال ٦٧ وأركان الحساب الثلاثة.',
      en: 'Asymmetric 5/7 split dedicating a vertical emerald monolith to the verse from Surah Az-Zalzalah beside Q67 verbatim and its three pillars of reckoning.',
      ml: 'സൂറതുസ്സൽസലയിലെ ആയത്ത് ഇടതു/വലതു സ്തംഭത്തിലും ചോദ്യം 67-ന്റെ പൂർണ്ണ രൂപം മറുവശത്തും അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Zoom', label: FX.zoom, target: { ar: 'لوحة الآية الكريمة (سورة الزلزلة)', en: 'Monumental Qur’anic verse panel', ml: 'ഖുർആൻ വചന പാനൽ' } },
      { step: 2, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان وسؤال ٦٧', en: 'Title & Q67 strip', ml: 'തലക്കെട്ടും ചോദ്യം 67-ഉം' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'نص جواب سؤال ٦٧', en: 'Full Q67 answer text', ml: 'പൂർണ്ണ മറുപടി' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'محطات الحساب الثلاث', en: 'Three accountability pillars', ml: 'മൂന്ന് പ്രധാന പോയിന്റുകൾ' } },
    ],
  },
  {
    id: 11,
    chapterIndex: 3,
    section: { ar: 'المحور الثالث · الموقف', en: 'Chapter III · Reckoning', ml: 'അധ്യായം III · വിചാരണ' },
    title: { ar: 'الميزان وإعطاء الكتب باليمين والشمال', en: 'The Scale & Records of Deeds', ml: 'തുലാസും (മീസാൻ) കർമ്മരേഖ നൽകലും' },
    questionLabel: { ar: 'سؤال ٦٨', en: 'Question 68', ml: 'ചോദ്യം 68' },
    questions: [68],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 7,
    presenterNote: {
      ar: 'عرض متوازن لحقيقة وزن الأعمال بعد الحساب وانقسام الناس إلى أصحاب اليمين الفائزين وأصحاب الشمال الخاسرين.',
      en: 'Balanced schematic showing the weighing of deeds diverging into the companions of the right hand and the left hand.',
      ml: 'കർമ്മങ്ങളുടെ തൂക്കവും വലതു-ഇടതു കയ്യിൽ രേഖ ലഭിക്കുന്ന രണ്ടു വിഭാഗങ്ങളുടെയും വ്യക്തമായ താരതമ്യം.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان وسؤال ٦٨', en: 'Title & Q68 strip', ml: 'തലക്കെട്ടും ചോദ്യം 68-ഉം' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'قاعدة وزن الأعمال', en: 'Core weighing statement', ml: 'തൂക്കത്തിന്റെ തത്വം' } },
      { step: 3, effect: 'Zoom', label: FX.zoom, target: { ar: 'رمز الميزان الهندسي', en: 'Geometric scale fulcrum', ml: 'തുലാസ് ചിഹ്നം' } },
      { step: 4, effect: 'Appear', label: FX.appear, target: { ar: 'مقارنة أصحاب اليمين والشمال', en: 'Right vs. left hand cards', ml: 'വലതും ഇടതും കാർഡുകൾ' } },
    ],
  },
  {
    id: 12,
    chapterIndex: 4,
    section: { ar: 'المحور الرابع · العبور', en: 'Chapter IV · Crossing', ml: 'അധ്യായം IV · പാലം' },
    title: { ar: 'الصراط وأحوال الناس في العبور عليه', en: 'The Bridge (aṣ-Ṣirāṭ) & Crossing States', ml: 'സ്വിറാത്വ് പാലവും കടന്നുപോകുന്ന അവസ്ഥകളും' },
    questionLabel: { ar: 'سؤال ٦٩', en: 'Question 69', ml: 'ചോദ്യം 69' },
    questions: [69],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 8,
    presenterNote: {
      ar: 'لوحة بانورامية تعرّف الصراط فوق ظهر جهنم، ثم ترتب أحوال الناس الأربعة في المرور عليه بمؤشرات بصرية متدرجة، وتُختم بتشبيه تسيير الطير في الهواء.',
      en: 'Panoramic header visual paired with a 4-column cadence spectrum displaying each crossing state from Q69, anchored by the closing bird maxim.',
      ml: 'സ്വിറാത്വിന്റെ നിർവചനവും കടന്നുപോകുന്ന നാല് വിഭാഗങ്ങളും ദൃശ്യ സൂചികകളോടെ അവതരിപ്പിക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان وسؤال ٦٩', en: 'Title & Q69 banner', ml: 'തലക്കെട്ടും ചോദ്യം 69-ഉം' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'البانوراما وتعريف الصراط', en: 'Panoramic image & definition', ml: 'ചിത്രവും നിർവചനവും' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'مقياس أحوال العبور الأربعة', en: '4 crossing cadence cards', ml: 'നാല് കടന്നുപോകൽ അവസ്ഥകൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'القول الختامي: من يسير الطير في الهواء', en: 'Closing reflective maxim', ml: 'സമാപന വാചകം' } },
    ],
  },
  {
    id: 13,
    chapterIndex: 4,
    section: { ar: 'المحور الرابع · العبور', en: 'Chapter IV · Crossing', ml: 'അധ്യായം IV · പാലം' },
    title: { ar: 'الشفاعة وأحكامها ونهر الكوثر', en: 'Intercession & The River al-Kawthar', ml: 'ശഫാഅത്തും കൗസർ നദിയും' },
    questionLabel: { ar: 'س ٧٠ – ٧٣', en: 'Q70–73', ml: 'ചോ 70–73' },
    questions: [70, 71, 72, 73],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 9,
    presenterNote: {
      ar: 'موجز تنفيذي متقن (٨/٤): يعرض الشفعاء الأربعة (س ٧٠)، والمشفوع فيهم (س ٧١)، وامتناع الشفاعة في الكفار مع الآيتين الكريمتين (س ٧٢)، وبجانبه ملف مستقل لنهر الكوثر وأوصافه (س ٧٣).',
      en: 'Structured 8/4 dossier pairing Q70–72 (intercessors, beneficiaries, and denial for disbelievers with both verses) beside the deep-emerald al-Kawthar feature card (Q73).',
      ml: 'ചോദ്യം 70–72 (ശഫാഅത്ത് നിയമങ്ങളും തെളിവുകളും) വലതു/ഇടതു ഭാഗത്തും കൗസർ നദിയുടെ പ്രത്യേക കാർഡ് (ചോ 73) അരികിലുമായി.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Slide title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Appear', label: FX.appear, target: { ar: 'الشفعاء والمشفوع فيهم (س ٧٠–٧١)', en: 'Intercessors & recipients (Q70–71)', ml: 'ശുപാർശക്കാരും ലഭിക്കുന്നവരും' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'لا شفاعة في الكفار + الآيتان (س ٧٢)', en: 'No intercession + verses (Q72)', ml: 'നിഷേധികൾക്കില്ല + ആയത്തുകൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'ملف نهر الكوثر (س ٧٣)', en: 'Al-Kawthar monograph (Q73)', ml: 'കൗസർ നദി കാർഡ് (ചോ 73)' } },
    ],
  },
  {
    id: 14,
    chapterIndex: 5,
    section: { ar: 'المحور الخامس · المآل', en: 'Chapter V · Destiny', ml: 'അധ്യായം V · പര്യവസാനം' },
    title: { ar: 'أحكام العباد الثلاثة بعد الحساب', en: 'The Three Final Judgments After Reckoning', ml: 'വിചാരണയ്ക്ക് ശേഷമുള്ള മൂന്ന് വിധികൾ' },
    questionLabel: { ar: 'س ٧٤ – ٧٦', en: 'Q74–76', ml: 'ചോ 74–76' },
    questions: [74, 75, 76],
    theme: 'ivory',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'مقارنة كاملة لأسئلة الأحكام ٧٤ و٧٥ و٧٦ مع إبراز المسار التفصيلي الدقيق لحكم المؤمن العاصي بين المغفرة الابتدائية أو الجزاء بقدر الذنب ثم الخلود في الجنة.',
      en: 'Complete overview of Questions 74, 75, and 76, featuring a structured two-path branch for the disobedient believer (Q76) leading to eternal Paradise.',
      ml: 'ചോദ്യം 74, 75, 76 എന്നിവയുടെ പൂർണ്ണ വിവരണവും പാപിയായ വിശ്വാസിയുടെ രണ്ട് സാധ്യതകളും വ്യക്തമാക്കുന്നു.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'العنوان', en: 'Heading', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'المؤمن الطائع (س ٧٤) والكافر أو المنافق (س ٧٥)', en: 'Q74 Obedient & Q75 Disbeliever', ml: 'ചോദ്യം 74 & 75' } },
      { step: 3, effect: 'Appear', label: FX.appear, target: { ar: 'مسارا المؤمن العاصي (س ٧٦)', en: 'Q76 Two-branch decision flow', ml: 'ചോദ്യം 76 രണ്ട് വഴികൾ' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'المآل الختامي للمؤمن العاصي', en: 'Ultimate Paradise outcome', ml: 'അന്തിമ സ്വർഗ്ഗ പ്രവേശനം' } },
    ],
  },
  {
    id: 15,
    chapterIndex: 5,
    section: { ar: 'المحور الخامس · المآل والخاتمة', en: 'Chapter V · Eternal Abodes & Closing', ml: 'അധ്യായം V · ഭവനങ്ങളും ഉപസംഹാരവും' },
    title: { ar: 'الجنة وجهنم والدرس المستفاد', en: 'Paradise, Hellfire & Key Lesson', ml: 'സ്വർഗ്ഗം, നരകം & പ്രധാന പാഠം' },
    questionLabel: { ar: 'س ٧٧ – ٧٨', en: 'Q77–78', ml: 'ചോ 77–78' },
    questions: [77, 78],
    theme: 'emerald',
    totalSteps: 4,
    linkedSlideId: 10,
    presenterNote: {
      ar: 'شريحة ختامية جامعة تقابل وصف الجنة (س ٧٧) بوصف جهنم الوقور (س ٧٨) فوق شريط الدرس المستفاد الختامي وإمكانية تحميل نسخة PowerPoint.',
      en: 'Capstone slide pairing the full definitions of Paradise (Q77) and Hellfire (Q78) above the closing key lesson drawn directly from Questions 60–78.',
      ml: 'സ്വർഗ്ഗത്തിന്റെയും (ചോ 77) നരകത്തിന്റെയും (ചോ 78) പൂർണ്ണ നിർവചനങ്ങളും സമാപന പാഠവും ചേർന്ന അവസാന സ്ലൈഡ്.',
    },
    animationPlan: [
      { step: 1, effect: 'Fade In', label: FX.fade, target: { ar: 'عنوان المآل الأخير', en: 'Capstone title', ml: 'തലക്കെട്ട്' } },
      { step: 2, effect: 'Wipe', label: FX.wipe, target: { ar: 'بطاقة الجنة — دار النعيم المقيم (س ٧٧)', en: 'Paradise diptych card (Q77)', ml: 'സ്വർഗ്ഗം കാർഡ് (ചോ 77)' } },
      { step: 3, effect: 'Wipe', label: FX.wipe, target: { ar: 'بطاقة جهنم — دار العذاب المقيم (س ٧٨)', en: 'Hellfire diptych card (Q78)', ml: 'നരകം കാർഡ് (ചോ 78)' } },
      { step: 4, effect: 'Zoom', label: FX.zoom, target: { ar: 'الدرس المستفاد وخاتمة العرض', en: 'Key lesson & closing CTA', ml: 'പ്രധാന പാഠവും സമാപനവും' } },
    ],
  },
];

export const QUESTIONS_INDEX: {
  q: number;
  proSlideId: number;
  syncloSlideId: number;
  fullSlideId: number;
  shortTitle: TriText;
}[] = [
  { q: 60, proSlideId: 3, syncloSlideId: 2, fullSlideId: 3, shortTitle: { ar: 'معنى اليوم الآخر والإيمان به', en: 'Meaning & Belief in the Last Day', ml: 'അന്ത്യദിനത്തിന്റെ അർത്ഥവും വിശ്വാസവും' } },
  { q: 61, proSlideId: 4, syncloSlideId: 2, fullSlideId: 4, shortTitle: { ar: 'مجمل الاعتقاد باليوم الآخر', en: 'Ordered Sequence of Beliefs', ml: 'വിശ്വാസങ്ങളുടെ ക്രമം' } },
  { q: 62, proSlideId: 5, syncloSlideId: 3, fullSlideId: 5, shortTitle: { ar: 'سؤال القبر ونعيمه أو عذابه', en: 'Questioning, Bliss & Punishment', ml: 'ഖബറിലെ ചോദ്യവും സുഖശിക്ഷകളും' } },
  { q: 63, proSlideId: 7, syncloSlideId: 3, fullSlideId: 7, shortTitle: { ar: 'شمول السؤال لكل ميت', en: 'Universality of Questioning', ml: 'എല്ലാവർക്കും ചോദ്യം ബാധകം' } },
  { q: 64, proSlideId: 8, syncloSlideId: 4, fullSlideId: 8, shortTitle: { ar: 'الحكمة من حجب الرؤية', en: 'Wisdom of Veiling the Grave', ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തി' } },
  { q: 65, proSlideId: 8, syncloSlideId: 4, fullSlideId: 9, shortTitle: { ar: 'مثال يقربها للذهن', en: 'Analogy of the Sleeper', ml: 'ഉറങ്ങുന്നവന്റെ ഉദാഹരണം' } },
  { q: 66, proSlideId: 9, syncloSlideId: 5, fullSlideId: 10, shortTitle: { ar: 'حشر الأجساد والموقف', en: 'Resurrection & al-Mawqif', ml: 'പുനരുത്ഥാനവും മൗഖിഫും' } },
  { q: 67, proSlideId: 10, syncloSlideId: 6, fullSlideId: 11, shortTitle: { ar: 'الحساب وشهادة الجوارح', en: 'Reckoning & Limbs Testifying', ml: 'വിചാരണയും അവയവ സാക്ഷ്യവും' } },
  { q: 68, proSlideId: 11, syncloSlideId: 7, fullSlideId: 12, shortTitle: { ar: 'الميزان وإعطاء الكتب', en: 'Scale & Records of Deeds', ml: 'തുലാസും കർമ്മരേഖയും' } },
  { q: 69, proSlideId: 12, syncloSlideId: 8, fullSlideId: 13, shortTitle: { ar: 'الصراط وأحوال العبور', en: 'The Bridge (aṣ-Ṣirāṭ)', ml: 'സ്വിറാത്വ് പാലം' } },
  { q: 70, proSlideId: 13, syncloSlideId: 9, fullSlideId: 14, shortTitle: { ar: 'الشفعاء يوم القيامة', en: 'Who Intercedes?', ml: 'ശുപാർശ ചെയ്യുന്നവർ' } },
  { q: 71, proSlideId: 13, syncloSlideId: 9, fullSlideId: 14, shortTitle: { ar: 'المشفوع فيهم', en: 'For Whom They Intercede', ml: 'ശുപാർശ ലഭിക്കുന്നവർ' } },
  { q: 72, proSlideId: 13, syncloSlideId: 9, fullSlideId: 15, shortTitle: { ar: 'الشفاعة في الكفار', en: 'No Intercession for Disbelievers', ml: 'സത്യനിഷേധികൾക്ക് ശുപാർശയില്ല' } },
  { q: 73, proSlideId: 13, syncloSlideId: 9, fullSlideId: 16, shortTitle: { ar: 'نهر الكوثر وأوصافه', en: 'The River al-Kawthar', ml: 'കൗസർ നദിയും ഗുണങ്ങളും' } },
  { q: 74, proSlideId: 14, syncloSlideId: 10, fullSlideId: 17, shortTitle: { ar: 'حكم المؤمن الطائع', en: 'Obedient Believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' } },
  { q: 75, proSlideId: 14, syncloSlideId: 10, fullSlideId: 17, shortTitle: { ar: 'حكم الكافر أو المنافق', en: 'Disbeliever or Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' } },
  { q: 76, proSlideId: 14, syncloSlideId: 10, fullSlideId: 18, shortTitle: { ar: 'حكم المؤمن العاصي', en: 'Disobedient Believer', ml: 'പാപിയായ വിശ്വാസി' } },
  { q: 77, proSlideId: 15, syncloSlideId: 10, fullSlideId: 19, shortTitle: { ar: 'تعريف الجنة', en: 'Paradise (al-Jannah)', ml: 'സ്വർഗ്ഗം' } },
  { q: 78, proSlideId: 15, syncloSlideId: 10, fullSlideId: 20, shortTitle: { ar: 'تعريف جهنم', en: 'Hellfire (Jahannam)', ml: 'നരകം' } },
];

export function getMetaListForModel(model: 'pro' | 'synclo' | 'full'): MultiSlideMeta[] {
  if (model === 'pro') return PRO_META;
  if (model === 'synclo') return SYNCLO_META;
  return FULL_META;
}

export function mapSlideBetweenModels(
  currentMeta: MultiSlideMeta,
  targetModel: 'pro' | 'synclo' | 'full'
): number {
  const targetList = getMetaListForModel(targetModel);
  if (currentMeta.id === 1) return 1;
  if (currentMeta.questions.length > 0) {
    const firstQ = currentMeta.questions[0];
    const match = QUESTIONS_INDEX.find((item) => item.q === firstQ);
    if (match) {
      return targetModel === 'pro'
        ? match.proSlideId
        : targetModel === 'synclo'
          ? match.syncloSlideId
          : match.fullSlideId;
    }
  }
  return Math.min(targetList.length, currentMeta.id === 2 ? 2 : targetList.length);
}
