/* Massar 2027 : page Travail en Europe, direction « Nuit & Or ».
   Cadre du 26/11/2026 (5 règles) : on vend des SERVICES (dossier, traductions, rendez-vous, visa, billet, accueil),
   jamais « un contrat de travail » ; le recrutement est payé par le partenaire européen ; contrat écrit avec chaque client ;
   uniquement des agences européennes agréées ; jamais « emploi garanti ». Aucun frais affiché.
   Pays : choix de Sedik du 02/12/2026 (Roumanie, Italie, Pologne, Bulgarie, Croatie, Allemagne pour les qualifiés). */
(function () {
  document.documentElement.classList.add('js');

  var WA = '213660447167';   // numéro principal du site

  var C = {
    fr: {
      _title: 'Travail en Europe | Massar, agence agréée à Alger-Centre et Fouka',
      navEtudes: 'Études', navTravail: 'Travail en Europe', navVoyages: 'Voyages', navOmra: 'Omra', navConsult: 'Mon profil',
      langBtn: 'عربي', footTag: 'Agence de voyage agréée. Bureaux à Alger-Centre et à Fouka (Tipaza).', footUniv: 'Nos univers', footFollow: 'Suivez-nous', rights: 'Tous droits réservés.',
      devisFlot: 'Profil gratuit',
      pill: 'Travail en Europe · voie officielle',
      h1a: 'Travailler en Europe,', h1b: 'par la voie officielle.',
      sub: 'Permis de travail, dossier, traductions, rendez-vous et préparation au visa : on vous accompagne avec des agences de recrutement agréées en Europe.',
      btn: 'Envoyer mon profil', btnWa: 'WhatsApp',
      defile: ['Roumanie', 'Italie', 'Pologne', 'Bulgarie', 'Croatie', 'Allemagne', 'Permis de travail', 'Visa de travail', 'Agences agréées'],
      paysPill: 'Destinations', paysH1: 'Des pays', paysH2: 'qui recrutent.',
      paysIntro: 'Les besoins changent selon les employeurs et les saisons. On vous oriente vers le pays qui correspond à votre profil.',
      pays: [
        ['Roumanie', 'Un des pays qui recrutent le plus de travailleurs hors Union européenne, avec un quota fixé chaque année.'],
        ['Italie', 'L’Algérie fait partie des pays concernés par le programme italien d’entrée des travailleurs étrangers.'],
        ['Pologne', 'Une forte demande dans l’industrie, la logistique et le bâtiment.'],
        ['Bulgarie', 'Des besoins dans le bâtiment, l’hôtellerie et l’industrie.'],
        ['Croatie', 'Des besoins dans le tourisme, le bâtiment et les services.'],
        ['Allemagne', 'Pour les profils qualifiés : diplôme ou métier reconnu, et niveau d’allemand demandé.']
      ],
      profPill: 'Profils', profH1: 'Avec ou sans diplôme,', profH2: 'chaque profil compte.',
      profils: [
        ['ico-casque', 'Sans qualification', 'Bâtiment, agriculture, logistique, hôtellerie, usines : des postes ouverts selon les besoins des employeurs.'],
        ['ico-outil', 'Métiers techniques', 'Soudeurs, électriciens, plombiers, mécaniciens, chauffeurs : votre expérience fait la différence.'],
        ['ico-diplome', 'Profils qualifiés', 'Ingénieurs, informaticiens, métiers de la santé : un parcours dédié, avec reconnaissance du diplôme.']
      ],
      servPill: 'Nos services', servH1: 'On s’occupe', servH2: 'de tout le dossier.',
      serv: [
        ['ico-profil', 'Étude de votre profil', 'Métier, expérience, langues : on vous dit quel pays et quelle démarche vous correspondent.'],
        ['ico-devis', 'Dossier et traductions', 'CV au format européen, traductions officielles et documents demandés par le pays.'],
        ['ico-agenda', 'Rendez-vous et visa', 'Prise de rendez-vous et préparation complète du dossier de visa de travail.'],
        ['ico-avion', 'Billet et accueil', 'Billet d’avion réservé par l’agence et accueil à l’arrivée.']
      ],
      engPill: 'Nos engagements', engH1: 'Un départ sérieux,', engH2: 'en toute transparence.',
      eng: [
        ['ico-agree', 'Agences agréées uniquement', 'Nous travaillons seulement avec des agences de recrutement européennes dont nous vérifions la licence.'],
        ['ico-contrat', 'Contrat écrit avant tout paiement', 'Signé à Alger-Centre ou à Fouka, il détaille chaque service.'],
        ['ico-loi', 'Procédure officielle', 'Permis de travail délivré par le pays d’accueil, puis visa de travail à l’ambassade.'],
        ['ico-conseiller', 'Un conseiller dédié', 'Le même interlocuteur, de l’étude du profil jusqu’au départ.']
      ],
      etPill: 'Méthode', etH1: 'Quatre étapes,', etH2: 'jusqu’au départ.', etape: 'Étape',
      etapes: [
        ['Profil gratuit', 'Vous nous envoyez votre profil : on étudie votre métier, votre expérience et vos langues.'],
        ['Proposition', 'On vous oriente vers un pays et une démarche adaptés, selon les besoins de nos partenaires agréés.'],
        ['Contrat à l’agence', 'Contrat écrit signé à Alger-Centre ou à Fouka avant tout paiement.'],
        ['Dossier, visa et départ', 'Dossier, traductions, rendez-vous, visa, billet : on avance avec vous jusqu’à l’arrivée.']
      ],
      faqPill: 'Questions fréquentes', faqH1: 'Vos questions,', faqH2: 'nos réponses.',
      faq: [
        ['Faut-il parler la langue du pays ?', 'Pas toujours. Pour beaucoup de postes, des bases suffisent au départ. Pour l’Allemagne et les profils qualifiés, un niveau de langue est demandé.'],
        ['Combien de temps faut-il ?', 'Il faut compter plusieurs mois : le permis de travail est délivré par le pays d’accueil, puis le visa par l’ambassade. On vous donne un calendrier par écrit.'],
        ['Est-ce une démarche légale ?', 'Oui. Nous passons uniquement par la voie officielle : permis de travail du pays d’accueil, puis visa de travail.'],
        ['Où se trouve l’agence ?', 'Nous avons deux bureaux : 8 place Emir Abdelkader, à Alger-Centre, et Cité Ali Ammari, à Fouka (Tipaza). Venez nous rencontrer avant de signer quoi que ce soit.']
      ],
      fPill: 'Profil gratuit', fH1: 'Votre projet en Europe', fH2: 'commence ici.',
      fTxt: 'Remplissez ces quelques lignes. Le bouton ouvre WhatsApp avec votre profil déjà rédigé, et un conseiller vous répond.',
      fNom: 'Nom complet', fTel: 'Votre numéro WhatsApp',
      fAge: 'Âge', ages: ['18 à 25 ans', '26 à 35 ans', '36 à 45 ans', 'Plus de 45 ans'],
      fMetier: 'Métier ou domaine', metiers: ['Bâtiment', 'Agriculture', 'Logistique / chauffeur', 'Hôtellerie / restauration', 'Industrie / usine', 'Soudure / électricité / plomberie', 'Mécanique', 'Santé', 'Informatique / ingénierie', 'Autre'],
      fExp: 'Expérience', exps: ['Aucune', 'Moins de 2 ans', '2 à 5 ans', 'Plus de 5 ans'],
      fLangue: 'Langues', langues: ['Arabe seulement', 'Français', 'Anglais', 'Français et anglais', 'Allemand'],
      fPays: 'Pays souhaité', paysOpt: ['Roumanie', 'Italie', 'Pologne', 'Bulgarie', 'Croatie', 'Allemagne', 'Je ne sais pas'],
      choisir: 'Choisir', fSend: 'Envoyer sur WhatsApp', fHint: 'Vos informations ne sont envoyées qu’à notre équipe, sur WhatsApp.',
      ouDirect: 'Ou écrivez-nous directement :',
      msgForm: 'Bonjour Massar, voici mon profil pour travailler en Europe :', msgGen: 'Bonjour Massar, je souhaite des informations pour travailler en Europe. (site)'
    },
    ar: {
      _title: 'العمل في أوروبا | Massar، وكالة معتمدة بالجزائر الوسطى وفوكة',
      navEtudes: 'الدراسة', navTravail: 'العمل في أوروبا', navVoyages: 'الأسفار', navOmra: 'العمرة', navConsult: 'ملفي',
      langBtn: 'Français', footTag: 'وكالة أسفار معتمدة. مكتبانا في الجزائر الوسطى وفوكة (تيبازة).', footUniv: 'مجالاتنا', footFollow: 'تابعونا', rights: 'جميع الحقوق محفوظة.',
      devisFlot: 'دراسة ملف مجانية',
      pill: 'العمل في أوروبا · بالطريق الرسمي',
      h1a: 'العمل في أوروبا،', h1b: 'بالطريق الرسمي.',
      sub: 'رخصة العمل، الملف، الترجمات، المواعيد وتحضير التأشيرة: نرافقكم مع وكالات توظيف معتمدة في أوروبا.',
      btn: 'أرسل ملفي', btnWa: 'واتساب',
      defile: ['رومانيا', 'إيطاليا', 'بولندا', 'بلغاريا', 'كرواتيا', 'ألمانيا', 'رخصة العمل', 'تأشيرة العمل', 'وكالات معتمدة'],
      paysPill: 'الوجهات', paysH1: 'دول', paysH2: 'تبحث عن عمال.',
      paysIntro: 'تتغير الاحتياجات حسب أصحاب العمل والمواسم. نوجهكم إلى البلد الذي يناسب ملفكم.',
      pays: [
        ['رومانيا', 'من أكثر الدول توظيفاً للعمال من خارج الاتحاد الأوروبي، بحصة تُحدَّد كل سنة.'],
        ['إيطاليا', 'الجزائر من الدول المعنية ببرنامج إيطاليا لاستقبال العمال الأجانب.'],
        ['بولندا', 'طلب كبير في الصناعة والنقل والتخزين والبناء.'],
        ['بلغاريا', 'احتياجات في البناء والفندقة والصناعة.'],
        ['كرواتيا', 'احتياجات في السياحة والبناء والخدمات.'],
        ['ألمانيا', 'للملفات المؤهلة: شهادة أو حرفة معترف بها ومستوى في اللغة الألمانية.']
      ],
      profPill: 'الملفات', profH1: 'بشهادة أو بدونها،', profH2: 'لكل ملف مكانه.',
      profils: [
        ['ico-casque', 'بدون تأهيل', 'البناء، الفلاحة، النقل والتخزين، الفندقة، المصانع: مناصب مفتوحة حسب احتياجات أصحاب العمل.'],
        ['ico-outil', 'الحرف التقنية', 'لحامون، كهربائيون، سباكون، ميكانيكيون، سائقون: خبرتكم تصنع الفرق.'],
        ['ico-diplome', 'ملفات مؤهلة', 'مهندسون، مختصون في الإعلام الآلي، مهن الصحة: مسار خاص مع معادلة الشهادة.']
      ],
      servPill: 'خدماتنا', servH1: 'نتكفل', servH2: 'بالملف كاملاً.',
      serv: [
        ['ico-profil', 'دراسة ملفكم', 'الحرفة، الخبرة، اللغات: نخبركم بالبلد والإجراء المناسبين لكم.'],
        ['ico-devis', 'الملف والترجمات', 'سيرة ذاتية بالصيغة الأوروبية، ترجمات رسمية والوثائق التي يطلبها البلد.'],
        ['ico-agenda', 'المواعيد والتأشيرة', 'حجز المواعيد وتحضير ملف تأشيرة العمل كاملاً.'],
        ['ico-avion', 'التذكرة والاستقبال', 'تذكرة طيران تحجزها الوكالة، واستقبال عند الوصول.']
      ],
      engPill: 'التزاماتنا', engH1: 'سفر جاد،', engH2: 'بكل شفافية.',
      eng: [
        ['ico-agree', 'وكالات معتمدة فقط', 'نتعامل فقط مع وكالات توظيف أوروبية نتحقق من رخصتها.'],
        ['ico-contrat', 'عقد مكتوب قبل أي دفع', 'يوقَّع في مكتبنا بالجزائر الوسطى أو بفوكة ويفصّل كل خدمة.'],
        ['ico-loi', 'إجراءات رسمية', 'رخصة عمل يمنحها بلد الاستقبال، ثم تأشيرة عمل من السفارة.'],
        ['ico-conseiller', 'مستشار خاص بكم', 'نفس المحاور من دراسة الملف إلى يوم السفر.']
      ],
      etPill: 'طريقتنا', etH1: 'أربع مراحل،', etH2: 'حتى السفر.', etape: 'المرحلة',
      etapes: [
        ['دراسة ملف مجانية', 'ترسلون لنا ملفكم: ندرس حرفتكم وخبرتكم ولغاتكم.'],
        ['الاقتراح', 'نوجهكم إلى بلد وإجراء مناسبين، حسب احتياجات شركائنا المعتمدين.'],
        ['العقد في الوكالة', 'عقد مكتوب يوقَّع في الجزائر الوسطى أو فوكة قبل أي دفع.'],
        ['الملف والتأشيرة والسفر', 'الملف، الترجمات، المواعيد، التأشيرة، التذكرة: نرافقكم حتى الوصول.']
      ],
      faqPill: 'أسئلة شائعة', faqH1: 'أسئلتكم،', faqH2: 'وأجوبتنا.',
      faq: [
        ['هل يجب أن أتكلم لغة البلد؟', 'ليس دائماً. في كثير من المناصب تكفي أساسيات اللغة في البداية. أما ألمانيا والملفات المؤهلة فيُطلب فيها مستوى في اللغة.'],
        ['كم تستغرق الإجراءات؟', 'عدة أشهر: يمنح بلد الاستقبال رخصة العمل، ثم تمنح السفارة التأشيرة. نعطيكم رزنامة مكتوبة.'],
        ['هل هذا الإجراء قانوني؟', 'نعم. نمر فقط بالطريق الرسمي: رخصة عمل من بلد الاستقبال، ثم تأشيرة عمل.'],
        ['أين تقع الوكالة؟', 'لدينا مكتبان: 8 ساحة الأمير عبد القادر، الجزائر الوسطى، وحي علي عماري، فوكة (تيبازة). زورونا قبل توقيع أي شيء.']
      ],
      fPill: 'دراسة ملف مجانية', fH1: 'مشروعكم في أوروبا', fH2: 'يبدأ من هنا.',
      fTxt: 'املؤوا هذه الأسطر. يفتح الزر واتساب مع ملفكم جاهزاً، ويرد عليكم مستشار.',
      fNom: 'الاسم الكامل', fTel: 'رقم واتساب',
      fAge: 'العمر', ages: ['من 18 إلى 25 سنة', 'من 26 إلى 35 سنة', 'من 36 إلى 45 سنة', 'أكثر من 45 سنة'],
      fMetier: 'الحرفة أو المجال', metiers: ['البناء', 'الفلاحة', 'النقل / سائق', 'الفندقة / الإطعام', 'الصناعة / المصانع', 'اللحام / الكهرباء / السباكة', 'الميكانيك', 'الصحة', 'الإعلام الآلي / الهندسة', 'أخرى'],
      fExp: 'الخبرة', exps: ['بدون خبرة', 'أقل من سنتين', 'من 2 إلى 5 سنوات', 'أكثر من 5 سنوات'],
      fLangue: 'اللغات', langues: ['العربية فقط', 'الفرنسية', 'الإنجليزية', 'الفرنسية والإنجليزية', 'الألمانية'],
      fPays: 'البلد المطلوب', paysOpt: ['رومانيا', 'إيطاليا', 'بولندا', 'بلغاريا', 'كرواتيا', 'ألمانيا', 'لا أعرف بعد'],
      choisir: 'اختر', fSend: 'أرسل عبر واتساب', fHint: 'معلوماتكم تُرسل فقط لفريقنا عبر واتساب.',
      ouDirect: 'أو راسلونا مباشرة:',
      msgForm: 'السلام عليكم Massar، هذا ملفي للعمل في أوروبا:', msgGen: 'السلام عليكم Massar، أريد معلومات عن العمل في أوروبا. (الموقع)'
    }
  };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wa(m, num) { return 'https://wa.me/' + (num || WA) + '?text=' + encodeURIComponent(m); }
  function map(l, f) { return l.map(f).join(''); }
  function svg(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function titre(pill, a, b) { return '<p class="surtitre">' + esc(pill) + '</p><h2>' + esc(a) + ' <em>' + esc(b) + '</em></h2>'; }
  function select(id, label, opts, t) {
    return '<label class="champ"><span>' + esc(label) + '</span><select id="' + id + '"><option value="">' + esc(t.choisir) + '</option>' +
      map(opts, function (o) { return '<option>' + esc(o) + '</option>'; }) + '</select></label>';
  }
  function cartes(liste) {
    return '<div class="grille-incl">' + map(liste, function (x) {
      return '<article class="carte-incl revele"><span class="ico-or">' + svg(x[0]) + '</span><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></article>';
    }) + '</div>';
  }

  function rendre(lang) {
    var t = C[lang];
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t._title;
    document.querySelectorAll('[data-t]').forEach(function (el) { var v = t[el.getAttribute('data-t')]; if (v !== undefined) el.textContent = v; });
    document.getElementById('btnLangue').textContent = t.langBtn;
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(t.msgGen); a.target = '_blank'; a.rel = 'noopener'; });

    var defile = map(t.defile.concat(t.defile, t.defile), function (d) { return '<span>' + esc(d) + '</span><i aria-hidden="true">✦</i>'; });

    document.getElementById('page').innerHTML =
      '<section class="hero hero-univers">' +
        '<div class="hero-media" aria-hidden="true"><img class="hero-video" src="assets/img/univers-travail.webp" alt="" fetchpriority="high"></div>' +
        '<div class="hero-txt">' +
          '<p class="pilule"><span class="point"></span><span>' + esc(t.pill) + '</span></p>' +
          '<h1>' + esc(t.h1a) + '<br><em>' + esc(t.h1b) + '</em></h1>' +
          '<p class="hero-sous">' + esc(t.sub) + '</p>' +
          '<div class="hero-btns"><a class="btn btn-or" href="#consultation"><span>' + esc(t.btn) + '</span>' + svg('ico-fleche') + '</a>' +
          '<a class="btn btn-wa-contour" target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span>' + esc(t.btnWa) + '</span></a></div>' +
        '</div>' +
      '</section>' +
      '<div class="defile" aria-hidden="true"><div class="defile-piste">' + defile + '</div></div>' +

      // Pays
      '<section class="bloc">' + titre(t.paysPill, t.paysH1, t.paysH2) + '<p class="intro">' + esc(t.paysIntro) + '</p>' +
        '<div class="grille-pays-travail">' + map(t.pays, function (p, i) {
          return '<article class="carte-pays-travail revele"><span class="pt-num" dir="ltr">0' + (i + 1) + '</span><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></article>';
        }) + '</div>' +
      '</section>' +

      // Profils
      '<section class="bloc">' + titre(t.profPill, t.profH1, t.profH2) + cartes(t.profils).replace('grille-incl', 'grille-incl grille-3') + '</section>' +

      // Services
      '<section class="bloc">' + titre(t.servPill, t.servH1, t.servH2) + cartes(t.serv) + '</section>' +

      // Engagements
      '<section class="bloc">' + titre(t.engPill, t.engH1, t.engH2) + cartes(t.eng) + '</section>' +

      // Étapes
      '<section class="bloc">' + titre(t.etPill, t.etH1, t.etH2) +
        '<ol class="frise">' + map(t.etapes, function (e, i) {
          return '<li class="revele"><span class="num">' + (i + 1) + '</span><small>' + esc(t.etape) + ' 0' + (i + 1) + '</small><b>' + esc(e[0]) + '</b><p>' + esc(e[1]) + '</p></li>';
        }) + '</ol>' +
      '</section>' +

      // FAQ
      '<section class="bloc" id="faq">' + titre(t.faqPill, t.faqH1, t.faqH2) +
        '<div class="faq">' + map(t.faq, function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }) + '</div>' +
      '</section>' +

      // Profil gratuit
      '<section class="bloc" id="consultation"><div class="carte-form revele">' +
        '<div class="form-intro">' + titre(t.fPill, t.fH1, t.fH2) + '<p class="intro">' + esc(t.fTxt) + '</p></div>' +
        '<form id="form" class="form" novalidate>' +
          '<label class="champ"><span>' + esc(t.fNom) + '</span><input id="fNom" autocomplete="name" required></label>' +
          '<label class="champ"><span>' + esc(t.fTel) + '</span><input id="fTel" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required></label>' +
          select('fAge', t.fAge, t.ages, t) + select('fMetier', t.fMetier, t.metiers, t) +
          select('fExp', t.fExp, t.exps, t) + select('fLangue', t.fLangue, t.langues, t) +
          select('fPays', t.fPays, t.paysOpt, t) +
          '<button class="btn btn-wa" type="submit">' + svg('ico-wa') + '<span>' + esc(t.fSend) + '</span></button>' +
          '<p class="form-hint">' + esc(t.fHint) + '</p>' +
          '<div class="deux-wa"><p>' + esc(t.ouDirect) + '</p>' +
            '<a target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span dir="ltr">0660 44 71 67</span></a>' +
          '</div>' +
        '</form>' +
      '</div></section>';

    branche(t);
  }

  function branche(t) {
    document.getElementById('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var manque = null;
      ['fNom', 'fTel'].forEach(function (id) { var el = document.getElementById(id); el.classList.toggle('erreur', !el.value.trim()); if (!el.value.trim() && !manque) manque = el; });
      if (manque) { manque.focus(); return; }
      var v = function (id) { return document.getElementById(id).value.trim() || '-'; };
      var lignes = [t.msgForm, t.fNom + ' : ' + v('fNom'), t.fTel + ' : ' + v('fTel'), t.fAge + ' : ' + v('fAge'), t.fMetier + ' : ' + v('fMetier'),
        t.fExp + ' : ' + v('fExp'), t.fLangue + ' : ' + v('fLangue'), t.fPays + ' : ' + v('fPays'), '(site)'];
      window.open(wa(lignes.join('\n')), '_blank', 'noopener');
      this.reset();
    });
    var elems = document.querySelectorAll('.revele');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      elems.forEach(function (el) { io.observe(el); });
    } else elems.forEach(function (el) { el.classList.add('vu'); });
  }

  function lire() { try { return localStorage.getItem('massar-langue'); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem('massar-langue', v); } catch (e) {} }
  var langue = lire() || (/^ar/i.test(navigator.language || '') ? 'ar' : 'fr');
  rendre(langue);
  document.getElementById('btnLangue').addEventListener('click', function () { langue = langue === 'ar' ? 'fr' : 'ar'; ecrire(langue); rendre(langue); });

  var an = document.getElementById('annee'); if (an) an.textContent = new Date().getFullYear();
  var entete = document.getElementById('entete'), devisF = document.querySelector('.devis-flottant');
  function auDefilement() {
    var y = window.scrollY, vis = y > window.innerHeight * 0.7;
    entete.classList.toggle('colle', y > 30);
    var f = document.getElementById('consultation'), r = f ? f.getBoundingClientRect() : null;
    devisF.classList.toggle('visible', vis && !(r && r.top < window.innerHeight && r.bottom > 0));
  }
  window.addEventListener('scroll', auDefilement, { passive: true }); auDefilement();
})();
