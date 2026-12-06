import { Language } from '../types';

export interface TutorialStepContent {
  title: string;
  description: string;
  tip?: string;
}

export interface TutorialTranslations {
  helpButton: string;
  chooseLangTitle: string;
  chooseLangSubtitle: string;
  startTutorial: string;
  skipTutorial: string;
  next: string;
  prev: string;
  finish: string;
  steps: TutorialStepContent[];
}

export const TUTORIAL_TRANSLATIONS: Record<Language, TutorialTranslations> = {
  it: {
    helpButton: 'Guida',
    chooseLangTitle: 'Benvenuto all’Oratorio di Camerlata',
    chooseLangSubtitle: 'Scegli la tua lingua per iniziare. Potrai cambiarla in qualsiasi momento dal menu in alto.',
    startTutorial: 'Inizia la guida',
    skipTutorial: 'Salta',
    next: 'Avanti',
    prev: 'Indietro',
    finish: 'Ho capito, iniziamo!',
    steps: [
      {
        title: 'Esplora Giorno, Settimana e Mese',
        description:
          'Usa le schede Giorno, Settimana e Mese (in alto su PC, nella barra in basso su telefono) per vedere quando gli spazi dell’oratorio sono occupati o liberi.',
        tip: 'Premi "Vai a Oggi" in qualsiasi momento per tornare subito alla giornata odierna.',
      },
      {
        title: 'Stato degli spazi e filtri rapidi',
        description:
          'Nella vista Giorno vedi subito quali spazi (Sala d’ingresso, Salone Grande, Cucina, Aula Studio, Campo / Parcheggio) sono liberi o occupati. Tocca uno spazio o usa la barra di ricerca per filtrare.',
      },
      {
        title: 'Dettagli completi di ogni attività',
        description:
          'Tocca o clicca qualsiasi attività nel calendario per aprire la scheda completa con orari, spazi usati, note, Referente del gruppo e l’Operatore che l’ha inserita.',
      },
      {
        title: 'Area Operatori (per chi gestisce)',
        description:
          'Solo gli operatori autorizzati possono aggiungere, modificare o ripetere attività nel tempo. Clicca "Area Operatori", inserisci il tuo nome e il codice PIN per sbloccare le modifiche.',
      },
      {
        title: 'Sempre con te, in 8 lingue',
        description:
          'Puoi cambiare lingua in ogni momento dal menu con la bandierina in alto. Su telefono puoi anche aggiungere questa pagina alla schermata Home per usarla come una vera App!',
      },
    ],
  },

  en: {
    helpButton: 'Guide',
    chooseLangTitle: 'Welcome to Oratorio di Camerlata',
    chooseLangSubtitle: 'Choose your language to begin. You can change it anytime from the top menu.',
    startTutorial: 'Start guide',
    skipTutorial: 'Skip',
    next: 'Next',
    prev: 'Back',
    finish: 'Got it, let’s start!',
    steps: [
      {
        title: 'Explore Day, Week, and Month',
        description:
          'Use the Day, Week, and Month tabs (at the top on PC, in the bottom bar on mobile) to see when the oratorio spaces are booked or free.',
        tip: 'Tap "Go to Today" anytime to jump straight back to today.',
      },
      {
        title: 'Space status and quick filters',
        description:
          'In Day view you can immediately see which spaces (Entrance Hall, Main Hall, Kitchen, Study Room, Field / Parking) are free or booked. Tap a space or use the search bar to filter.',
      },
      {
        title: 'Full details for every activity',
        description:
          'Tap or click any activity on the calendar to view its times, booked spaces, notes, group Contact person, and the Operator who added it.',
      },
      {
        title: 'Operator Area (for organizers)',
        description:
          'Only authorized operators can add, edit, or schedule recurring bookings. Click "Operator Access", enter your name and PIN code to unlock editing.',
      },
      {
        title: 'Always with you, in 8 languages',
        description:
          'Switch languages anytime from the flag dropdown at the top. On mobile, you can also add this site to your Home screen to use it like an App!',
      },
    ],
  },

  fr: {
    helpButton: 'Guide',
    chooseLangTitle: 'Bienvenue à l’Oratorio di Camerlata',
    chooseLangSubtitle: 'Choisissez votre langue pour commencer. Vous pourrez la changer à tout moment depuis le menu en haut.',
    startTutorial: 'Démarrer le guide',
    skipTutorial: 'Passer',
    next: 'Suivant',
    prev: 'Précédent',
    finish: 'C’est compris, allons-y !',
    steps: [
      {
        title: 'Explorer Jour, Semaine et Mois',
        description:
          'Utilisez les onglets Jour, Semaine et Mois (en haut sur PC, dans la barre du bas sur mobile) pour voir quand les espaces sont occupés ou libres.',
        tip: 'Appuyez sur "Aller à Aujourd’hui" à tout moment pour revenir au jour actuel.',
      },
      {
        title: 'État des espaces et filtres rapides',
        description:
          'En vue Jour, voyez immédiatement quels espaces (Hall d’entrée, Grande Salle, Cuisine, Salle d’Étude, Terrain / Parking) sont libres ou occupés. Touchez un espace pour filtrer.',
      },
      {
        title: 'Détails complets de chaque activité',
        description:
          'Touchez ou cliquez sur une activité pour voir les horaires, les espaces utilisés, les notes, le Référent du groupe et l’Opérateur qui l’a ajoutée.',
      },
      {
        title: 'Espace Opérateurs (pour les responsables)',
        description:
          'Seuls les opérateurs autorisés peuvent ajouter, modifier ou répéter des présences. Cliquez sur "Espace Opérateurs", entrez votre nom et le code PIN.',
      },
      {
        title: 'Toujours avec vous, en 8 langues',
        description:
          'Changez de langue à tout moment via le menu avec les drapeaux. Sur mobile, ajoutez cette page à l’écran d’accueil pour l’utiliser comme une App !',
      },
    ],
  },

  es: {
    helpButton: 'Guía',
    chooseLangTitle: 'Bienvenido al Oratorio di Camerlata',
    chooseLangSubtitle: 'Elige tu idioma para empezar. Podrás cambiarlo en cualquier momento desde el menú superior.',
    startTutorial: 'Iniciar guía',
    skipTutorial: 'Saltar',
    next: 'Siguiente',
    prev: 'Atrás',
    finish: '¡Entendido, empecemos!',
    steps: [
      {
        title: 'Explora Día, Semana y Mes',
        description:
          'Usa las pestañas Día, Semana y Mes (arriba en PC, en la barra inferior en móvil) para ver cuándo están ocupados o libres los espacios.',
        tip: 'Pulsa "Ir a Hoy" en cualquier momento para volver al día actual.',
      },
      {
        title: 'Estado de los espacios y filtros',
        description:
          'En la vista Día ves al instante qué espacios (Sala de Entrada, Salón Grande, Cocina, Aula de Estudio, Campo / Aparcamiento) están libres u ocupados. Toca uno para filtrar.',
      },
      {
        title: 'Detalles completos de cada actividad',
        description:
          'Toca cualquier actividad del calendario para ver horarios, espacios, notas, el Responsable del grupo y el Operador que la registró.',
      },
      {
        title: 'Área Operadores (para organizadores)',
        description:
          'Solo los operadores autorizados pueden añadir, editar o repetir reservas. Pulsa "Área Operadores", escribe tu nombre y el código PIN.',
      },
      {
        title: 'Siempre contigo, en 8 idiomas',
        description:
          'Puedes cambiar de idioma en cualquier momento desde el menú con banderas. En el móvil también puedes añadirla a tu pantalla de inicio como una App.',
      },
    ],
  },

  fil: {
    helpButton: 'Gabay',
    chooseLangTitle: 'Maligayang pagdating sa Oratorio di Camerlata',
    chooseLangSubtitle: 'Piliin ang iyong wika upang magsimula. Maaari mo itong palitan anumang oras sa menu sa itaas.',
    startTutorial: 'Simulan ang gabay',
    skipTutorial: 'Laktawan',
    next: 'Susunod',
    prev: 'Bumalik',
    finish: 'Naintindihan, simulan na!',
    steps: [
      {
        title: 'Tingnan ang Araw, Linggo, at Buwan',
        description:
          'Gamitin ang mga tab na Araw, Linggo, at Buwan (sa itaas sa PC, sa ibabang bar sa telepono) upang makita kung kailan gamit o bakante ang mga espasyo.',
        tip: 'Pindutin ang "Pumunta sa Ngayon" anumang oras upang bumalik sa kasalukuyang araw.',
      },
      {
        title: 'Kalagayan ng mga espasyo at filter',
        description:
          'Sa view ng Araw, makikita agad kung aling espasyo (Bulwagang Pasukan, Malaking Bulwagan, Kusina, Silid-Aralan, Palaruan / Paradahan) ang bakante o may gumagamit.',
      },
      {
        title: 'Buong detalye ng bawat aktibidad',
        description:
          'Pindutin ang anumang aktibidad sa kalendaryo upang makita ang oras, mga espasyo, tala, Tagapag-ugnay ng grupo, at ang Operator na naglagay nito.',
      },
      {
        title: 'Lugar ng Operator (para sa mga namamahala)',
        description:
          'Mga awtorisadong operator lamang ang maaaring magdagdag o mag-edit. Pindutin ang "Lugar ng Operator", ilagay ang iyong pangalan at PIN code.',
      },
      {
        title: 'Laging kasama, sa 8 wika',
        description:
          'Maaari kang magpalit ng wika anumang oras gamit ang mga watawat sa itaas. Sa telepono, maaari mo ring idagdag ito sa Home screen bilang App!',
      },
    ],
  },

  si: {
    helpButton: 'මගපෙන්වීම',
    chooseLangTitle: 'Oratorio di Camerlata වෙත සාදරයෙන් පිළිගනිමු',
    chooseLangSubtitle: 'ආරම්භ කිරීමට ඔබේ භාෂාව තෝරන්න. ඉහළ මෙනුවෙන් ඕනෑම වේලාවක එය වෙනස් කළ හැකිය.',
    startTutorial: 'මගපෙන්වීම අරඹන්න',
    skipTutorial: 'මඟ හරින්න',
    next: 'ඊළඟ',
    prev: 'ආපසු',
    finish: 'පැහැදිලියි, පටන් ගමු!',
    steps: [
      {
        title: 'දිනය, සතිය සහ මාසය බලන්න',
        description:
          'ස්ථාන නිදහස්ද නැතහොත් වෙන්කර ඇත්දැයි බැලීමට දිනය, සතිය සහ මාසය (පරිගණකයේ ඉහළින්, ජංගම දුරකථනයේ පහළින්) භාවිතා කරන්න.',
        tip: 'වහාම අද දිනයට යාමට "අද දිනට යන්න" ඔබන්න.',
      },
      {
        title: 'ස්ථානවල තත්ත්වය සහ පෙරහන්',
        description:
          'දින දසුනේදී කුමන ස්ථාන (පිවිසුම් ශාලාව, මහා ශාලාව, මුළුතැන්ගෙය, අධ්‍යයන කාමරය, ක්‍රීඩාංගණය) නිදහස්ද යන්න වහාම පෙනේ.',
      },
      {
        title: 'සෑම ක්‍රියාකාරකමකම සම්පූර්ණ විස්තර',
        description:
          'වේලාවන්, ස්ථාන, සටහන්, කණ්ඩායම් සම්බන්ධීකාරක සහ එය ඇතුළත් කළ ක්‍රියාකරු බැලීමට ඕනෑම ක්‍රියාකාරකමක් මත තට්ටු කරන්න.',
      },
      {
        title: 'ක්‍රියාකරු අංශය (සංවිධායකයින් සඳහා)',
        description:
          'වෙන්කිරීම් එක් කිරීමට හෝ වෙනස් කිරීමට බලයලත් ක්‍රියාකරුවන්ට පමණක් හැකිය. "ක්‍රියාකරු පිවිසුම" ඔබා ඔබේ නම සහ PIN කේතය ඇතුළත් කරන්න.',
      },
      {
        title: 'භාෂා 8 කින්, සැමවිටම ඔබ සමඟ',
        description:
          'ඉහළ ඇති කොඩි මෙනුවෙන් ඕනෑම වේලාවක භාෂාව වෙනස් කරන්න. දුරකථනයේ Home තිරයට මෙය App එකක් ලෙස එක් කළ හැකිය!',
      },
    ],
  },

  tr: {
    helpButton: 'Rehber',
    chooseLangTitle: 'Oratorio di Camerlata’ya Hoş Geldiniz',
    chooseLangSubtitle: 'Başlamak için dilinizi seçin. Üst menüden istediğiniz zaman değiştirebilirsiniz.',
    startTutorial: 'Rehberi başlat',
    skipTutorial: 'Atla',
    next: 'İleri',
    prev: 'Geri',
    finish: 'Anladım, başlayalım!',
    steps: [
      {
        title: 'Gün, Hafta ve Ay Görünümleri',
        description:
          'Alanların ne zaman dolu veya boş olduğunu görmek için Gün, Hafta ve Ay sekmelerini (PC’de üstte, mobilde alt çubukta) kullanın.',
        tip: 'Bugüne dönmek için istediğiniz zaman "Bugüne Git" düğmesine dokunun.',
      },
      {
        title: 'Alan durumu ve hızlı filtreler',
        description:
          'Gün görünümünde hangi alanların (Giriş Salonu, Büyük Salon, Mutfak, Çalışma Salonu, Saha / Otopark) boş veya dolu olduğunu hemen görürsünüz.',
      },
      {
        title: 'Her etkinliğin tüm ayrıntıları',
        description:
          'Saatleri, kullanılan alanları, notları, grup Sorumlusunu ve kaydı ekleyen Operatörü görmek için herhangi bir etkinliğe dokunun.',
      },
      {
        title: 'Operatör Alanı (yöneticiler için)',
        description:
          'Yalnızca yetkili operatörler kayıt ekleyebilir veya düzenleyebilir. "Operatör Girişi"ne tıklayıp adınızı ve PIN kodunu girin.',
      },
      {
        title: '8 dilde her zaman yanınızda',
        description:
          'Üstteki bayrak menüsünden dili istediğiniz zaman değiştirebilirsiniz. Telefonda bu sayfayı Ana Ekrana ekleyerek App gibi kullanabilirsiniz!',
      },
    ],
  },

  ar: {
    helpButton: 'دليل',
    chooseLangTitle: 'مرحباً بكم في أوراتوريو كاميرلاتا',
    chooseLangSubtitle: 'اختر لغتك للبدء. يمكنك تغييرها في أي وقت من القائمة العلوية.',
    startTutorial: 'ابدأ الدليل',
    skipTutorial: 'تخطي',
    next: 'التالي',
    prev: 'السابق',
    finish: 'فهمت، لنبدأ!',
    steps: [
      {
        title: 'استكشف اليوم والأسبوع والشهر',
        description:
          'استخدم تبويبات اليوم والأسبوع والشهر (في الأعلى على الكمبيوتر، وفي الشريط السفلي على الهاتف) لمعرفة أوقات حجز القاعات.',
        tip: 'اضغط على "الذهاب إلى اليوم" في أي وقت للعودة إلى تاريخ اليوم.',
      },
      {
        title: 'حالة الأماكن والتصفية السريعة',
        description:
          'في عرض اليوم ترى فوراً الأماكن المتاحة أو المحجوزة (قاعة المدخل، القاعة الكبرى، المطبخ، قاعة الدراسة، الملعب). اضغط على أي مكان للتصفية.',
      },
      {
        title: 'تفاصيل كاملة لكل نشاط',
        description:
          'اضغط على أي نشاط في التقويم لعرض الأوقات والأماكن والملاحظات ومسؤول المجموعة والمشرف الذي أضاف الحجز.',
      },
      {
        title: 'منطقة المشرفين (للمسؤولين)',
        description:
          'يمكن للمشرفين المصرح لهم فقط إضافة أو تعديل الحجوزات. اضغط على "دخول المشرفين" وأدخل اسمك ورمز PIN.',
      },
      {
        title: 'دائماً معك بـ 8 لغات',
        description:
          'يمكنك تغيير اللغة في أي وقت من قائمة الأعلام في الأعلى. وعلى الهاتف يمكنك إضافته إلى الشاشة الرئيسية كتطبيق!',
      },
    ],
  },
};
