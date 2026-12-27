/* Massar 2027 : page Omra, direction « Nuit & Or ».
   Décision de Sedik (29/11/2026) : AUCUN prix affiché pour l'instant, devis gratuit sur WhatsApp.
   Les départs du 26/10 et du 04/11/2026 sont passés : aucune date affichée tant que Sedik n'a pas donné les prochaines.
   Hôtels : exemples des derniers départs (site du 23/10/2026), confirmés par écrit à chaque réservation. */
(function () {
  document.documentElement.classList.add('js');

  var WA = '213660447167'; // numéro principal du site

  var MOMENTS = ['o4', 'o6', 'o1', 'o9', 'o2', 'o7', 'o8']; // illustrations Higgsfield (pas des photos de clients)

  var C = {
    fr: {
      _title: 'Omra | Massar Algiers Travel Agency, Alger-Centre et Fouka',
      navEtudes: 'Études', navTravail: 'Travail en Europe', navVoyages: 'Voyages', navOmra: 'Omra', navConsult: 'Réserver',
      langBtn: 'عربي', footTag: 'Agence de voyage agréée. Bureaux à Alger-Centre et à Fouka (Tipaza).', footUniv: 'Nos univers', footFollow: 'Suivez-nous', rights: 'Tous droits réservés.',
      devisFlot: 'Devis gratuit',
      pill: 'Omra · départs depuis l’Algérie',
      h1a: 'Votre Omra,', h1b: 'en toute sérénité.',
      sub: 'Hôtels proches du Haram, séjour à Médine et accompagnement complet. On s’occupe de tout, vous vous consacrez à l’essentiel.',
      btn: 'Demander un devis gratuit', btnWa: 'WhatsApp',
      defile: ['La Mecque', 'Médine', 'Hôtels proches du Haram', 'Départs depuis l’Algérie', 'Chambres familiales', 'Accompagnement complet'],
      inclPill: 'Votre voyage', inclH1: 'Tout est prévu,', inclH2: 'du départ au retour.',
      incl: [
        ['ico-avion', 'Vols depuis l’Algérie', 'Billets réservés par l’agence, sur des compagnies régulières.'],
        ['ico-hotel', 'Hôtels proches du Haram', 'À quelques minutes à pied, ou avec navette selon l’hôtel.'],
        ['ico-lieu', 'Séjour à Médine', 'Un séjour à Médine dans chaque programme, près de la mosquée du Prophète.'],
        ['ico-conseiller', 'Accompagnement complet', 'Préparation des documents, conseils avant le départ et suivi pendant le voyage.']
      ],
      momentsTxt: 'Chaque Omra commence à Alger-Centre ou à Fouka.',
      hotelsPill: 'Hébergement', hotelsH1: 'Des hôtels choisis', hotelsH2: 'pour leur proximité.',
      hotelsIntro: 'Exemples d’hôtels de nos derniers départs. Les hôtels de chaque départ sont confirmés par écrit au moment de la réservation.',
      mecque: 'À La Mecque', medine: 'À Médine',
      hotelsMecque: [['Saraya Al Misk', '≈ 580 m du Haram · 8 min à pied'], ['Al Risala', '≈ 700 m · 10 min à pied'], ['Abraj Al Kiswa', '≈ 950 m · navette']],
      hotelsMedine: [['Hayat Al Huda', '≈ 300 m · zone centrale'], ['Afaq Al Fiddi', '≈ 800 m · 10 min à pied']],
      chPill: 'Chambres', chH1: 'En couple, en famille', chH2: 'ou entre proches.',
      chambres: [['2', 'Double', '2 personnes'], ['3', 'Triple', '3 personnes'], ['4', 'Quadruple', '4 personnes'], ['5', 'Quintuple', '5 personnes']],
      chNote: 'Le prix dépend du départ, de l’hôtel et du type de chambre : on vous envoie un devis gratuit et détaillé.',
      etPill: 'Réservation', etH1: 'Quatre étapes,', etH2: 'l’esprit tranquille.', etape: 'Étape',
      etapes: [
        ['Devis gratuit', 'Vous nous écrivez : on vous propose les prochains départs, les hôtels et les chambres disponibles.'],
        ['Réservation à l’agence', 'Contrat écrit signé à Alger-Centre ou à Fouka avant tout paiement.'],
        ['Préparation', 'On prépare avec vous les documents et on vous donne tous les conseils avant le départ.'],
        ['Départ et retour', 'Vous partez l’esprit tranquille, et l’agence reste joignable pendant tout le voyage.']
      ],
      faqPill: 'Questions fréquentes', faqH1: 'Vos questions,', faqH2: 'nos réponses.',
      faq: [
        ['Quand sont les prochains départs ?', 'Les dates changent selon les saisons et les places disponibles. Écrivez-nous sur WhatsApp : on vous envoie les prochains départs avec un devis gratuit.'],
        ['Quels documents faut-il ?', 'Un passeport valide en général au moins 6 mois après le retour, et des photos d’identité. On vérifie avec vous la liste complète au moment de la réservation.'],
        ['Peut-on partir en famille ?', 'Oui. Les chambres triples, quadruples et quintuples permettent de voyager en famille ou entre proches.'],
        ['Comment se passe le paiement ?', 'À notre bureau d’Alger-Centre ou de Fouka, après la signature d’un contrat écrit qui détaille le programme. Aucun paiement en ligne.']
      ],
      fPill: 'Devis gratuit', fH1: 'Votre Omra', fH2: 'commence ici.',
      fTxt: 'Remplissez ces quelques lignes. Le bouton ouvre WhatsApp avec votre demande déjà rédigée, et un conseiller vous répond.',
      fNom: 'Nom complet', fTel: 'Votre numéro WhatsApp', fNb: 'Nombre de personnes', nbs: ['1', '2', '3', '4', '5', '6 ou plus'],
      fCh: 'Chambre souhaitée', chOpts: ['Double', 'Triple', 'Quadruple', 'Quintuple', 'Je ne sais pas encore'],
      fPer: 'Période souhaitée', pers: ['Dès que possible', 'Dans 1 à 3 mois', 'Pendant le Ramadan', 'Plus tard'],
      fVille: 'Ville de départ', villes: ['Alger', 'Oran', 'Constantine', 'Autre'],
      choisir: 'Choisir', fSend: 'Envoyer sur WhatsApp', fHint: 'Vos informations ne sont envoyées qu’à notre équipe, sur WhatsApp.',
      msgForm: 'Bonjour Massar, voici ma demande de devis pour la Omra :', msgGen: 'Bonjour Massar, je souhaite un devis pour la Omra. (site)'
    },
    ar: {
      _title: 'العمرة | Massar Algiers Travel Agency، الجزائر الوسطى وفوكة',
      navEtudes: 'الدراسة', navTravail: 'العمل في أوروبا', navVoyages: 'الأسفار', navOmra: 'العمرة', navConsult: 'الحجز',
      langBtn: 'Français', footTag: 'وكالة أسفار معتمدة. مكتبانا في الجزائر الوسطى وفوكة (تيبازة).', footUniv: 'مجالاتنا', footFollow: 'تابعونا', rights: 'جميع الحقوق محفوظة.',
      devisFlot: 'عرض سعر مجاني',
      pill: 'العمرة · رحلات من الجزائر',
      h1a: 'عمرتكم،', h1b: 'براحة بال.',
      sub: 'فنادق قريبة من الحرم، وإقامة في المدينة المنورة، ومرافقة كاملة. نتكفل بكل شيء لتتفرغوا للعبادة.',
      btn: 'اطلبوا عرض سعر مجاني', btnWa: 'واتساب',
      defile: ['مكة المكرمة', 'المدينة المنورة', 'فنادق قريبة من الحرم', 'رحلات من الجزائر', 'غرف عائلية', 'مرافقة كاملة'],
      inclPill: 'رحلتكم', inclH1: 'كل شيء مُعدّ،', inclH2: 'من الذهاب إلى العودة.',
      incl: [
        ['ico-avion', 'رحلات من الجزائر', 'تذاكر تحجزها الوكالة على خطوط منتظمة.'],
        ['ico-hotel', 'فنادق قريبة من الحرم', 'على بعد دقائق مشياً، أو مع نقل حسب الفندق.'],
        ['ico-lieu', 'إقامة في المدينة المنورة', 'إقامة في المدينة المنورة ضمن كل برنامج، قرب المسجد النبوي.'],
        ['ico-conseiller', 'مرافقة كاملة', 'تحضير الوثائق، ونصائح قبل السفر، ومتابعة طوال الرحلة.']
      ],
      momentsTxt: 'كل عمرة تبدأ من الجزائر الوسطى أو فوكة.',
      hotelsPill: 'الإقامة', hotelsH1: 'فنادق مختارة', hotelsH2: 'لقربها من الحرم.',
      hotelsIntro: 'أمثلة من فنادق رحلاتنا الأخيرة. تُؤكَّد فنادق كل رحلة كتابياً عند الحجز.',
      mecque: 'في مكة المكرمة', medine: 'في المدينة المنورة',
      hotelsMecque: [['سرايا المسك', '≈ 580 م من الحرم · 8 دقائق مشياً'], ['فندق الرسالة', '≈ 700 م · 10 دقائق مشياً'], ['أبراج الكسوة', '≈ 950 م · نقل متوفر']],
      hotelsMedine: [['حياة الهدى', '≈ 300 م · المنطقة المركزية'], ['آفاق الفضي', '≈ 800 م · 10 دقائق مشياً']],
      chPill: 'الغرف', chH1: 'مع الزوج أو العائلة', chH2: 'أو الأقارب.',
      chambres: [['2', 'ثنائية', 'شخصان'], ['3', 'ثلاثية', '3 أشخاص'], ['4', 'رباعية', '4 أشخاص'], ['5', 'خماسية', '5 أشخاص']],
      chNote: 'يختلف السعر حسب الرحلة والفندق ونوع الغرفة: نرسل لكم عرض سعر مجانياً ومفصّلاً.',
      etPill: 'الحجز', etH1: 'أربع مراحل،', etH2: 'وبال مطمئن.', etape: 'المرحلة',
      etapes: [
        ['عرض سعر مجاني', 'تراسلوننا، فنقترح عليكم الرحلات القادمة والفنادق والغرف المتوفرة.'],
        ['الحجز في الوكالة', 'عقد مكتوب يوقَّع في الجزائر الوسطى أو فوكة قبل أي دفع.'],
        ['التحضير', 'نحضّر معكم الوثائق ونقدم لكم كل النصائح قبل السفر.'],
        ['الذهاب والعودة', 'تسافرون مطمئنين، وتبقى الوكالة على تواصل معكم طوال الرحلة.']
      ],
      faqPill: 'أسئلة شائعة', faqH1: 'أسئلتكم،', faqH2: 'وأجوبتنا.',
      faq: [
        ['متى الرحلات القادمة؟', 'تتغير التواريخ حسب المواسم والأماكن المتوفرة. راسلونا عبر واتساب لنرسل لكم الرحلات القادمة مع عرض سعر مجاني.'],
        ['ما الوثائق المطلوبة؟', 'جواز سفر صالح عادةً لستة أشهر على الأقل بعد العودة، وصور شمسية. نراجع معكم القائمة الكاملة عند الحجز.'],
        ['هل يمكن السفر مع العائلة؟', 'نعم. الغرف الثلاثية والرباعية والخماسية تتيح السفر مع العائلة أو الأقارب.'],
        ['كيف يتم الدفع؟', 'في مكتبنا بالجزائر الوسطى أو بفوكة، بعد توقيع عقد مكتوب يفصّل البرنامج. لا دفع عبر الإنترنت.']
      ],
      fPill: 'عرض سعر مجاني', fH1: 'عمرتكم', fH2: 'تبدأ من هنا.',
      fTxt: 'املؤوا هذه الأسطر. يفتح الزر واتساب مع طلبكم جاهزاً، ويرد عليكم مستشار.',
      fNom: 'الاسم الكامل', fTel: 'رقم واتساب', fNb: 'عدد الأشخاص', nbs: ['1', '2', '3', '4', '5', '6 أو أكثر'],
      fCh: 'الغرفة المطلوبة', chOpts: ['ثنائية', 'ثلاثية', 'رباعية', 'خماسية', 'لم أقرر بعد'],
      fPer: 'الفترة المطلوبة', pers: ['في أقرب وقت', 'خلال 1 إلى 3 أشهر', 'في رمضان', 'لاحقاً'],
      fVille: 'مدينة الانطلاق', villes: ['الجزائر العاصمة', 'وهران', 'قسنطينة', 'أخرى'],
      choisir: 'اختر', fSend: 'أرسل عبر واتساب', fHint: 'معلوماتكم تُرسل فقط لفريقنا عبر واتساب.',
      msgForm: 'السلام عليكم Massar، هذا طلب عرض سعر للعمرة:', msgGen: 'السلام عليكم Massar، أريد عرض سعر للعمرة. (الموقع)'
    }
  };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wa(m) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m); }
  function map(l, f) { return l.map(f).join(''); }
  function svg(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function titre(pill, a, b) { return '<p class="surtitre">' + esc(pill) + '</p><h2>' + esc(a) + ' <em>' + esc(b) + '</em></h2>'; }
  function select(id, label, opts, t) {
    return '<label class="champ"><span>' + esc(label) + '</span><select id="' + id + '"><option value="">' + esc(t.choisir) + '</option>' +
      map(opts, function (o) { return '<option>' + esc(o) + '</option>'; }) + '</select></label>';
  }
  function hotels(liste) {
    return '<ul class="liste-hotels">' + map(liste, function (h) { return '<li><b>' + esc(h[0]) + '</b><span>' + svg('ico-lieu') + esc(h[1]) + '</span></li>'; }) + '</ul>';
  }

  var economie = (navigator.connection && navigator.connection.saveData) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      // Haut de page
      '<section class="hero hero-univers">' +
        '<div class="hero-media" aria-hidden="true">' +
          (economie ? '<img class="hero-video" src="assets/video/omra-hero.jpg" alt="">'
                    : '<video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="assets/video/omra-hero.jpg"><source src="assets/video/omra-hero.mp4" type="video/mp4"></video>') +
        '</div>' +
        '<div class="hero-txt">' +
          '<p class="pilule"><span class="point"></span><span>' + esc(t.pill) + '</span></p>' +
          '<h1>' + esc(t.h1a) + '<br><em>' + esc(t.h1b) + '</em></h1>' +
          '<p class="hero-sous">' + esc(t.sub) + '</p>' +
          '<div class="hero-btns"><a class="btn btn-or" href="#consultation"><span>' + esc(t.btn) + '</span>' + svg('ico-fleche') + '</a>' +
          '<a class="btn btn-wa-contour" target="_blank" rel="noopener" href="' + wa(t.msgGen) + '">' + svg('ico-wa') + '<span>' + esc(t.btnWa) + '</span></a></div>' +
        '</div>' +
      '</section>' +
      '<div class="defile" aria-hidden="true"><div class="defile-piste">' + defile + '</div></div>' +

      // Inclus
      '<section class="bloc">' + titre(t.inclPill, t.inclH1, t.inclH2) +
        '<div class="grille-incl">' + map(t.incl, function (x) {
          return '<article class="carte-incl revele"><span class="ico-or">' + svg(x[0]) + '</span><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></article>';
        }) + '</div>' +
        // Illustrations (Higgsfield) : jamais présentées comme des photos de clients
        '<div class="bande-photos bande-omra" aria-hidden="true">' + map(MOMENTS, function (m) { return '<img src="assets/omra/' + m + '.webp" alt="" loading="lazy">'; }) + '</div>' +
        '<p class="legende centre-txt">' + esc(t.momentsTxt) + '</p>' +
      '</section>' +

      // Hôtels
      '<section class="bloc">' + titre(t.hotelsPill, t.hotelsH1, t.hotelsH2) + '<p class="intro">' + esc(t.hotelsIntro) + '</p>' +
        '<div class="grille-hotels">' +
          '<article class="carte-hotels revele"><small>' + esc(t.mecque) + '</small>' + hotels(t.hotelsMecque) + '</article>' +
          '<article class="carte-hotels revele"><small>' + esc(t.medine) + '</small>' + hotels(t.hotelsMedine) + '</article>' +
        '</div>' +
      '</section>' +

      // Chambres (sans prix)
      '<section class="bloc">' + titre(t.chPill, t.chH1, t.chH2) +
        '<div class="grille-chambres">' + map(t.chambres, function (c) {
          return '<div class="chambre revele"><span class="chambre-num" dir="ltr">' + c[0] + '</span><b>' + esc(c[1]) + '</b><small>' + esc(c[2]) + '</small></div>';
        }) + '</div>' +
        '<p class="devis">' + esc(t.chNote) + '</p>' +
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
          select('fNb', t.fNb, t.nbs, t) + select('fCh', t.fCh, t.chOpts, t) +
          select('fPer', t.fPer, t.pers, t) + select('fVille', t.fVille, t.villes, t) +
          '<button class="btn btn-wa" type="submit">' + svg('ico-wa') + '<span>' + esc(t.fSend) + '</span></button>' +
          '<p class="form-hint">' + esc(t.fHint) + '</p>' +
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
      var lignes = [t.msgForm, t.fNom + ' : ' + v('fNom'), t.fTel + ' : ' + v('fTel'), t.fNb + ' : ' + v('fNb'), t.fCh + ' : ' + v('fCh'),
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
