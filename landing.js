/* Massar 2027 : landing globale. Textes FR / AR, WhatsApp, animations légères. */
(function () {
  document.documentElement.classList.add('js');

  var WA = '213660447167'; // numéro principal (choix de Sedik, 29/11/2026)

  var T = {
    fr: {
      _title: 'Massar | Études, travail en Europe, voyages et Omra à Alger et Fouka',
      _wa: 'Bonjour Massar, je souhaite des informations pour mon projet. (site)',
      navEtudes: 'Études', navTravail: 'Travail en Europe', navVoyages: 'Voyages', navOmra: 'Omra', navContact: 'Contact',
      langBtn: 'عربي',
      pill: 'Agence de voyage agréée · 3 ans d’expérience',
      h1a: 'Votre projet à l’étranger,', h1b: 'de A à Z.',
      heroSub: 'Études, travail en Europe, voyages, billetterie et Omra. Un seul interlocuteur, un contrat écrit.',
      ctaStart: 'Commencer mon projet', ctaWa: 'WhatsApp direct',
      univKicker: 'Nos univers', univH1: 'Quatre univers,', univH2: 'une seule agence.',
      univSub: 'Choisissez votre projet, un conseiller vous accompagne du premier message jusqu’au départ.',
      u1k: '01 · Études', u1t: 'Études à l’étranger', u1d: 'Licence et master dans 7 pays, année prépa si besoin.',
      u2k: '02 · Travail', u2t: 'Travail en Europe', u2d: 'Dossier, traductions, rendez-vous et préparation au visa.',
      u3k: '03 · Voyages', u3t: 'Voyages & billetterie', u3d: 'Voyages organisés, billets d’avion et de bateau, visas touristiques.',
      u4k: '04 · Omra', u4t: 'Omra', u4d: 'Départs réguliers, hôtels proches du Haram, accompagnement complet.',
      confKicker: 'Pourquoi nous', confH1: 'Une agence,', confH2: 'un engagement.',
      confSub: 'Études, Omra, voyages : chaque départ commence à Alger-Centre ou à Fouka.',
      c0t: 'Agence de voyage agréée', c0d: 'Une agence officielle, avec 3 ans d’expérience sur le terrain.',
      c1t: 'Contrat écrit avant tout paiement', c1d: 'Signé à l’agence, il détaille ce que comprend notre accompagnement.',
      c2t: 'Deux bureaux, Alger-Centre et Fouka', c2d: 'Venez nous rencontrer, poser vos questions et signer sur place.',
      c3t: 'Un conseiller dédié', c3d: 'Le même interlocuteur du premier message jusqu’au départ.',
      stepsKicker: 'Méthode', stepsH1: 'Comment', stepsH2: 'ça marche.',
      etape1: 'Étape 01', etape2: 'Étape 02', etape3: 'Étape 03', etape4: 'Étape 04',
      s1t: 'Consultation gratuite', s1d: 'Sur WhatsApp ou à l’agence : on fait le point sur votre projet, votre profil et votre budget.',
      s2t: 'Proposition claire', s2d: 'Les étapes, les documents à préparer et le calendrier, par écrit.',
      s3t: 'Contrat signé à l’agence', s3d: 'Aucun paiement en ligne : tout se signe en face à face, à Alger-Centre ou à Fouka.',
      s4t: 'Accompagnement jusqu’au départ', s4d: 'Dossier, rendez-vous, billets : on avance avec vous à chaque étape.',
      faqKicker: 'Questions fréquentes', faqH1: 'Vos questions,', faqH2: 'nos réponses.',
      q1: 'Comment se passe le premier rendez-vous ?',
      a1: 'Écrivez-nous sur WhatsApp ou passez à l’agence. Un conseiller étudie votre projet gratuitement et sans engagement, puis vous propose la solution la plus adaptée.',
      q2: 'Pourquoi un contrat écrit ?',
      a2: 'Pour que tout soit clair dès le départ : avant tout paiement, le contrat précise ce que nous faisons pour vous et ce qui reste à votre charge.',
      q3: 'Dans quels pays peut-on étudier avec vous ?',
      a3: 'Roumanie, Espagne, Italie, Tchéquie, Bulgarie, Hongrie et Chine, en licence ou en master, avec une année prépa de langue si besoin. Le pays se choisit selon votre profil, la langue et votre budget.',
      q4: 'Où se trouve l’agence ?',
      a4: 'Nous avons deux bureaux : 8 place Emir Abdelkader, à Alger-Centre, et Cité Ali Ammari, à Fouka (wilaya de Tipaza). Écrivez-nous sur WhatsApp pour fixer un rendez-vous.',
      ctaKicker: 'Contact', ctaH1: 'Parlons de', ctaH2: 'votre projet.',
      ctaTxt: 'Un conseiller vous répond sur WhatsApp, ou vous reçoit à Alger-Centre ou à Fouka.',
      ctaWaBtn: 'Écrire sur WhatsApp', ctaMapAlger: '8 place Emir Abdelkader, Alger-Centre · Voir sur la carte', ctaMap: 'Cité Ali Ammari, Fouka · Voir sur la carte',
      footTag: 'Agence de voyage agréée. Bureaux à Alger-Centre et à Fouka (Tipaza).', footUniv: 'Nos univers', footFollow: 'Suivez-nous',
      rights: 'Tous droits réservés.', devisFlot: 'Devis gratuit',
      _waDevis: 'Bonjour Massar, je souhaite un devis gratuit. (site)'
    },
    ar: {
      _title: 'مسار | الدراسة والعمل في أوروبا والأسفار والعمرة، الجزائر الوسطى وفوكة',
      _wa: 'السلام عليكم، أريد معلومات عن مشروعي. (الموقع)',
      navEtudes: 'الدراسة', navTravail: 'العمل في أوروبا', navVoyages: 'الأسفار', navOmra: 'العمرة', navContact: 'اتصل بنا',
      langBtn: 'Français',
      pill: 'وكالة أسفار معتمدة · 3 سنوات من الخبرة',
      h1a: 'مشروعك في الخارج،', h1b: 'من الألف إلى الياء.',
      heroSub: 'الدراسة، والعمل في أوروبا، والأسفار، والتذاكر، والعمرة. محاور واحد وعقد مكتوب.',
      ctaStart: 'ابدأ مشروعك', ctaWa: 'واتساب مباشرة',
      univKicker: 'مجالاتنا', univH1: 'أربعة مجالات،', univH2: 'ووكالة واحدة.',
      univSub: 'اختر مشروعك، ويرافقك مستشار من أول رسالة حتى يوم السفر.',
      u1k: '01 · الدراسة', u1t: 'الدراسة في الخارج', u1d: 'ليسانس وماستر في 7 دول، مع سنة تحضيرية عند الحاجة.',
      u2k: '02 · العمل', u2t: 'العمل في أوروبا', u2d: 'الملف والترجمة والمواعيد والتحضير للتأشيرة.',
      u3k: '03 · الأسفار', u3t: 'الأسفار والتذاكر', u3d: 'رحلات منظمة، وتذاكر الطائرة والباخرة، وتأشيرات سياحية.',
      u4k: '04 · العمرة', u4t: 'العمرة', u4d: 'رحلات منتظمة، وفنادق قريبة من الحرم، ومرافقة كاملة.',
      confKicker: 'لماذا نحن', confH1: 'وكالة واحدة،', confH2: 'والتزام واحد.',
      confSub: 'الدراسة والعمرة والأسفار: كل رحلة تبدأ من الجزائر الوسطى أو فوكة.',
      c0t: 'وكالة أسفار معتمدة', c0d: 'وكالة رسمية، بخبرة 3 سنوات في الميدان.',
      c1t: 'عقد مكتوب قبل أي دفع', c1d: 'يوقَّع في الوكالة، ويوضّح كل ما تشمله مرافقتنا.',
      c2t: 'مكتبان، في الجزائر الوسطى وفوكة', c2d: 'زورونا لطرح أسئلتكم والتوقيع في عين المكان.',
      c3t: 'مستشار خاص بك', c3d: 'المحاور نفسه من أول رسالة حتى يوم السفر.',
      stepsKicker: 'طريقتنا', stepsH1: 'كيف', stepsH2: 'نعمل؟',
      etape1: 'المرحلة 01', etape2: 'المرحلة 02', etape3: 'المرحلة 03', etape4: 'المرحلة 04',
      s1t: 'استشارة مجانية', s1d: 'عبر واتساب أو في الوكالة: ندرس مشروعك وملفك وميزانيتك.',
      s2t: 'عرض واضح', s2d: 'المراحل والوثائق المطلوبة والرزنامة، كلها مكتوبة.',
      s3t: 'عقد يوقَّع في الوكالة', s3d: 'لا دفع عبر الإنترنت: كل شيء يوقَّع وجهًا لوجه في الجزائر الوسطى أو فوكة.',
      s4t: 'مرافقة حتى السفر', s4d: 'الملف والمواعيد والتذاكر: نتقدم معك في كل مرحلة.',
      faqKicker: 'أسئلة شائعة', faqH1: 'أسئلتكم،', faqH2: 'وأجوبتنا.',
      q1: 'كيف يجري الموعد الأول؟',
      a1: 'راسلونا عبر واتساب أو زورونا في الوكالة. يدرس المستشار مشروعكم مجانًا ودون أي التزام، ثم يقترح عليكم الحل الأنسب.',
      q2: 'لماذا عقد مكتوب؟',
      a2: 'ليكون كل شيء واضحًا منذ البداية: قبل أي دفع، يحدد العقد ما نقوم به من أجلكم وما يبقى على عاتقكم.',
      q3: 'في أي دول يمكن الدراسة معكم؟',
      a3: 'رومانيا وإسبانيا وإيطاليا والتشيك وبلغاريا والمجر والصين، في الليسانس أو الماستر، مع سنة تحضيرية للغة عند الحاجة. نختار البلد حسب ملفك واللغة وميزانيتك.',
      q4: 'أين تقع الوكالة؟',
      a4: 'لدينا مكتبان: 8 ساحة الأمير عبد القادر بالجزائر الوسطى، وحي علي عمّاري بفوكة (ولاية تيبازة). راسلونا عبر واتساب لتحديد موعد.',
      ctaKicker: 'اتصل بنا', ctaH1: 'لنتحدث عن', ctaH2: 'مشروعك.',
      ctaTxt: 'يجيبك مستشار عبر واتساب، أو يستقبلك في مكتبنا بالجزائر الوسطى أو بفوكة.',
      ctaWaBtn: 'راسلنا عبر واتساب', ctaMapAlger: '8 ساحة الأمير عبد القادر، الجزائر الوسطى · عرض على الخريطة', ctaMap: 'حي علي عمّاري، فوكة · عرض على الخريطة',
      footTag: 'وكالة أسفار معتمدة. مكتبانا في الجزائر الوسطى وفوكة (تيبازة).', footUniv: 'مجالاتنا', footFollow: 'تابعونا',
      rights: 'جميع الحقوق محفوظة.', devisFlot: 'عرض سعر مجاني',
      _waDevis: 'السلام عليكم، أريد عرض سعر مجاني. (الموقع)'
    }
  };

  function lire() { try { return localStorage.getItem('massar-langue'); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem('massar-langue', v); } catch (e) {} }

  function appliquer(lang) {
    var t = T[lang] || T.fr;
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t._title;
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var v = t[el.getAttribute('data-t')];
      if (v !== undefined) el.textContent = v;
    });
    var lien = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t._wa);
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = lien; a.target = '_blank'; a.rel = 'noopener';
    });
    document.getElementById('devisFlot').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t._waDevis);
  }

  var langue = lire() || (/^ar/i.test(navigator.language || '') ? 'ar' : 'fr');
  appliquer(langue);
  document.getElementById('btnLangue').addEventListener('click', function () {
    langue = langue === 'ar' ? 'fr' : 'ar';
    ecrire(langue); appliquer(langue);
  });

  var an = document.getElementById('annee');
  if (an) an.textContent = new Date().getFullYear();

  // En-tête opaque et bouton WhatsApp flottant après le haut de page
  var entete = document.getElementById('entete');
  var flottant = document.getElementById('devisFlot');
  function auDefilement() {
    var y = window.scrollY;
    entete.classList.toggle('colle', y > 30);
    flottant.classList.toggle('visible', y > window.innerHeight * 0.7);
  }
  window.addEventListener('scroll', auDefilement, { passive: true });
  auDefilement();

  // Vidéo : remplacée par la photo si l'appareil demande moins d'animations ou d'économiser les données
  var video = document.querySelector('.hero-video');
  var economie = navigator.connection && navigator.connection.saveData;
  if (video && (economie || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    video.removeAttribute('autoplay'); video.pause();
    video.querySelectorAll('source').forEach(function (s) { s.remove(); });
    video.load();
  }

  // Apparition douce au défilement
  var elems = document.querySelectorAll('.revele');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    elems.forEach(function (el) { io.observe(el); });
  } else {
    elems.forEach(function (el) { el.classList.add('vu'); });
  }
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
