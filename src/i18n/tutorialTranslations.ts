import { Language } from '../types';

export type TourTargetId =
  | 'status-strip'
  | 'today-btn'
  | 'filters'
  | 'calendar-area'
  | 'views'
  | 'operator-btn'
  | 'lang-btn';

export interface TutorialStepContent {
  target: TourTargetId;
  title: string;
  description: string;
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
    chooseLangTitle: 'Ti diamo il benvenuto all’Oratorio di Camerlata',
    chooseLangSubtitle: 'Scegli la tua lingua per iniziare. Potrai cambiarla in qualsiasi momento dal menu in alto.',
    startTutorial: 'Inizia la guida',
    skipTutorial: 'Salta',
    next: 'Avanti',
    prev: 'Indietro',
    finish: 'Fine guida',
    steps: [
      {
        target: 'status-strip',
        title: 'Riquadro Stato Spazi',
        description:
          'Qui vedi subito tutti e 5 gli spazi dell’oratorio (Sala d’ingresso, Salone Grande, Cucina, Aula Studio, Campo/Parcheggio) e se sono liberi o occupati nel giorno selezionato. Tocca uno spazio per filtrare!',
      },
      {
        target: 'today-btn',
        title: 'Navigazione e tasto "Vai a Oggi"',
        description:
          'Usa le frecce per scorrere i giorni, le settimane o i mesi. Con il tasto "Vai a Oggi" torni subito alla giornata di oggi.',
      },
      {
        target: 'filters',
        title: 'Ricerca e Filtri rapidi',
        description:
          'Cerca velocemente un gruppo o un’attività per nome, oppure filtra il calendario scegliendo un singolo spazio o un singolo gruppo.',
      },
      {
        target: 'calendar-area',
        title: 'Calendario e Dettagli attività',
        description:
          'Qui vedi gli orari esatti di occupazione di ogni spazio. Tocca qualsiasi attività per leggere note, Referente del gruppo e l’Operatore che l’ha inserita.',
      },
      {
        target: 'views',
        title: 'Viste Giorno, Settimana e Mese',
        description:
          'Cambia visualizzazione tra Giorno, Settimana e Mese (in alto su PC, nella barra in basso su telefono) per avere la panoramica che preferisci.',
      },
      {
        target: 'operator-btn',
        title: 'Accesso Area Operatori',
        description:
          'Solo gli operatori autorizzati possono aggiungere, modificare o ripetere presenze: accedendo qui con il proprio nome e codice PIN si sbloccano le modifiche.',
      },
      {
        target: 'lang-btn',
        title: 'Cambio Lingua e Guida',
        description:
          'Da qui puoi cambiare lingua in qualsiasi momento tra le 8 disponibili, oppure riaprire questa guida con il tasto "Guida".',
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
    finish: 'Finish guide',
    steps: [
      {
        target: 'status-strip',
        title: 'Space Status Box',
        description:
          'Here you immediately see all 5 oratorio spaces (Entrance Hall, Main Hall, Kitchen, Study Room, Field/Parking) and whether they are free or booked on the selected day. Tap a space to filter!',
      },
      {
        target: 'today-btn',
        title: 'Navigation & "Go to Today"',
        description:
          'Use the arrows to move across days, weeks, or months. Tap "Go to Today" anytime to jump straight back to today.',
      },
      {
        target: 'filters',
        title: 'Search & Quick Filters',
        description:
          'Quickly search for a group or activity by name, or filter the calendar by a specific space or group.',
      },
      {
        target: 'calendar-area',
        title: 'Calendar & Activity Details',
        description:
          'Here you see exact booking times for each space. Tap any activity to read notes, group Contact person, and the Operator who added it.',
      },
      {
        target: 'views',
        title: 'Day, Week, and Month Views',
        description:
          'Switch between Day, Week, and Month views (top bar on PC, bottom bar on mobile) for the overview you prefer.',
      },
      {
        target: 'operator-btn',
        title: 'Operator Access',
        description:
          'Only authorized operators can add, edit, or schedule recurring bookings: sign in here with your name and PIN code to unlock editing.',
      },
      {
        target: 'lang-btn',
        title: 'Language Switcher & Guide',
        description:
          'Switch languages anytime between the 8 available languages, or reopen this guide using the "Guide" button.',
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
    finish: 'Terminer',
    steps: [
      {
        target: 'status-strip',
        title: 'Cadre État des Espaces',
        description:
          'Ici, vous voyez immédiatement les 5 espaces (Hall d’entrée, Grande Salle, Cuisine, Salle d’Étude, Terrain/Parking) et s’ils sont libres ou occupés ce jour-là. Touchez un espace pour filtrer !',
      },
      {
        target: 'today-btn',
        title: 'Navigation et "Aller à Aujourd’hui"',
        description:
          'Utilisez les flèches pour parcourir les jours, semaines ou mois. Avec "Aller à Aujourd’hui", vous revenez immédiatement à la date du jour.',
      },
      {
        target: 'filters',
        title: 'Recherche et Filtres rapides',
        description:
          'Recherchez un groupe ou une activité par nom, ou filtrez le calendrier par espace ou par groupe.',
      },
      {
        target: 'calendar-area',
        title: 'Calendrier et Détails',
        description:
          'Consultez les horaires exacts de chaque espace. Touchez une activité pour voir les notes, le Référent du groupe et l’Opérateur qui l’a ajoutée.',
      },
      {
        target: 'views',
        title: 'Vues Jour, Semaine et Mois',
        description:
          'Passez entre les vues Jour, Semaine et Mois (en haut sur PC, en bas sur mobile) selon vos besoins.',
      },
      {
        target: 'operator-btn',
        title: 'Accès Espace Opérateurs',
        description:
          'Seuls les opérateurs autorisés peuvent ajouter ou modifier des présences : connectez-vous ici avec votre nom et code PIN.',
      },
      {
        target: 'lang-btn',
        title: 'Langue et Guide',
        description:
          'Changez de langue à tout moment parmi les 8 disponibles, ou rouvrez ce guide avec le bouton "Guide".',
      },
    ],
  },

  es: {
    helpButton: 'Guía',
    chooseLangTitle: 'Te damos la bienvenida al Oratorio di Camerlata',
    chooseLangSubtitle: 'Elige tu idioma para empezar. Podrás cambiarlo en cualquier momento desde el menú superior.',
    startTutorial: 'Iniciar guía',
    skipTutorial: 'Saltar',
    next: 'Siguiente',
    prev: 'Atrás',
    finish: 'Finalizar',
    steps: [
      {
        target: 'status-strip',
        title: 'Cuadro Estado de Espacios',
        description:
          'Aquí ves al instante los 5 espacios del oratorio y si están libres u ocupados en el día seleccionado. ¡Toca un espacio para filtrar!',
      },
      {
        target: 'today-btn',
        title: 'Navegación e "Ir a Hoy"',
        description:
          'Usa las flechas para avanzar o retroceder días, semanas o meses. Con "Ir a Hoy" vuelves enseguida a la fecha actual.',
      },
      {
        target: 'filters',
        title: 'Búsqueda y Filtros rápidos',
        description:
          'Busca un grupo o actividad por nombre, o filtra el calendario por un espacio o grupo concreto.',
      },
      {
        target: 'calendar-area',
        title: 'Calendario y Detalles',
        description:
          'Aquí ves los horarios exactos de ocupación. Toca cualquier actividad para ver notas, Responsable del grupo y Operador que la registró.',
      },
      {
        target: 'views',
        title: 'Vistas Día, Semana y Mes',
        description:
          'Cambia entre Día, Semana y Mes (arriba en PC, abajo en móvil) para ver la vista que prefieras.',
      },
      {
        target: 'operator-btn',
        title: 'Acceso Área Operadores',
        description:
          'Solo los operadores autorizados pueden añadir o editar reservas: entra aquí con tu nombre y código PIN.',
      },
      {
        target: 'lang-btn',
        title: 'Idioma y Guía',
        description:
          'Cambia de idioma en cualquier momento entre los 8 disponibles, o vuelve a abrir esta guía con el botón "Guía".',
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
    finish: 'Tapusin',
    steps: [
      {
        target: 'status-strip',
        title: 'Kahon ng Kalagayan ng Espasyo',
        description:
          'Dito makikita agad ang lahat ng 5 espasyo ng oratorio at kung bakante o may gumagamit sa napiling araw. Pindutin ang isang espasyo para i-filter!',
      },
      {
        target: 'today-btn',
        title: 'Paglipat at "Pumunta sa Ngayon"',
        description:
          'Gamitin ang mga arrow para lumipat ng araw, linggo, o buwan. Pindutin ang "Pumunta sa Ngayon" upang bumalik agad sa kasalukuyang araw.',
      },
      {
        target: 'filters',
        title: 'Paghahanap at Mabilisang Filter',
        description:
          'Maghanap ng grupo o aktibidad sa pangalan, o i-filter ang kalendaryo ayon sa espasyo o grupo.',
      },
      {
        target: 'calendar-area',
        title: 'Kalendaryo at Detalye',
        description:
          'Makikita rito ang eksaktong oras ng bawat espasyo. Pindutin ang anumang aktibidad para makita ang tala, Tagapag-ugnay, at ang Operator na naglagay nito.',
      },
      {
        target: 'views',
        title: 'Mga View na Araw, Linggo, at Buwan',
        description:
          'Lumipat sa pagitan ng Araw, Linggo, at Buwan (sa itaas sa PC, sa ibaba sa telepono) ayon sa gusto mong tingnan.',
      },
      {
        target: 'operator-btn',
        title: 'Pagpasok ng Operator',
        description:
          'Mga awtorisadong operator lamang ang maaaring magdagdag o mag-edit: pumasok dito gamit ang iyong pangalan at PIN.',
      },
      {
        target: 'lang-btn',
        title: 'Wika at Gabay',
        description:
          'Magpalit ng wika anumang oras mula sa 8 wika, o buksan muli ang gabay gamit ang pindutang "Gabay".',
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
    finish: 'අවසන් කරන්න',
    steps: [
      {
        target: 'status-strip',
        title: 'ස්ථානවල තත්ත්ව පුවරුව',
        description:
          'මෙහිදී ස්ථාන 5 ම නිදහස්ද නැතහොත් වෙන්කර ඇත්දැයි වහාම පෙනේ. පෙරහන් කිරීමට ස්ථානයක් මත තට්ටු කරන්න!',
      },
      {
        target: 'today-btn',
        title: 'සංචාලනය සහ "අද දිනට යන්න"',
        description:
          'දින, සති හෝ මාස මාරු කිරීමට ඊතල භාවිතා කරන්න. අද දිනයට වහාම යාමට "අද දිනට යන්න" ඔබන්න.',
      },
      {
        target: 'filters',
        title: 'සෙවීම සහ පෙරහන්',
        description:
          'නම අනුව කණ්ඩායමක් හෝ ක්‍රියාකාරකමක් සොයන්න, නැතහොත් ස්ථානය හෝ කණ්ඩායම අනුව පෙරහන් කරන්න.',
      },
      {
        target: 'calendar-area',
        title: 'දින දර්ශනය සහ විස්තර',
        description:
          'සෑම ස්ථානයකම නිවැරදි වේලාවන් මෙහි දැක්වේ. සටහන්, සම්බන්ධීකාරක සහ ක්‍රියාකරු බැලීමට ඕනෑම ක්‍රියාකාරකමක් මත තට්ටු කරන්න.',
      },
      {
        target: 'views',
        title: 'දිනය, සතිය සහ මාසය දසුන්',
        description:
          'ඔබ කැමති දසුන සඳහා දිනය, සතිය සහ මාසය අතර මාරු වන්න (පරිගණකයේ ඉහළින්, දුරකථනයේ පහළින්).',
      },
      {
        target: 'operator-btn',
        title: 'ක්‍රියාකරු පිවිසුම',
        description:
          'වෙන්කිරීම් එක් කිරීමට හෝ වෙනස් කිරීමට බලයලත් ක්‍රියාකරුවන්ට පමණක් හැකිය: ඔබේ නම සහ PIN කේතය සමඟ මෙතැනින් පිවිසෙන්න.',
      },
      {
        target: 'lang-btn',
        title: 'භාෂාව සහ මගපෙන්වීම',
        description:
          'භාෂා 8 අතරින් ඕනෑම වේලාවක භාෂාව මාරු කරන්න, නැතහොත් "මගපෙන්වීම" බොත්තමෙන් මෙම මගපෙන්වීම නැවත විවෘත කරන්න.',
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
    finish: 'Bitir',
    steps: [
      {
        target: 'status-strip',
        title: 'Alan Durumu Kutusu',
        description:
          'Burada 5 alanın tamamını ve seçilen günde boş mu dolu mu olduklarını hemen görürsünüz. Filtrelemek için bir alana dokunun!',
      },
      {
        target: 'today-btn',
        title: 'Gezinme ve "Bugüne Git"',
        description:
          'Gün, hafta veya ay değiştirmek için okları kullanın. "Bugüne Git" ile hemen bugüne dönebilirsiniz.',
      },
      {
        target: 'filters',
        title: 'Arama ve Hızlı Filtreler',
        description:
          'Grup veya etkinlik adına göre arayın ya da takvimi belirli bir alan veya gruba göre filtreleyin.',
      },
      {
        target: 'calendar-area',
        title: 'Takvim ve Etkinlik Ayrıntıları',
        description:
          'Her alanın kesin saatlerini burada görürsünüz. Notları, grup Sorumlusunu ve ekleyen Operatörü görmek için bir etkinliğe dokunun.',
      },
      {
        target: 'views',
        title: 'Gün, Hafta ve Ay Görünümleri',
        description:
          'Tercih ettiğiniz görünüm için Gün, Hafta ve Ay arasında geçiş yapın (PC’de üstte, mobilde alt çubukta).',
      },
      {
        target: 'operator-btn',
        title: 'Operatör Girişi',
        description:
          'Yalnızca yetkili operatörler kayıt ekleyebilir veya düzenleyebilir: adınız ve PIN kodunuzla buradan giriş yapın.',
      },
      {
        target: 'lang-btn',
        title: 'Dil Seçimi ve Rehber',
        description:
          'Mevcut 8 dil arasında istediğiniz zaman geçiş yapın veya "Rehber" düğmesiyle bu rehberi yeniden açın.',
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
    finish: 'إنهاء',
    steps: [
      {
        target: 'status-strip',
        title: 'صندوق حالة الأماكن',
        description:
          'هنا ترى فوراً جميع الأماكن الخمسة وما إذا كانت متاحة أو محجوزة في اليوم المحدد. اضغط على أي مكان للتصفية!',
      },
      {
        target: 'today-btn',
        title: 'التنقل وزر "الذهاب إلى اليوم"',
        description:
          'استخدم الأسهم للتنقل بين الأيام أو الأسابيع أو الأشهر، واضغط على "الذهاب إلى اليوم" للعودة فوراً إلى تاريخ اليوم.',
      },
      {
        target: 'filters',
        title: 'البحث والتصفية السريعة',
        description:
          'ابحث عن مجموعة أو نشاط بالاسم، أو قم بتصفية التقويم حسب مكان معين أو مجموعة محددة.',
      },
      {
        target: 'calendar-area',
        title: 'التقويم وتفاصيل الأنشطة',
        description:
          'هنا تظهر الأوقات الدقيقة لكل مكان. اضغط على أي نشاط لعرض الملاحظات ومسؤول المجموعة والمشرف الذي أضاف الحجز.',
      },
      {
        target: 'views',
        title: 'طرق العرض: اليوم والأسبوع والشهر',
        description:
          'بدّل بين عرض اليوم والأسبوع والشهر (في الأعلى على الكمبيوتر، وفي الشريط السفلي على الهاتف).',
      },
      {
        target: 'operator-btn',
        title: 'دخول المشرفين',
        description:
          'يمكن للمشرفين المصرح لهم فقط إضافة أو تعديل الحجوزات: سجّل الدخول هنا باسمك ورمز PIN.',
      },
      {
        target: 'lang-btn',
        title: 'تغيير اللغة والدليل',
        description:
          'بدّل اللغة في أي وقت بين اللغات الثماني المتاحة، أو أعد فتح هذا الدليل عبر زر "دليل".',
      },
    ],
  },
};
