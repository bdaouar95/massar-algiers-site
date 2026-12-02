/* Massar 2027 : page Études (Massar Study), direction « Nuit & Or ».
   Contenu repris de la page Études du 25-28/11/2026, SANS aucun frais d'agence (règle du 25/11).
   Les frais de scolarité des universités ne sont pas affichés : ils se confirment par écrit avec chaque université. */
(function () {
  document.documentElement.classList.add('js');

  var WA = '213660447167';   // WhatsApp principal du site (choix de Sedik, 29/11/2026)
  var WA2 = '213796686428';  // 2e WhatsApp du pôle études (remplace l'ancien numéro en 0559, décision de Sedik du 02/12/2026)

  var PHOTOS_PAYS = ['roumanie-umf-iasi', 'espagne-universite-alicante', 'italie-universite-padoue', 'tchequie-universite-charles', 'bulgarie-universite-sofia', 'hongrie-universite-debrecen', 'chine-universite-tsinghua'];
    // Vraies photos de nos étudiants (avec leur accord)
  var NOS_PHOTOS = [
    ['etudiants-1', 'Une promotion réunie pour l’Aïd, loin de la maison', 'دفعة من طلبتنا مجتمعة في العيد بعيداً عن الديار'],
    ['etudiants-2', 'Arrivée d’un groupe d’étudiants', 'وصول مجموعة من الطلبة'],
    ['etudiants-3', 'Accueillis dès l’aéroport', 'استقبالهم من المطار'],
    ['etudiants-4', 'Une nouvelle promotion arrive', 'وصول دفعة جديدة'],
    ['etudiants-5', 'Premier jour d’une nouvelle vie', 'اليوم الأول في حياة جديدة'],
    ['etudiants-6', 'Notre futur pilote', 'طيارنا المستقبلي']
  ];
  // Crédits obligatoires (Wikimedia Commons)
  var CREDITS = [
    ['UMF Iași', 'UMF Iasi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:UMF_Ia%C8%99i.jpg'],
    ['Université Charles, Prague', 'Slyronit', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Charles_University,_Prague.jpg'],
    ['Université d’Alicante', 'Luca83', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Campus_universit%C3%A0_di_Alicante.jpg'],
    ['Palazzo Bo, Université de Padoue', 'Didier Descouens', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palazzo_Bo_(Padua).jpg'],
    ['Université de Sofia', 'Deensel', 'domaine public', 'https://commons.wikimedia.org/wiki/File:Sofia_University_%22St._Kliment_Ohridski%22_(37849719131).jpg'],
    ['Université de Debrecen', 'Wikimedia Commons', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:University_of_Debrecen_-_Main_building.jpg'],
    ['Université Tsinghua, Pékin', 'Huangdan2060', 'CC0', 'https://commons.wikimedia.org/wiki/File:West_school_gate_of_Tsinghua_University,_2011042202.jpg']
  ];

  var C = {
    fr: {
      _title: 'Études à l’étranger | Massar Study (ex-Dartina Center)',
      navEtudes: 'Études', navTravail: 'Travail en Europe', navVoyages: 'Voyages', navOmra: 'Omra', navConsult: 'Consultation', devisFlot: 'Devis gratuit',
      langBtn: 'عربي', footTag: 'Agence de voyage agréée à Fouka, Tipaza.', footUniv: 'Nos univers', footFollow: 'Suivez-nous', rights: 'Tous droits réservés.', credits: 'Crédits photos',
      pill: 'Massar Study · ex-Dartina Center',
      h1a: 'Étudier en', h1b: 'en licence ou en master.', rot: ['Roumanie', 'Espagne', 'Italie', 'Tchéquie', 'Bulgarie', 'Hongrie', 'Chine'],
      sub: 'Toutes les spécialités, avec une année prépa de langue si besoin. On choisit avec toi le pays et l’université, et on t’accompagne jusqu’au dépôt du visa.',
      btn: 'Consultation gratuite', btnWa: 'WhatsApp',
      defile: ['Roumanie', 'Licence', 'Espagne', 'Master', 'Italie', 'Toutes les spécialités', 'Tchéquie', 'Année prépa', 'Bulgarie', 'Hongrie', 'Chine', 'Dossier de visa'],
      preuvePill: 'Nos étudiants', preuveLbl: 'étudiants accompagnés', preuveSous: 'sous notre ancien nom Dartina Center',
      galNote: 'Photos de nos étudiants à leur arrivée, à l’époque de Dartina Center.',
      engag: ['Des pays parmi les plus ouverts aux étudiants algériens', 'Universités publiques et accréditées', 'Contrat écrit avant tout paiement', 'Scolarité payée directement à l’université'],
      vidPill: 'Leur histoire', vidH1: 'Mama,', vidH2: 'j’y suis.',
      vidTxt: 'Le soir du bac, le dossier, l’admission, le départ, puis la première photo envoyée à sa mère. Une histoire imaginée à partir de ce que vivent nos familles, du premier doute jusqu’à l’arrivée.',
      vidLabel: 'Lancer le film « Mama, j’y suis »', sonOn: 'Activer le son', sonOff: 'Couper le son',
      paysPill: 'Nos destinations', paysH1: 'Sept pays,', paysH2: 'un seul accompagnement.',
      paysIntro: 'Licence et master, toutes les spécialités : le pays se choisit selon ton profil, ta langue et ton budget.',
      pays: [
        ['Europe de l’Est', 'Roumanie', 'Le consulat européen le plus ouvert aux étudiants algériens.', ['Cursus en roumain, en français ou en anglais', 'Année prépa de langue si besoin', 'Diplôme européen']],
        ['Europe du Sud', 'Espagne', 'Deux consulats en Algérie, et un membre de notre équipe vit en Espagne.', ['Consulats à Alger et à Oran', 'Année de langue espagnole si besoin', 'Diplôme européen']],
        ['Europe du Sud', 'Italie', 'Des universités publiques prestigieuses, avec des frais selon les revenus de la famille.', ['Inscription par la plateforme Universitaly', 'Nombreux cursus en anglais', 'Bourses nationales et régionales']],
        ['Europe centrale', 'Tchéquie', 'Les études en tchèque sont gratuites dans les universités publiques.', ['Année prépa de tchèque', 'Cursus en anglais aussi', 'Diplôme européen']],
        ['Europe de l’Est', 'Bulgarie', 'Des universités publiques reconnues, avec de nombreux cursus en anglais.', ['Cursus en anglais ou en bulgare', 'Année prépa disponible', 'Diplôme européen']],
        ['Europe centrale', 'Hongrie', 'Plus de 200 programmes en anglais dans des universités réputées.', ['Cursus en anglais', 'Bourse Stipendium Hungaricum pour les meilleurs dossiers', 'Diplôme européen']],
        ['Asie', 'Chine', 'Licence et master en anglais ou en chinois, dans de grandes universités.', ['Année prépa de chinois si besoin', 'Visa délivré sur lettre d’admission', 'Bourses de certaines universités']]
      ],
      paysCta: 'Je veux étudier ici', glisser: 'Fais glisser pour voir les 7 pays', msgPays: 'Bonjour Massar Study, je veux étudier en ',
      source: 'Les frais de scolarité dépendent de l’université et du programme. Ils sont confirmés par écrit avec chaque université avant toute inscription, et payés directement sur son compte.',
      offrePill: 'Notre accompagnement', offreH1: 'De A à Z,', offreH2: 'on s’occupe de tout.',
      packTag: 'Admission et visa', packNom: 'Pack Admission',
      packPts: ['Choix du pays, de l’université et du programme selon ton profil', 'Montage et dépôt du dossier d’admission', 'Suivi jusqu’à la lettre d’acceptation', 'Préparation du dossier de visa et accompagnement jusqu’au dépôt'],
      optTag: 'En option', optNom: 'Prise en charge totale à l’arrivée',
      optPts: ['Accueil à l’aéroport à ton arrivée', 'Carte SIM et premiers jours sur place', 'Aide à l’installation et aux démarches', 'Accompagnement pendant ton installation'],
      devis: 'Devis personnalisé après la consultation gratuite, détaillé et signé à l’agence avant tout paiement. Aucun paiement en ligne.',
      hors: 'Non compris :', horsList: ['frais de scolarité', 'frais du consulat', 'billet d’avion', 'loyer', 'assurance'],
      etapesPill: 'Méthode', etapesH1: 'Cinq étapes,', etapesH2: 'un seul conseiller.', etape: 'Étape',
      etapes: [['Consultation gratuite', 'Tu remplis le formulaire. Un conseiller te rappelle avec les pays et le budget qui te correspondent.'], ['Choix de l’université', 'On compare ensemble les options et on signe un contrat écrit.'], ['Admission', 'On monte et on dépose ton dossier, jusqu’à la lettre d’acceptation.'], ['Visa', 'Tu paies la scolarité à l’université, puis on prépare ton dossier de visa.'], ['Départ', 'On vérifie avec toi chaque document et on te prépare à ton arrivée.']],
      faqPill: 'Questions fréquentes', faqH1: 'Vos questions,', faqH2: 'nos réponses franches.',
      faq: [
        ['Pourquoi ces pays ?', 'Parce qu’ils font partie des pays européens les plus ouverts aux étudiants algériens. La Roumanie, par exemple, est l’un des consulats européens les plus ouverts aux étudiants algériens. Nous y travaillons avec des universités publiques, et nous montons chaque dossier avec soin pour mettre toutes les chances de ton côté.'],
        ['Combien coûte une année au total ?', 'Il faut additionner les frais de scolarité (payés à l’université), le logement, la vie sur place, l’assurance, le visa et le billet. On te donne une estimation complète et écrite pour le pays choisi, avec notre devis, après la consultation gratuite.'],
        ['Je ne parle pas la langue du pays, c’est possible ?', 'Oui. Beaucoup de programmes sont en anglais, certains en français. Sinon, l’année prépa permet d’apprendre la langue pendant un an avant la licence ou le master.'],
        ['Mon diplôme sera-t-il reconnu en Algérie ?', 'Nous ne proposons que des universités publiques ou accréditées. Avant ton inscription, nous vérifions avec toi la procédure d’équivalence auprès du ministère de l’Enseignement supérieur (MESRS), et du ministère de la Santé pour la médecine.'],
        ['Qui encaisse les frais de scolarité ?', 'L’université, directement, sur un compte à son nom. L’agence n’encaisse jamais tes frais de scolarité.'],
        ['Quand faut-il commencer ?', 'Le plus tôt possible. En Roumanie, les dossiers se déposent dès mars et certaines places sont limitées par pays. Pour une rentrée en septembre, il faut commencer en début d’année.']
      ],
      fPill: 'Consultation gratuite', fH1: 'Prêt à partir ?', fH2: 'Parlons de ton projet.',
      fTxt: 'Réponds à quelques questions. Le bouton ouvre WhatsApp avec ta demande déjà rédigée, et un conseiller te répond.',
      fNom: 'Nom complet', fTel: 'Ton numéro WhatsApp', fNiveau: 'Ton niveau', niveaux: ['Bac en cours', 'Bachelier', 'Licence', 'Master', 'Autre'],
      fMoy: 'Moyenne du bac', fFil: 'Filière souhaitée', filieres: ['Médecine, dentaire, pharmacie', 'Ingénierie', 'Informatique', 'Commerce, gestion', 'Autre', 'Je ne sais pas encore'],
      fPays: 'Pays souhaité', paysOpt: ['Roumanie', 'Espagne', 'Italie', 'Tchéquie', 'Bulgarie', 'Hongrie', 'Chine', 'Je ne sais pas encore'],
      fBudget: 'Budget par an (scolarité et vie)', budgets: ['Moins de 4 000 €', '4 000 à 7 000 €', '7 000 à 10 000 €', 'Plus de 10 000 €'],
      fLangue: 'Langue maîtrisée', langues: ['Français', 'Anglais', 'Français et anglais', 'Aucune des deux'],
      choisir: 'Choisir', fSend: 'Envoyer sur WhatsApp', fHint: 'Tes informations ne sont envoyées qu’à notre équipe, sur WhatsApp.', ouDirect: 'Ou écris-nous directement sur WhatsApp :',
      msgForm: 'Bonjour Massar Study, voici ma demande de consultation :', msgGen: 'Bonjour Massar Study, je souhaite des informations sur les études à l’étranger. (site)'
    },
    ar: {
      _title: 'الدراسة في الخارج | Massar Study (سابقاً Dartina Center)',
      navEtudes: 'الدراسة', navTravail: 'العمل في أوروبا', navVoyages: 'الأسفار', navOmra: 'العمرة', navConsult: 'الاستشارة', devisFlot: 'عرض سعر مجاني',
      langBtn: 'Français', footTag: 'وكالة أسفار معتمدة بفوكة، تيبازة.', footUniv: 'مجالاتنا', footFollow: 'تابعونا', rights: 'جميع الحقوق محفوظة.', credits: 'حقوق الصور',
      pill: 'Massar Study · سابقاً Dartina Center',
      h1a: 'ادرس في', h1b: 'ليسانس أو ماستر.', rot: ['رومانيا', 'إسبانيا', 'إيطاليا', 'التشيك', 'بلغاريا', 'المجر', 'الصين'],
      sub: 'كل التخصصات، مع سنة تحضيرية للغة عند الحاجة. نختار معك البلد والجامعة ونرافقك حتى إيداع ملف التأشيرة.',
      btn: 'استشارة مجانية', btnWa: 'واتساب',
      defile: ['رومانيا', 'ليسانس', 'إسبانيا', 'ماستر', 'إيطاليا', 'كل التخصصات', 'التشيك', 'سنة تحضيرية', 'بلغاريا', 'المجر', 'الصين', 'ملف التأشيرة'],
      preuvePill: 'طلبتنا', preuveLbl: 'طالب رافقناهم', preuveSous: 'تحت اسمنا السابق Dartina Center',
      galNote: 'صور طلبتنا عند وصولهم، في فترة Dartina Center.',
      engag: ['دول من الأكثر انفتاحاً على الطلبة الجزائريين', 'جامعات حكومية ومعتمدة', 'عقد مكتوب قبل أي دفع', 'رسوم الدراسة تُدفع مباشرة للجامعة'],
      vidPill: 'قصتهم', vidH1: 'ماما،', vidH2: 'راني وصلت.',
      vidTxt: 'ليلة الباك، الملف، القبول، السفر، وأول صورة يبعثها لأمه. قصة مستوحاة مما تعيشه عائلاتنا، من أول شك حتى الوصول.',
      vidLabel: 'تشغيل فيلم « ماما، راني وصلت »', sonOn: 'تشغيل الصوت', sonOff: 'إيقاف الصوت',
      paysPill: 'وجهاتنا', paysH1: 'سبع دول،', paysH2: 'ومرافقة واحدة.',
      paysIntro: 'ليسانس وماستر، كل التخصصات: يُختار البلد حسب ملفك ولغتك وميزانيتك.',
      pays: [
        ['أوروبا الشرقية', 'رومانيا', 'القنصلية الأوروبية الأكثر انفتاحاً على الطلبة الجزائريين.', ['الدراسة بالرومانية أو الفرنسية أو الإنجليزية', 'سنة تحضيرية للغة عند الحاجة', 'شهادة أوروبية']],
        ['جنوب أوروبا', 'إسبانيا', 'قنصليتان في الجزائر، وأحد أعضاء فريقنا يقيم في إسبانيا.', ['قنصليتان في الجزائر العاصمة ووهران', 'سنة لتعلم الإسبانية عند الحاجة', 'شهادة أوروبية']],
        ['جنوب أوروبا', 'إيطاليا', 'جامعات حكومية عريقة، برسوم حسب دخل العائلة.', ['التسجيل عبر منصة Universitaly', 'برامج كثيرة بالإنجليزية', 'منح وطنية وجهوية']],
        ['أوروبا الوسطى', 'التشيك', 'الدراسة بالتشيكية مجانية في الجامعات الحكومية.', ['سنة تحضيرية للتشيكية', 'برامج بالإنجليزية أيضاً', 'شهادة أوروبية']],
        ['أوروبا الشرقية', 'بلغاريا', 'جامعات حكومية معترف بها، مع برامج كثيرة بالإنجليزية.', ['الدراسة بالإنجليزية أو بالبلغارية', 'سنة تحضيرية متوفرة', 'شهادة أوروبية']],
        ['أوروبا الوسطى', 'المجر', 'أكثر من 200 برنامج بالإنجليزية في جامعات مرموقة.', ['الدراسة بالإنجليزية', 'منحة Stipendium Hungaricum لأفضل الملفات', 'شهادة أوروبية']],
        ['آسيا', 'الصين', 'ليسانس وماستر بالإنجليزية أو بالصينية، في جامعات كبرى.', ['سنة تحضيرية للصينية عند الحاجة', 'تأشيرة تُمنح برسالة القبول', 'منح من بعض الجامعات']]
      ],
      paysCta: 'أريد الدراسة هنا', glisser: 'اسحب لرؤية الدول السبع', msgPays: 'السلام عليكم Massar Study، أريد الدراسة في ',
      source: 'رسوم الدراسة تختلف حسب الجامعة والبرنامج. نؤكدها كتابياً مع كل جامعة قبل التسجيل، وتُدفع مباشرة في حسابها.',
      offrePill: 'مرافقتنا', offreH1: 'من الألف إلى الياء،', offreH2: 'نتكفل بكل شيء.',
      packTag: 'القبول والتأشيرة', packNom: 'باقة القبول',
      packPts: ['اختيار البلد والجامعة والتخصص حسب ملفك', 'تحضير وإيداع ملف القبول', 'المتابعة حتى رسالة القبول', 'تحضير ملف التأشيرة والمرافقة حتى الإيداع'],
      optTag: 'اختياري', optNom: 'التكفل الكامل عند الوصول',
      optPts: ['الاستقبال في المطار عند وصولك', 'شريحة الهاتف والأيام الأولى', 'المساعدة في الاستقرار والإجراءات', 'مرافقة أثناء استقرارك'],
      devis: 'عرض سعر خاص بك بعد الاستشارة المجانية، مفصّل وموقّع في الوكالة قبل أي دفع. لا دفع عبر الإنترنت.',
      hors: 'غير مشمول:', horsList: ['رسوم الدراسة', 'رسوم القنصلية', 'تذكرة الطيران', 'الإيجار', 'التأمين'],
      etapesPill: 'طريقتنا', etapesH1: 'خمس مراحل،', etapesH2: 'ومستشار واحد.', etape: 'المرحلة',
      etapes: [['استشارة مجانية', 'تملأ الاستمارة ويتصل بك مستشار بالدول والميزانية المناسبة لك.'], ['اختيار الجامعة', 'نقارن الخيارات معاً ونوقّع عقداً مكتوباً.'], ['القبول', 'نحضّر ملفك ونودعه حتى رسالة القبول.'], ['التأشيرة', 'تدفع رسوم الدراسة للجامعة، ثم نحضّر ملف التأشيرة.'], ['السفر', 'نراجع معك كل وثيقة ونحضّرك لوصولك.']],
      faqPill: 'أسئلة شائعة', faqH1: 'أسئلتكم،', faqH2: 'وأجوبتنا الصريحة.',
      faq: [
        ['لماذا هذه الدول؟', 'لأنها من الدول الأوروبية الأكثر انفتاحاً على الطلبة الجزائريين. رومانيا مثلاً من أكثر القنصليات الأوروبية انفتاحاً على الطلبة الجزائريين. نعمل فيها مع جامعات حكومية، ونحضّر كل ملف بعناية لنضع كل الحظوظ في صالحك.'],
        ['كم تكلف سنة كاملة؟', 'يجب جمع رسوم الدراسة (تُدفع للجامعة) والسكن والمعيشة والتأمين والتأشيرة والتذكرة. نعطيك تقديراً كاملاً ومكتوباً للبلد المختار، مع عرض سعرنا، بعد الاستشارة المجانية.'],
        ['لا أتكلم لغة البلد، هل هذا ممكن؟', 'نعم. برامج كثيرة بالإنجليزية وبعضها بالفرنسية. وإلا فالسنة التحضيرية تسمح بتعلم اللغة لمدة سنة قبل الليسانس أو الماستر.'],
        ['هل ستُعادل شهادتي في الجزائر؟', 'نقترح فقط جامعات حكومية أو معتمدة. قبل تسجيلك نتحقق معك من إجراءات المعادلة لدى وزارة التعليم العالي، ولدى وزارة الصحة بالنسبة للطب.'],
        ['من يستلم رسوم الدراسة؟', 'الجامعة مباشرة، في حساب باسمها. الوكالة لا تستلم أبداً رسوم دراستك.'],
        ['متى يجب أن أبدأ؟', 'في أقرب وقت. في رومانيا تُودع الملفات ابتداءً من مارس وبعض الأماكن محدودة لكل بلد. للدخول في سبتمبر يجب البدء في بداية السنة.']
      ],
      fPill: 'استشارة مجانية', fH1: 'مستعد للسفر؟', fH2: 'لنتحدث عن مشروعك.',
      fTxt: 'أجب عن بعض الأسئلة. يفتح الزر واتساب مع طلبك جاهزاً، ويرد عليك مستشار.',
      fNom: 'الاسم الكامل', fTel: 'رقم واتساب', fNiveau: 'مستواك', niveaux: ['أدرس للباكالوريا', 'حاصل على الباكالوريا', 'ليسانس', 'ماستر', 'آخر'],
      fMoy: 'معدل الباكالوريا', fFil: 'التخصص المطلوب', filieres: ['الطب، طب الأسنان، الصيدلة', 'الهندسة', 'الإعلام الآلي', 'التجارة والتسيير', 'آخر', 'لم أقرر بعد'],
      fPays: 'البلد المطلوب', paysOpt: ['رومانيا', 'إسبانيا', 'إيطاليا', 'التشيك', 'بلغاريا', 'المجر', 'الصين', 'لم أقرر بعد'],
      fBudget: 'الميزانية السنوية (الدراسة والمعيشة)', budgets: ['أقل من 4000 يورو', '4000 إلى 7000 يورو', '7000 إلى 10000 يورو', 'أكثر من 10000 يورو'],
      fLangue: 'اللغة التي تتقنها', langues: ['الفرنسية', 'الإنجليزية', 'الفرنسية والإنجليزية', 'لا هذه ولا تلك'],
      choisir: 'اختر', fSend: 'أرسل عبر واتساب', fHint: 'معلوماتك تُرسل فقط لفريقنا عبر واتساب.', ouDirect: 'أو راسلنا مباشرة عبر واتساب:',
      msgForm: 'السلام عليكم Massar Study، هذا طلب الاستشارة:', msgGen: 'السلام عليكم Massar Study، أرغب في معلومات حول الدراسة في الخارج. (الموقع)'
    }
  };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wa(m, n) { return 'https://wa.me/' + (n || WA) + '?text=' + encodeURIComponent(m); }
  function map(l, f) { return l.map(f).join(''); }
  function svg(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function titre(pill, a, b) { return '<p class="surtitre">' + esc(pill) + '</p><h2>' + esc(a) + ' <em>' + esc(b) + '</em></h2>'; }
  function puces(l) { return '<ul class="puces">' + map(l, function (p) { return '<li>' + svg('ico-check') + '<span>' + esc(p) + '</span></li>'; }) + '</ul>'; }
  function select(id, label, opts, t) {
    return '<label class="champ"><span>' + esc(label) + '</span><select id="' + id + '" required><option value="">' + esc(t.choisir) + '</option>' +
      map(opts, function (o) { return '<option>' + esc(o) + '</option>'; }) + '</select></label>';
  }
  function carteUni(p, photo, t, planB) {
    return '<article class="carte-pays revele' + (planB ? ' plan-b' : '') + '">' +
      '<div class="carte-photo"><img src="assets/etudes/' + photo + '.webp" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="carte-corps"><small>' + esc(p[0]) + '</small><h3>' + esc(p[1]) + '</h3><p>' + esc(p[2]) + '</p>' + puces(p[3]) +
      '<a class="lien-or" target="_blank" rel="noopener" href="' + wa(t.msgPays + p[1] + '. (site)') + '">' + esc(t.paysCta) + svg('ico-fleche') + '</a></div></article>';
  }

  var mobile = window.matchMedia('(max-width: 700px)').matches;
  var economie = (navigator.connection && navigator.connection.saveData) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroVid = 'assets/video/hero-site-' + (mobile ? 'mobile' : 'ordi');

  function rendre(lang) {
    var t = C[lang];
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t._title;
    document.querySelectorAll('[data-t]').forEach(function (el) { var v = t[el.getAttribute('data-t')]; if (v !== undefined) el.textContent = v; });
    document.getElementById('btnLangue').textContent = t.langBtn;
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(t.msgGen); a.target = '_blank'; a.rel = 'noopener'; });

    var defile = map(t.defile.concat(t.defile), function (d) { return '<span>' + esc(d) + '</span><i aria-hidden="true">✦</i>'; });

    document.getElementById('page').innerHTML =
      // Haut de page
      '<section class="hero hero-univers">' +
        '<div class="hero-media" aria-hidden="true">' +
          (economie ? '<img class="hero-video" src="' + heroVid + '.jpg" alt="">'
                    : '<video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="' + heroVid + '.jpg"><source src="' + heroVid + '.mp4" type="video/mp4"></video>') +
        '</div>' +
        '<div class="hero-txt">' +
          '<p class="pilule"><span class="point"></span><span>' + esc(t.pill) + '</span></p>' +
          '<h1>' + esc(t.h1a) + ' <span class="nw"><em class="rot" id="rot">' + esc(t.rot[0]) + '</em>' + (lang === 'ar' ? '' : ',') + '</span><br>' + esc(t.h1b) + '</h1>' +
          '<p class="hero-sous">' + esc(t.sub) + '</p>' +
          '<div class="hero-btns"><a class="btn btn-or" href="#consultation"><span>' + esc(t.btn) + '</span>' + svg('ico-fleche') + '</a>' +
          '<a class="btn btn-wa-contour" target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span>' + esc(t.btnWa) + '</span></a></div>' +
        '</div>' +
      '</section>' +
      '<div class="defile" aria-hidden="true"><div class="defile-piste">' + defile + '</div></div>' +

      // Pays
      '<section class="bloc" id="pays">' + titre(t.paysPill, t.paysH1, t.paysH2) + '<p class="intro">' + esc(t.paysIntro) + '</p>' +
        '<div class="grille-pays">' + map(t.pays, function (p, i) { return carteUni(p, PHOTOS_PAYS[i], t, false); }) + '</div>' +
        '<p class="glisser">' + svg('ico-fleche') + '<span>' + esc(t.glisser) + '</span></p>' +
        '<p class="note-source">' + esc(t.source) + '</p>' +
      '</section>' +

      // Preuve : +5 000 et vraies photos
      '<section class="bloc"><div class="carte-confiance revele">' +
        '<p class="surtitre centre">' + esc(t.preuvePill) + '</p>' +
        '<p class="gros-chiffre" dir="ltr">+5 000</p><p class="gros-label">' + esc(t.preuveLbl) + '</p><p class="gros-sous">' + esc(t.preuveSous) + '</p>' +
        '<div class="bande-photos">' + map(NOS_PHOTOS, function (p) {
          var leg = lang === 'ar' ? p[2] : p[1];
          return '<figure><img src="assets/img/' + p[0] + '.webp" alt="' + esc(leg) + '" loading="lazy"><figcaption>' + esc(leg) + '</figcaption></figure>';
        }) + '</div>' +
        '<p class="legende">' + esc(t.galNote) + '</p>' +
        '<ul class="engagements quatre">' + map(t.engag, function (e) { return '<li><span class="ico-or">' + svg('ico-check') + '</span><div><b>' + esc(e) + '</b></div></li>'; }) + '</ul>' +
      '</div></section>' +

      // Film
      '<section class="bloc film">' +
        '<div class="film-txt revele">' + titre(t.vidPill, t.vidH1, t.vidH2) + '<p class="intro">' + esc(t.vidTxt) + '</p></div>' +
        '<div class="film-cadre revele">' +
          '<video id="film" muted loop playsinline preload="metadata" poster="assets/video/film-mama-jy-suis.jpg"><source src="assets/video/film-mama-jy-suis.mp4" type="video/mp4"></video>' +
          '<button class="film-son" id="filmSon" type="button">' + svg('ico-muet') + '<span>' + esc(t.sonOn) + '</span></button>' +
        '</div>' +
      '</section>' +


      // Étapes
      '<section class="bloc">' + titre(t.etapesPill, t.etapesH1, t.etapesH2) +
        '<ol class="frise cinq">' + map(t.etapes, function (e, i) {
          return '<li class="revele"><span class="num">' + (i + 1) + '</span><small>' + esc(t.etape) + ' 0' + (i + 1) + '</small><b>' + esc(e[0]) + '</b><p>' + esc(e[1]) + '</p></li>';
        }) + '</ol>' +
      '</section>' +

      // FAQ
      '<section class="bloc" id="faq">' + titre(t.faqPill, t.faqH1, t.faqH2) +
        '<div class="faq">' + map(t.faq, function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }) + '</div>' +
      '</section>' +

      // Consultation
      '<section class="bloc" id="consultation"><div class="carte-form revele">' +
        '<div class="form-intro">' + titre(t.fPill, t.fH1, t.fH2) + '<p class="intro">' + esc(t.fTxt) + '</p></div>' +
        '<form id="form" class="form" novalidate>' +
          '<label class="champ"><span>' + esc(t.fNom) + '</span><input id="fNom" autocomplete="name" required></label>' +
          '<label class="champ"><span>' + esc(t.fTel) + '</span><input id="fTel" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required></label>' +
          select('fNiveau', t.fNiveau, t.niveaux, t) +
          '<label class="champ"><span>' + esc(t.fMoy) + '</span><input id="fMoy" inputmode="decimal" dir="ltr" placeholder="12,5"></label>' +
          select('fFil', t.fFil, t.filieres, t) + select('fPays', t.fPays, t.paysOpt, t) +
          select('fBudget', t.fBudget, t.budgets, t) + select('fLangue', t.fLangue, t.langues, t) +
          '<button class="btn btn-wa" type="submit">' + svg('ico-wa') + '<span>' + esc(t.fSend) + '</span></button>' +
          '<p class="form-hint">' + esc(t.fHint) + '</p>' +
          '<div class="deux-wa"><p>' + esc(t.ouDirect) + '</p>' +
            '<a target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span dir="ltr">0660 44 71 67</span></a>' +
            '<a target="_blank" rel="noopener" href="' + wa(t.msgGen, WA2) + '">' + svg('ico-wa') + '<span dir="ltr">0796 68 64 28</span></a>' +
          '</div>' +
        '</form>' +
      '</div></section>';

    branche(t);
  }

  var rotTimer;
  function branche(t) {
    // Pays qui défile dans le titre
    clearInterval(rotTimer);
    var rot = document.getElementById('rot'), i = 0;
    if (!economie) rotTimer = setInterval(function () {
      rot.classList.add('sort');
      setTimeout(function () { i = (i + 1) % t.rot.length; rot.textContent = t.rot[i]; rot.classList.remove('sort'); }, 350);
    }, 2600);

    // Film : démarre tout seul quand il est visible (muet : les navigateurs bloquent le son automatique), son au bouton
    var film = document.getElementById('film'), son = document.getElementById('filmSon');
    function majSon() {
      son.querySelector('use').setAttribute('href', film.muted ? '#ico-muet' : '#ico-son');
      son.querySelector('span').textContent = film.muted ? t.sonOn : t.sonOff;
    }
    son.addEventListener('click', function () { film.muted = !film.muted; if (film.paused) film.play(); majSon(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { var p = film.play(); if (p && p.catch) p.catch(function () {}); } else film.pause(); });
      }, { threshold: 0.35 }).observe(film);
    } else { film.autoplay = true; }

    // Formulaire → WhatsApp
    document.getElementById('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = this, manque = null;
      ['fNom', 'fTel', 'fNiveau'].forEach(function (id) { var el = document.getElementById(id); el.classList.toggle('erreur', !el.value.trim()); if (!el.value.trim() && !manque) manque = el; });
      if (manque) { manque.focus(); return; }
      var v = function (id) { return document.getElementById(id).value.trim() || '-'; };
      var lignes = [t.msgForm, t.fNom + ' : ' + v('fNom'), t.fTel + ' : ' + v('fTel'), t.fNiveau + ' : ' + v('fNiveau'), t.fMoy + ' : ' + v('fMoy'),
        t.fFil + ' : ' + v('fFil'), t.fPays + ' : ' + v('fPays'), t.fBudget + ' : ' + v('fBudget'), t.fLangue + ' : ' + v('fLangue'), '(site)'];
      window.open(wa(lignes.join('\n')), '_blank', 'noopener');
      f.reset();
    });

    // Apparition douce
    var elems = document.querySelectorAll('.revele');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      elems.forEach(function (el) { io.observe(el); });
    } else elems.forEach(function (el) { el.classList.add('vu'); });
  }

  // Crédits
  document.getElementById('listeCredits').innerHTML = map(CREDITS, function (c) {
    return '<li>' + esc(c[0]) + ' : ' + esc(c[1]) + ', <a href="' + esc(c[3]) + '" target="_blank" rel="noopener">' + esc(c[2]) + '</a></li>';
  });

  function lire() { try { return localStorage.getItem('massar-langue'); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem('massar-langue', v); } catch (e) {} }
  var langue = lire() || (/^ar/i.test(navigator.language || '') ? 'ar' : 'fr');
  rendre(langue);
  document.getElementById('btnLangue').addEventListener('click', function () {
    langue = langue === 'ar' ? 'fr' : 'ar'; ecrire(langue); rendre(langue);
  });

  var an = document.getElementById('annee'); if (an) an.textContent = new Date().getFullYear();
  var entete = document.getElementById('entete');
  var devisF = document.querySelector('.devis-flottant');
  function auDefilement() {
    var y = window.scrollY, vis = y > window.innerHeight * 0.7;
    entete.classList.toggle('colle', y > 30);
    var f = document.getElementById('consultation'), r = f ? f.getBoundingClientRect() : null;
    devisF.classList.toggle('visible', vis && !(r && r.top < window.innerHeight && r.bottom > 0));
  }
  window.addEventListener('scroll', auDefilement, { passive: true }); auDefilement();
  // Vidéo de fond bloquée (iPhone en mode économie d'énergie, navigateur de WhatsApp) : on la relance au premier geste
  (function () {
    function tenter() {
      document.querySelectorAll('video.hero-video').forEach(function (v) {
        if (v.paused && v.querySelector('source')) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      });
    }
    tenter();
    ['touchstart', 'scroll', 'click'].forEach(function (ev) { window.addEventListener(ev, tenter, { passive: true, once: true }); });
  })();
})();
