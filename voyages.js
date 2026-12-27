/* Massar 2027 : page Voyages & billetterie, direction « Nuit & Or ».
   Décision de Sedik (02/12/2026) : destinations SANS prix ni dates, programme et devis envoyés sur WhatsApp.
   Photos : Wikimedia Commons (crédits obligatoires, liste CREDITS). */
(function () {
  document.documentElement.classList.add('js');

  var WA = '213660447167';   // numéro principal du site
  var WA2 = '213660884229';  // 2e numéro, pôle voyages et Omra (décision du 02/12/2026)

  var CREDITS = [
    ['Mosquée Sultan Ahmed, Istanbul', 'kallerna', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sultan_Ahmed_Mosque_2022_4.jpg'],
    ['Plage de Sousse', 'Sermal', 'domaine public', 'https://commons.wikimedia.org/wiki/File:Beach_in_Sousse.jpg'],
    ['Dunes de Taghit', 'LBM1948', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Taghit_16.jpg'],
    ['Tours Petronas, Kuala Lumpur', 'Vyacheslav Argenberg', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Kuala_Lumpur,_Malaysia,_Petronas_Towers_at_night.jpg']
  ];

  var C = {
    fr: {
      _title: 'Voyages & billetterie | Massar Algiers Travel Agency, Alger-Centre et Fouka',
      navEtudes: 'Études', navTravail: 'Travail en Europe', navVoyages: 'Voyages', navOmra: 'Omra', navConsult: 'Réserver',
      langBtn: 'عربي', footTag: 'Agence de voyage agréée. Bureaux à Alger-Centre et à Fouka (Tipaza).', footUniv: 'Nos univers', footFollow: 'Suivez-nous', rights: 'Tous droits réservés.', credits: 'Crédits photos',
      devisFlot: 'Devis gratuit',
      pill: 'Voyages organisés · billetterie · visas',
      h1a: 'Partez l’esprit léger,', h1b: 'on s’occupe du reste.',
      sub: 'Voyages organisés, billets d’avion et de bateau, visas touristiques. Un seul interlocuteur, à Alger-Centre ou à Fouka, du devis au retour.',
      btn: 'Demander un programme', btnWa: 'WhatsApp',
      defile: ['Turquie', 'Tunisie', 'Sahara algérien', 'Malaisie', 'Indonésie', 'Billets d’avion', 'Billets de bateau', 'Visas touristiques'],
      destPill: 'Destinations', destH1: 'Nos voyages', destH2: 'les plus demandés.',
      destIntro: 'Les départs et les prix changent selon la saison : demandez le programme du moment, on vous l’envoie sur WhatsApp.',
      voir: 'Demander le programme',
      dest: [
        ['istanbul', 'Turquie', 'Istanbul et Antalya', 'Mosquées, Bosphore et bazars à Istanbul, puis la mer à Antalya.', ['Vols et hôtels réservés par l’agence', 'Excursions et croisière sur le Bosphore', 'Assistance sur place']],
        ['sousse', 'Tunisie', 'Sousse et Hammamet', 'Des vacances en famille au bord de la mer, à quelques heures de chez vous.', ['Départs en bus ou en avion', 'Hôtels en bord de mer au choix', 'Excursions sur place']],
        ['sahara', 'Algérie', 'Le Sahara', 'Oued Souf, Taghit : les dunes, les nuits étoilées et l’hospitalité du Sud.', ['Safari en 4x4 et balades à dos de chameau', 'Hébergement et repas sur place', 'Guides locaux']],
        ['asie', 'Asie', 'Malaisie et Indonésie', 'Kuala Lumpur, Bali : un grand voyage en Asie, organisé de A à Z.', ['Vols et transferts compris', 'Hôtels sélectionnés', 'Excursions avec guide']]
      ],
      servPill: 'Billetterie et services', servH1: 'Tout ce qu’il faut', servH2: 'pour partir.',
      serv: [
        ['ico-avion', 'Billets d’avion', 'Toutes destinations, sur des compagnies régulières, au meilleur tarif du moment.'],
        ['ico-bateau', 'Billets de bateau', 'Algérie, France et Espagne, dans les deux sens : Alicante, Valence, Barcelone, Marseille, Sète.'],
        ['ico-visa', 'Visas touristiques', 'On prépare avec vous le dossier complet et la prise de rendez-vous.'],
        ['ico-hotel', 'Hôtels et séjours', 'Réservation d’hôtels et séjours sur mesure, seul, en couple ou en famille.']
      ],
      etPill: 'Réservation', etH1: 'Quatre étapes,', etH2: 'zéro souci.', etape: 'Étape',
      etapes: [
        ['Votre demande', 'Destination, dates, nombre de personnes : vous nous écrivez sur WhatsApp ou passez à l’agence.'],
        ['Programme et devis', 'On vous envoie le programme détaillé et un devis gratuit.'],
        ['Réservation à l’agence', 'Contrat écrit signé à Alger-Centre ou à Fouka avant tout paiement.'],
        ['Bon voyage', 'Billets et documents remis avant le départ, et l’agence reste joignable pendant le voyage.']
      ],
      faqPill: 'Questions fréquentes', faqH1: 'Vos questions,', faqH2: 'nos réponses.',
      faq: [
        ['Pourquoi les prix ne sont pas affichés ?', 'Les prix changent selon la date, l’hôtel et le nombre de places. Pour vous donner un prix juste, on vous envoie un devis gratuit et à jour sur WhatsApp.'],
        ['Peut-on organiser un voyage sur mesure ?', 'Oui. Dites-nous la destination, vos dates et votre budget : on vous propose un programme adapté.'],
        ['Vous vendez seulement des billets ?', 'Oui, vous pouvez réserver uniquement un billet d’avion ou de bateau, sans voyage organisé.'],
        ['Comment se passe le paiement ?', 'À notre bureau d’Alger-Centre ou de Fouka, après la signature d’un contrat écrit. Aucun paiement en ligne.']
      ],
      fPill: 'Devis gratuit', fH1: 'Votre prochain voyage', fH2: 'commence ici.',
      fTxt: 'Remplissez ces quelques lignes. Le bouton ouvre WhatsApp avec votre demande déjà rédigée, et un conseiller vous répond.',
      fNom: 'Nom complet', fTel: 'Votre numéro WhatsApp',
      fDest: 'Votre demande', dests: ['Turquie', 'Tunisie', 'Sahara algérien', 'Malaisie / Indonésie', 'Billet d’avion seul', 'Billet de bateau seul', 'Visa touristique', 'Autre'],
      fNb: 'Nombre de personnes', nbs: ['1', '2', '3', '4', '5', '6 ou plus'],
      fPer: 'Période souhaitée', pers: ['Dès que possible', 'Dans 1 à 3 mois', 'Cet été', 'Plus tard'],
      fVille: 'Ville de départ', villes: ['Alger', 'Oran', 'Constantine', 'Autre'],
      choisir: 'Choisir', fSend: 'Envoyer sur WhatsApp', fHint: 'Vos informations ne sont envoyées qu’à notre équipe, sur WhatsApp.',
      ouDirect: 'Ou écrivez-nous directement :',
      msgForm: 'Bonjour Massar, voici ma demande de voyage :', msgGen: 'Bonjour Massar, je souhaite des informations sur vos voyages. (site)',
      msgDest: 'Bonjour Massar, je souhaite le programme pour : '
    },
    ar: {
      _title: 'الأسفار والتذاكر | Massar Algiers Travel Agency، الجزائر الوسطى وفوكة',
      navEtudes: 'الدراسة', navTravail: 'العمل في أوروبا', navVoyages: 'الأسفار', navOmra: 'العمرة', navConsult: 'الحجز',
      langBtn: 'Français', footTag: 'وكالة أسفار معتمدة. مكتبانا في الجزائر الوسطى وفوكة (تيبازة).', footUniv: 'مجالاتنا', footFollow: 'تابعونا', rights: 'جميع الحقوق محفوظة.', credits: 'حقوق الصور',
      devisFlot: 'عرض سعر مجاني',
      pill: 'رحلات منظمة · تذاكر · تأشيرات',
      h1a: 'سافروا مرتاحين،', h1b: 'ونحن نتكفل بالباقي.',
      sub: 'رحلات منظمة، تذاكر الطيران والباخرة، وتأشيرات سياحية. محاور واحد في الجزائر الوسطى أو فوكة، من عرض السعر إلى العودة.',
      btn: 'اطلبوا البرنامج', btnWa: 'واتساب',
      defile: ['تركيا', 'تونس', 'الصحراء الجزائرية', 'ماليزيا', 'إندونيسيا', 'تذاكر الطيران', 'تذاكر الباخرة', 'تأشيرات سياحية'],
      destPill: 'الوجهات', destH1: 'رحلاتنا', destH2: 'الأكثر طلباً.',
      destIntro: 'تتغير مواعيد الرحلات وأسعارها حسب الموسم: اطلبوا برنامج الفترة الحالية ونرسله لكم عبر واتساب.',
      voir: 'اطلبوا البرنامج',
      dest: [
        ['istanbul', 'تركيا', 'إسطنبول وأنطاليا', 'مساجد إسطنبول والبوسفور وأسواقها، ثم البحر في أنطاليا.', ['تذاكر وفنادق تحجزها الوكالة', 'جولات ورحلة بحرية في البوسفور', 'مرافقة في عين المكان']],
        ['sousse', 'تونس', 'سوسة والحمامات', 'عطلة عائلية على شاطئ البحر، على بعد ساعات قليلة منكم.', ['السفر بالحافلة أو بالطائرة', 'فنادق على البحر حسب اختياركم', 'جولات في عين المكان']],
        ['sahara', 'الجزائر', 'الصحراء', 'وادي سوف وتاغيت: الكثبان والليالي المرصعة بالنجوم وكرم أهل الجنوب.', ['سفاري بسيارات رباعية الدفع وجولات على الجمال', 'إقامة ووجبات في عين المكان', 'مرشدون محليون']],
        ['asie', 'آسيا', 'ماليزيا وإندونيسيا', 'كوالالمبور وبالي: رحلة كبيرة إلى آسيا منظمة من البداية إلى النهاية.', ['التذاكر والتنقلات مشمولة', 'فنادق مختارة', 'جولات مع مرشد']]
      ],
      servPill: 'التذاكر والخدمات', servH1: 'كل ما تحتاجونه', servH2: 'للسفر.',
      serv: [
        ['ico-avion', 'تذاكر الطيران', 'إلى كل الوجهات، على خطوط منتظمة وبأفضل سعر متاح.'],
        ['ico-bateau', 'تذاكر الباخرة', 'بين الجزائر وفرنسا وإسبانيا في الاتجاهين: أليكانتي، فالنسيا، برشلونة، مرسيليا، سات.'],
        ['ico-visa', 'تأشيرات سياحية', 'نحضّر معكم الملف كاملاً ونتكفل بحجز الموعد.'],
        ['ico-hotel', 'فنادق وإقامات', 'حجز الفنادق وإقامات حسب الطلب، فرادى أو مع الزوج أو العائلة.']
      ],
      etPill: 'الحجز', etH1: 'أربع مراحل،', etH2: 'بلا أي هم.', etape: 'المرحلة',
      etapes: [
        ['طلبكم', 'الوجهة والتواريخ وعدد الأشخاص: راسلونا عبر واتساب أو زورونا في الوكالة.'],
        ['البرنامج وعرض السعر', 'نرسل لكم البرنامج المفصل وعرض سعر مجاني.'],
        ['الحجز في الوكالة', 'عقد مكتوب يوقَّع في الجزائر الوسطى أو فوكة قبل أي دفع.'],
        ['رحلة سعيدة', 'تُسلَّم لكم التذاكر والوثائق قبل السفر، وتبقى الوكالة على تواصل معكم طوال الرحلة.']
      ],
      faqPill: 'أسئلة شائعة', faqH1: 'أسئلتكم،', faqH2: 'وأجوبتنا.',
      faq: [
        ['لماذا لا تظهر الأسعار؟', 'تتغير الأسعار حسب التاريخ والفندق وعدد الأماكن. لنعطيكم سعراً دقيقاً، نرسل لكم عرض سعر مجانياً ومحدّثاً عبر واتساب.'],
        ['هل يمكن تنظيم رحلة حسب الطلب؟', 'نعم. أخبرونا بالوجهة والتواريخ والميزانية، ونقترح عليكم برنامجاً مناسباً.'],
        ['هل تبيعون التذاكر فقط؟', 'نعم، يمكنكم حجز تذكرة طيران أو باخرة فقط، دون رحلة منظمة.'],
        ['كيف يتم الدفع؟', 'في مكتبنا بالجزائر الوسطى أو بفوكة، بعد توقيع عقد مكتوب. لا دفع عبر الإنترنت.']
      ],
      fPill: 'عرض سعر مجاني', fH1: 'رحلتكم القادمة', fH2: 'تبدأ من هنا.',
      fTxt: 'املؤوا هذه الأسطر. يفتح الزر واتساب مع طلبكم جاهزاً، ويرد عليكم مستشار.',
      fNom: 'الاسم الكامل', fTel: 'رقم واتساب',
      fDest: 'طلبكم', dests: ['تركيا', 'تونس', 'الصحراء الجزائرية', 'ماليزيا / إندونيسيا', 'تذكرة طيران فقط', 'تذكرة باخرة فقط', 'تأشيرة سياحية', 'أخرى'],
      fNb: 'عدد الأشخاص', nbs: ['1', '2', '3', '4', '5', '6 أو أكثر'],
      fPer: 'الفترة المطلوبة', pers: ['في أقرب وقت', 'خلال 1 إلى 3 أشهر', 'هذا الصيف', 'لاحقاً'],
      fVille: 'مدينة الانطلاق', villes: ['الجزائر العاصمة', 'وهران', 'قسنطينة', 'أخرى'],
      choisir: 'اختر', fSend: 'أرسل عبر واتساب', fHint: 'معلوماتكم تُرسل فقط لفريقنا عبر واتساب.',
      ouDirect: 'أو راسلونا مباشرة:',
      msgForm: 'السلام عليكم Massar، هذا طلبي للسفر:', msgGen: 'السلام عليكم Massar، أريد معلومات عن رحلاتكم. (الموقع)',
      msgDest: 'السلام عليكم Massar، أريد برنامج رحلة: '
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
        '<div class="hero-media" aria-hidden="true"><img class="hero-video" src="assets/img/univers-voyages.webp" alt="" fetchpriority="high"></div>' +
        '<div class="hero-txt">' +
          '<p class="pilule"><span class="point"></span><span>' + esc(t.pill) + '</span></p>' +
          '<h1>' + esc(t.h1a) + '<br><em>' + esc(t.h1b) + '</em></h1>' +
          '<p class="hero-sous">' + esc(t.sub) + '</p>' +
          '<div class="hero-btns"><a class="btn btn-or" href="#consultation"><span>' + esc(t.btn) + '</span>' + svg('ico-fleche') + '</a>' +
          '<a class="btn btn-wa-contour" target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span>' + esc(t.btnWa) + '</span></a></div>' +
        '</div>' +
      '</section>' +
      '<div class="defile" aria-hidden="true"><div class="defile-piste">' + defile + '</div></div>' +

      // Destinations
      '<section class="bloc" id="destinations">' + titre(t.destPill, t.destH1, t.destH2) + '<p class="intro">' + esc(t.destIntro) + '</p>' +
        '<div class="grille-pays grille-voyages">' + map(t.dest, function (d) {
          return '<article class="carte-pays revele">' +
            '<div class="carte-photo"><img src="assets/voyages/' + d[0] + '.webp" alt="' + esc(d[2]) + '" loading="lazy" decoding="async" width="900" height="600"></div>' +
            '<div class="carte-corps"><small>' + esc(d[1]) + '</small><h3>' + esc(d[2]) + '</h3><p>' + esc(d[3]) + '</p>' +
              '<ul class="puces">' + map(d[4], function (p) { return '<li>' + svg('ico-check') + '<span>' + esc(p) + '</span></li>'; }) + '</ul>' +
              '<a class="lien-or" target="_blank" rel="noopener" href="' + wa(t.msgDest + d[2] + ' (site)') + '"><span>' + esc(t.voir) + '</span>' + svg('ico-fleche') + '</a>' +
            '</div></article>';
        }) + '</div>' +
      '</section>' +

      // Billetterie et services
      '<section class="bloc">' + titre(t.servPill, t.servH1, t.servH2) +
        '<div class="grille-incl">' + map(t.serv, function (x) {
          return '<article class="carte-incl revele"><span class="ico-or">' + svg(x[0]) + '</span><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></article>';
        }) + '</div>' +
      '</section>' +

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

      // Devis
      '<section class="bloc" id="consultation"><div class="carte-form revele">' +
        '<div class="form-intro">' + titre(t.fPill, t.fH1, t.fH2) + '<p class="intro">' + esc(t.fTxt) + '</p></div>' +
        '<form id="form" class="form" novalidate>' +
          '<label class="champ"><span>' + esc(t.fNom) + '</span><input id="fNom" autocomplete="name" required></label>' +
          '<label class="champ"><span>' + esc(t.fTel) + '</span><input id="fTel" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required></label>' +
          select('fDest', t.fDest, t.dests, t) + select('fNb', t.fNb, t.nbs, t) +
          select('fPer', t.fPer, t.pers, t) + select('fVille', t.fVille, t.villes, t) +
          '<button class="btn btn-wa" type="submit">' + svg('ico-wa') + '<span>' + esc(t.fSend) + '</span></button>' +
          '<p class="form-hint">' + esc(t.fHint) + '</p>' +
          '<div class="deux-wa"><p>' + esc(t.ouDirect) + '</p>' +
            '<a target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span dir="ltr">0660 44 71 67</span></a>' +
            '<a target="_blank" rel="noopener" href="' + wa(t.msgGen, WA2) + '">' + svg('ico-wa') + '<span dir="ltr">0660 88 42 29</span></a>' +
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
      var lignes = [t.msgForm, t.fNom + ' : ' + v('fNom'), t.fTel + ' : ' + v('fTel'), t.fDest + ' : ' + v('fDest'), t.fNb + ' : ' + v('fNb'),
        t.fPer + ' : ' + v('fPer'), t.fVille + ' : ' + v('fVille'), '(site)'];
      window.open(wa(lignes.join('\n')), '_blank', 'noopener');
      this.reset();
    });
    var elems = document.querySelectorAll('.revele');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      elems.forEach(function (el) { io.observe(el); });
    } else elems.forEach(function (el) { el.classList.add('vu'); });
  }

  document.getElementById('listeCredits').innerHTML = map(CREDITS, function (c) {
    return '<li>' + esc(c[0]) + ' : ' + esc(c[1]) + ', <a href="' + esc(c[3]) + '" target="_blank" rel="noopener">' + esc(c[2]) + '</a></li>';
  });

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
