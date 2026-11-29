import { Language, SpaceId } from '../types';

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  communityBadge: string;
  nav: {
    day: string;
    week: string;
    month: string;
    manage: string;
  };
  actions: {
    today: string;
    goToToday: string;
    newBooking: string;
    edit: string;
    delete: string;
    save: string;
    cancel: string;
    close: string;
    clearFilters: string;
    selectAllAule: string;
    deselectAllAule: string;
    selectAllSpaces: string;
    exportJson: string;
    importJson: string;
    resetDemo: string;
    addGroup: string;
    operatorLogin: string;
    operatorLogout: string;
    unlock: string;
    installApp: string;
  };
  spaces: Record<SpaceId, { name: string; short: string; area: string }>;
  aulaStudioGroup: string;
  filters: {
    title: string;
    filterBySpaceTitle: string;
    searchPlaceholder: string;
    allSpaces: string;
    allGroups: string;
  };
  status: {
    viewedDayTitle: string;
    occupiedDay: string;
    freeDay: string;
    spacesOccupiedDay: string;
    totalBookingsDay: string;
    freeAllDay: string;
    occupied: string;
    free: string;
    until: string;
    noBookingsDay: string;
    noBookingsHint: string;
    noBookingsHintReadOnly: string;
    conflictTitle: string;
    conflictDesc: string;
  };
  form: {
    createTitle: string;
    editTitle: string;
    date: string;
    recurrenceLabel: string;
    freqNone: string;
    freqDaily: string;
    freqWeekly: string;
    freqMonthly: string;
    freqYearly: string;
    endTypeLabel: string;
    endCount: string;
    endUntil: string;
    endForever: string;
    occurrencesCount: string;
    untilDate: string;
    startTime: string;
    endTime: string;
    group: string;
    groupSearchPlaceholder: string;
    createGroupInline: string;
    spaces: string;
    spacesHint: string;
    activityTitle: string;
    activityPlaceholder: string;
    contactName: string;
    contactPlaceholder: string;
    contactPhone: string;
    notes: string;
    notesPlaceholder: string;
    validationSpace: string;
    validationTime: string;
    validationTitle: string;
    validationGroup: string;
    saveAnyway: string;
  };
  operator: {
    badgeActive: string;
    loginTitle: string;
    loginSubtitle: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinError: string;
    defaultPinHint: string;
    changePinTitle: string;
    changePinDesc: string;
    newPinLabel: string;
    savePin: string;
    pinSavedToast: string;
  };
  manage: {
    title: string;
    subtitle: string;
    bookingsListTitle: string;
    groupsTitle: string;
    groupsSubtitle: string;
    newGroupName: string;
    newGroupCategory: string;
    dataToolsTitle: string;
    dataToolsDesc: string;
    supabaseTitle: string;
    supabaseDesc: string;
    supabaseUrl: string;
    supabaseKey: string;
    supabaseSave: string;
    supabaseDisconnect: string;
    supabaseConnected: string;
    supabaseLocalMode: string;
    supabaseCopySql: string;
    supabaseCopied: string;
    confirmDeleteBooking: string;
    confirmDeleteGroup: string;
    groupInUse: string;
    allUpcoming: string;
    filterByDate: string;
    savedToast: string;
    deletedToast: string;
    importedToast: string;
    importErrorToast: string;
    recurringBadge: string;
  };
  labels: {
    time: string;
    space: string;
    group: string;
    contact: string;
    notes: string;
    people: string;
    bookingsCount: string;
    more: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  it: {
    appTitle: 'Oratorio di Camerlata',
    appSubtitle: 'Calendario Spazi & Presenze',
    communityBadge: 'Casa della Comunità',
    nav: {
      day: 'Giorno',
      week: 'Settimana',
      month: 'Mese',
      manage: 'Area Operatori',
    },
    actions: {
      today: 'Oggi',
      goToToday: 'Vai a Oggi',
      newBooking: 'Nuova Presenza',
      edit: 'Modifica',
      delete: 'Elimina',
      save: 'Salva Presenza',
      cancel: 'Annulla',
      close: 'Chiudi',
      clearFilters: 'Mostra tutti',
      selectAllAule: 'Tutte le Aule Studio',
      deselectAllAule: 'Deseleziona Aule',
      selectAllSpaces: 'Tutti gli spazi',
      exportJson: 'Esporta Backup (JSON)',
      importJson: 'Importa Backup',
      resetDemo: 'Ripristina dati demo',
      addGroup: 'Aggiungi Gruppo',
      operatorLogin: 'Area Operatori',
      operatorLogout: 'Esci Operatore',
      unlock: 'Entra come Operatore',
      installApp: 'Installa App',
    },
    spaces: {
      'sala-ingresso': { name: "Sala d'ingresso", short: 'Ingresso', area: 'Piano Terra' },
      'salone-grande': { name: 'Salone Grande', short: 'Salone', area: 'Corpo Centrale' },
      cucina: { name: 'Cucina', short: 'Cucina', area: 'Area Conviviale' },
      'aula-1': { name: 'Aula 1', short: 'Aula 1', area: 'Aula Studio' },
      'aula-2': { name: 'Aula 2', short: 'Aula 2', area: 'Aula Studio' },
      'aula-3': { name: 'Aula 3', short: 'Aula 3', area: 'Aula Studio' },
      'campo-parcheggio': { name: 'Campo / Parcheggio', short: 'Campo/Parch.', area: 'Esterno' },
    },
    aulaStudioGroup: 'Aula Studio',
    filters: {
      title: 'Filtra vista',
      filterBySpaceTitle: 'Filtra calendario per spazio',
      searchPlaceholder: 'Cerca gruppo, attività...',
      allSpaces: 'Tutti gli spazi',
      allGroups: 'Tutti i gruppi',
    },
    status: {
      viewedDayTitle: 'Spazi nel giorno visualizzato',
      occupiedDay: 'Occupato',
      freeDay: 'Libero',
      spacesOccupiedDay: 'spazi impegnati',
      totalBookingsDay: 'presenze',
      freeAllDay: 'Libero tutto il giorno',
      occupied: 'Occupato',
      free: 'Libero',
      until: 'fino alle',
      noBookingsDay: 'Nessuna presenza per questo giorno',
      noBookingsHint: 'Tutti gli spazi risultano liberi. Usa "Nuova Presenza" o tocca uno spazio per aggiungerla.',
      noBookingsHintReadOnly: 'Tutti gli spazi dell’oratorio risultano liberi in questa giornata.',
      conflictTitle: 'Attenzione: sovrapposizione rilevata',
      conflictDesc: 'Uno o più spazi selezionati sono già occupati in questa fascia oraria:',
    },
    form: {
      createTitle: 'Nuova Presenza',
      editTitle: 'Modifica Presenza',
      date: 'Giorno iniziale',
      recurrenceLabel: 'Ripeti attività',
      freqNone: 'Solo questo giorno',
      freqDaily: 'Ogni giorno',
      freqWeekly: 'Ogni settimana',
      freqMonthly: 'Ogni mese',
      freqYearly: 'Ogni anno',
      endTypeLabel: 'Durata ripetizione',
      endCount: 'Per un numero di volte',
      endUntil: 'Fino a una data',
      endForever: 'Per sempre',
      occurrencesCount: 'Quante volte',
      untilDate: 'Fino al',
      startTime: 'Dalle ore',
      endTime: 'Alle ore',
      group: 'Gruppo / Realtà',
      groupSearchPlaceholder: 'Scrivi o scegli un gruppo...',
      createGroupInline: 'Crea nuovo gruppo',
      spaces: 'Spazi occupati (puoi sceglierne più di uno)',
      spacesHint: 'Seleziona uno o più spazi.',
      activityTitle: 'Attività / Descrizione',
      activityPlaceholder: 'Es. Catechismo, Cena comunitaria, Prove coro...',
      contactName: 'Referente',
      contactPlaceholder: 'Nome e cognome',
      contactPhone: 'Telefono / Contatto',
      notes: 'Note aggiuntive',
      notesPlaceholder: 'Es. Serve proiettore, chiavi ritirate da...',
      validationSpace: 'Seleziona almeno uno spazio.',
      validationTime: "L'orario di fine deve essere successivo all'inizio.",
      validationTitle: "Inserisci il nome dell'attività.",
      validationGroup: 'Scegli o crea un gruppo.',
      saveAnyway: 'Salva comunque',
    },
    operator: {
      badgeActive: 'Modalità Operatore',
      loginTitle: 'Accesso Area Operatori',
      loginSubtitle: 'Inserisci il codice operatore per aggiungere, modificare o eliminare presenze.',
      pinLabel: 'Codice Operatore (PIN)',
      pinPlaceholder: 'Inserisci il codice...',
      pinError: 'Codice non corretto. Riprova.',
      defaultPinHint: 'Codice predefinito iniziale: camerlata (modificabile in Area Operatori)',
      changePinTitle: 'Sicurezza Accesso Operatori',
      changePinDesc: 'Cambia il codice PIN richiesto per modificare il calendario.',
      newPinLabel: 'Nuovo codice PIN',
      savePin: 'Aggiorna PIN',
      pinSavedToast: 'Codice operatore aggiornato!',
    },
    manage: {
      title: 'Area Operatori',
      subtitle: 'Gestisci le presenze inserite, i gruppi della comunità, il codice operatore e la sincronizzazione cloud.',
      bookingsListTitle: 'Elenco Presenze',
      groupsTitle: 'Gruppi e Realtà dell’Oratorio',
      groupsSubtitle: 'Aggiungi o gestisci i gruppi e i loro colori distintivi.',
      newGroupName: 'Nome nuovo gruppo',
      newGroupCategory: 'Ambito (es. Pastorale, Sport)',
      dataToolsTitle: 'Backup Locale (JSON)',
      dataToolsDesc: 'Scarica o ripristina una copia di sicurezza dei dati.',
      supabaseTitle: 'Sincronizzazione Cloud (Supabase)',
      supabaseDesc: 'Collega Supabase (gratuito) per condividere automaticamente le modifiche tra tutti i telefoni e PC dell’oratorio.',
      supabaseUrl: 'Supabase Project URL',
      supabaseKey: 'Supabase Anon Public Key',
      supabaseSave: 'Collega & Sincronizza',
      supabaseDisconnect: 'Scollega',
      supabaseConnected: 'Connesso a Supabase',
      supabaseLocalMode: 'Modalità solo locale attiva',
      supabaseCopySql: 'Copia SQL tabelle Supabase',
      supabaseCopied: 'SQL copiato negli appunti!',
      confirmDeleteBooking: 'Vuoi eliminare questa presenza dal calendario?',
      confirmDeleteGroup: 'Vuoi eliminare questo gruppo?',
      groupInUse: 'Questo gruppo ha presenze collegate: elimina o modifica prima quelle presenze.',
      allUpcoming: 'Presenze attive e future',
      filterByDate: 'Filtra per giorno specifico',
      savedToast: 'Presenza salvata!',
      deletedToast: 'Presenza rimossa.',
      importedToast: 'Backup importato!',
      importErrorToast: 'File non valido.',
      recurringBadge: 'Ricorrente',
    },
    labels: {
      time: 'Orario',
      space: 'Spazi',
      group: 'Gruppo',
      contact: 'Referente',
      notes: 'Note',
      people: 'posti',
      bookingsCount: 'presenze',
      more: 'altre',
    },
  },
  en: {
    appTitle: 'Oratorio di Camerlata',
    appSubtitle: 'Spaces & Occupancy Calendar',
    communityBadge: 'Community Home',
    nav: {
      day: 'Day',
      week: 'Week',
      month: 'Month',
      manage: 'Operators',
    },
    actions: {
      today: 'Today',
      goToToday: 'Go to Today',
      newBooking: 'New Booking',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save Booking',
      cancel: 'Cancel',
      close: 'Close',
      clearFilters: 'Show all',
      selectAllAule: 'All Study Rooms',
      deselectAllAule: 'Deselect Rooms',
      selectAllSpaces: 'All spaces',
      exportJson: 'Export Backup (JSON)',
      importJson: 'Import Backup',
      resetDemo: 'Reset demo data',
      addGroup: 'Add Group',
      operatorLogin: 'Operator Access',
      operatorLogout: 'Exit Operator',
      unlock: 'Sign in as Operator',
      installApp: 'Install App',
    },
    spaces: {
      'sala-ingresso': { name: 'Entrance Hall', short: 'Entrance', area: 'Ground Floor' },
      'salone-grande': { name: 'Main Hall', short: 'Main Hall', area: 'Central Wing' },
      cucina: { name: 'Kitchen', short: 'Kitchen', area: 'Dining Area' },
      'aula-1': { name: 'Room 1', short: 'Room 1', area: 'Study Area' },
      'aula-2': { name: 'Room 2', short: 'Room 2', area: 'Study Area' },
      'aula-3': { name: 'Room 3', short: 'Room 3', area: 'Study Area' },
      'campo-parcheggio': { name: 'Field / Parking', short: 'Field/Park.', area: 'Outdoors' },
    },
    aulaStudioGroup: 'Study Area',
    filters: {
      title: 'Filter view',
      filterBySpaceTitle: 'Filter calendar by space',
      searchPlaceholder: 'Search group, activity...',
      allSpaces: 'All spaces',
      allGroups: 'All groups',
    },
    status: {
      viewedDayTitle: 'Spaces on selected day',
      occupiedDay: 'Booked',
      freeDay: 'Free',
      spacesOccupiedDay: 'spaces booked',
      totalBookingsDay: 'bookings',
      freeAllDay: 'Available all day',
      occupied: 'Booked',
      free: 'Free',
      until: 'until',
      noBookingsDay: 'No bookings for this day',
      noBookingsHint: 'All spaces are free. Use "New Booking" or tap a space to add one.',
      noBookingsHintReadOnly: 'All oratorio spaces are available on this day.',
      conflictTitle: 'Warning: scheduling overlap detected',
      conflictDesc: 'One or more selected spaces are already booked during this time:',
    },
    form: {
      createTitle: 'New Booking',
      editTitle: 'Edit Booking',
      date: 'Start date',
      recurrenceLabel: 'Repeat activity',
      freqNone: 'Only this day',
      freqDaily: 'Every day',
      freqWeekly: 'Every week',
      freqMonthly: 'Every month',
      freqYearly: 'Every year',
      endTypeLabel: 'Repeat duration',
      endCount: 'For a number of times',
      endUntil: 'Until a date',
      endForever: 'Forever',
      occurrencesCount: 'Occurrences',
      untilDate: 'Until',
      startTime: 'Start time',
      endTime: 'End time',
      group: 'Group',
      groupSearchPlaceholder: 'Type or choose a group...',
      createGroupInline: 'Create new group',
      spaces: 'Occupied spaces (multi-select)',
      spacesHint: 'Select one or more spaces.',
      activityTitle: 'Activity / Description',
      activityPlaceholder: 'e.g. Catechism, Community dinner, Choir rehearsal...',
      contactName: 'Contact person',
      contactPlaceholder: 'Full name',
      contactPhone: 'Phone / Contact',
      notes: 'Additional notes',
      notesPlaceholder: 'e.g. Projector needed, keys picked up by...',
      validationSpace: 'Please select at least one space.',
      validationTime: 'End time must be after start time.',
      validationTitle: 'Please enter an activity title.',
      validationGroup: 'Please select or create a group.',
      saveAnyway: 'Save anyway',
    },
    operator: {
      badgeActive: 'Operator Mode',
      loginTitle: 'Operator Area Sign-In',
      loginSubtitle: 'Enter the operator code to add, edit, or delete bookings.',
      pinLabel: 'Operator Code (PIN)',
      pinPlaceholder: 'Enter code...',
      pinError: 'Incorrect code. Please try again.',
      defaultPinHint: 'Default initial code: camerlata (can be changed in Operator Area)',
      changePinTitle: 'Operator Access Security',
      changePinDesc: 'Change the PIN required to edit the calendar.',
      newPinLabel: 'New PIN code',
      savePin: 'Update PIN',
      pinSavedToast: 'Operator PIN updated!',
    },
    manage: {
      title: 'Operator Area',
      subtitle: 'Manage bookings, community groups, operator PIN, and cloud sync.',
      bookingsListTitle: 'Bookings List',
      groupsTitle: 'Oratorio Groups',
      groupsSubtitle: 'Add or manage groups and their calendar colors.',
      newGroupName: 'New group name',
      newGroupCategory: 'Category (e.g. Youth, Sports)',
      dataToolsTitle: 'Local Backup (JSON)',
      dataToolsDesc: 'Download or restore a local backup file.',
      supabaseTitle: 'Cloud Sync (Supabase)',
      supabaseDesc: 'Connect Supabase (free tier) so every change is shared automatically across all phones and PCs.',
      supabaseUrl: 'Supabase Project URL',
      supabaseKey: 'Supabase Anon Public Key',
      supabaseSave: 'Connect & Sync',
      supabaseDisconnect: 'Disconnect',
      supabaseConnected: 'Connected to Supabase',
      supabaseLocalMode: 'Local-only mode active',
      supabaseCopySql: 'Copy Supabase SQL setup',
      supabaseCopied: 'SQL copied to clipboard!',
      confirmDeleteBooking: 'Remove this booking from the calendar?',
      confirmDeleteGroup: 'Delete this group?',
      groupInUse: 'This group has linked bookings: delete or reassign them first.',
      allUpcoming: 'Active & upcoming bookings',
      filterByDate: 'Filter by specific date',
      savedToast: 'Booking saved!',
      deletedToast: 'Booking removed.',
      importedToast: 'Backup imported!',
      importErrorToast: 'Invalid file.',
      recurringBadge: 'Recurring',
    },
    labels: {
      time: 'Time',
      space: 'Spaces',
      group: 'Group',
      contact: 'Contact',
      notes: 'Notes',
      people: 'seats',
      bookingsCount: 'bookings',
      more: 'more',
    },
  },
  fr: {
    appTitle: 'Oratorio di Camerlata',
    appSubtitle: 'Calendrier des Espaces & Présences',
    communityBadge: 'Maison de la Communauté',
    nav: {
      day: 'Jour',
      week: 'Semaine',
      month: 'Mois',
      manage: 'Opérateurs',
    },
    actions: {
      today: "Aujourd'hui",
      goToToday: "Aller à Aujourd'hui",
      newBooking: 'Nouvelle Présence',
      edit: 'Modifier',
      delete: 'Supprimer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      close: 'Fermer',
      clearFilters: 'Tout afficher',
      selectAllAule: "Toutes les Salles d'Étude",
      deselectAllAule: 'Désélectionner Salles',
      selectAllSpaces: 'Tous les espaces',
      exportJson: 'Exporter Sauvegarde (JSON)',
      importJson: 'Importer Sauvegarde',
      resetDemo: 'Données de démo',
      addGroup: 'Ajouter Groupe',
      operatorLogin: 'Espace Opérateurs',
      operatorLogout: 'Quitter Opérateur',
      unlock: 'Entrer comme Opérateur',
      installApp: "Installer l'App",
    },
    spaces: {
      'sala-ingresso': { name: "Hall d'entrée", short: 'Entrée', area: 'Rez-de-chaussée' },
      'salone-grande': { name: 'Grande Salle', short: 'Grande Salle', area: 'Aile Centrale' },
      cucina: { name: 'Cuisine', short: 'Cuisine', area: 'Espace Repas' },
      'aula-1': { name: 'Salle 1', short: 'Salle 1', area: "Salle d'Étude" },
      'aula-2': { name: 'Salle 2', short: 'Salle 2', area: "Salle d'Étude" },
      'aula-3': { name: 'Salle 3', short: 'Salle 3', area: "Salle d'Étude" },
      'campo-parcheggio': { name: 'Terrain / Parking', short: 'Terrain/Park.', area: 'Extérieur' },
    },
    aulaStudioGroup: "Salle d'Étude",
    filters: {
      title: 'Filtrer la vue',
      filterBySpaceTitle: 'Filtrer le calendrier par espace',
      searchPlaceholder: 'Rechercher groupe, activité...',
      allSpaces: 'Tous les espaces',
      allGroups: 'Tous les groupes',
    },
    status: {
      viewedDayTitle: 'Espaces pour le jour affiché',
      occupiedDay: 'Occupé',
      freeDay: 'Libre',
      spacesOccupiedDay: 'espaces occupés',
      totalBookingsDay: 'présences',
      freeAllDay: 'Libre toute la journée',
      occupied: 'Occupé',
      free: 'Libre',
      until: "jusqu'à",
      noBookingsDay: 'Aucune présence pour ce jour',
      noBookingsHint: 'Tous les espaces sont libres. Utilisez "Nouvelle Présence" ou touchez un espace.',
      noBookingsHintReadOnly: "Tous les espaces de l'oratorio sont disponibles ce jour-là.",
      conflictTitle: 'Attention : chevauchement détecté',
      conflictDesc: 'Un ou plusieurs espaces sélectionnés sont déjà occupés sur ce créneau :',
    },
    form: {
      createTitle: 'Nouvelle Présence',
      editTitle: 'Modifier la Présence',
      date: 'Date de début',
      recurrenceLabel: "Répéter l'activité",
      freqNone: 'Ce jour uniquement',
      freqDaily: 'Chaque jour',
      freqWeekly: 'Chaque semaine',
      freqMonthly: 'Chaque mois',
      freqYearly: 'Chaque année',
      endTypeLabel: 'Durée de répétition',
      endCount: 'Nombre de fois',
      endUntil: "Jusqu'à une date",
      endForever: 'Pour toujours',
      occurrencesCount: 'Nombre',
      untilDate: "Jusqu'au",
      startTime: 'De',
      endTime: 'À',
      group: 'Groupe / Association',
      groupSearchPlaceholder: 'Écrire ou choisir un groupe...',
      createGroupInline: 'Créer un nouveau groupe',
      spaces: 'Espaces occupés (sélection multiple)',
      spacesHint: 'Sélectionnez un ou plusieurs espaces.',
      activityTitle: 'Activité / Description',
      activityPlaceholder: 'Ex. Catéchisme, Dîner communautaire, Chorale...',
      contactName: 'Référent',
      contactPlaceholder: 'Prénom et nom',
      contactPhone: 'Téléphone / Contact',
      notes: 'Notes complémentaires',
      notesPlaceholder: 'Ex. Projecteur nécessaire, clés...',
      validationSpace: 'Sélectionnez au moins un espace.',
      validationTime: "L'heure de fin doit être après l'heure de début.",
      validationTitle: "Saisissez le titre de l'activité.",
      validationGroup: 'Choisissez ou créez un groupe.',
      saveAnyway: 'Enregistrer quand même',
    },
    operator: {
      badgeActive: 'Mode Opérateur',
      loginTitle: 'Accès Espace Opérateurs',
      loginSubtitle: 'Entrez le code opérateur pour ajouter, modifier ou supprimer des présences.',
      pinLabel: 'Code Opérateur (PIN)',
      pinPlaceholder: 'Entrez le code...',
      pinError: 'Code incorrect. Veuillez réessayer.',
      defaultPinHint: "Code initial par défaut : camerlata (modifiable dans l'Espace Opérateurs)",
      changePinTitle: 'Sécurité Accès Opérateurs',
      changePinDesc: 'Modifiez le code PIN requis pour modifier le calendrier.',
      newPinLabel: 'Nouveau code PIN',
      savePin: 'Mettre à jour',
      pinSavedToast: 'Code opérateur mis à jour !',
    },
    manage: {
      title: 'Espace Opérateurs',
      subtitle: 'Gérez les présences, les groupes, le code opérateur et la synchronisation cloud.',
      bookingsListTitle: 'Liste des Présences',
      groupsTitle: "Groupes de l'Oratorio",
      groupsSubtitle: 'Ajoutez ou gérez les groupes et leurs couleurs.',
      newGroupName: 'Nom du nouveau groupe',
      newGroupCategory: 'Domaine (ex. Pastorale, Sport)',
      dataToolsTitle: 'Sauvegarde Locale (JSON)',
      dataToolsDesc: 'Téléchargez ou restaurez une copie de sauvegarde.',
      supabaseTitle: 'Synchronisation Cloud (Supabase)',
      supabaseDesc: 'Connectez Supabase (gratuit) pour partager automatiquement les modifications entre tous les téléphones et PC.',
      supabaseUrl: 'Supabase Project URL',
      supabaseKey: 'Supabase Anon Public Key',
      supabaseSave: 'Connecter & Synchroniser',
      supabaseDisconnect: 'Déconnecter',
      supabaseConnected: 'Connecté à Supabase',
      supabaseLocalMode: 'Mode local uniquement',
      supabaseCopySql: 'Copier le SQL Supabase',
      supabaseCopied: 'SQL copié !',
      confirmDeleteBooking: 'Supprimer cette présence du calendrier ?',
      confirmDeleteGroup: 'Supprimer ce groupe ?',
      groupInUse: 'Ce groupe est lié à des présences : supprimez-les d’abord.',
      allUpcoming: 'Présences actives et à venir',
      filterByDate: 'Filtrer par date',
      savedToast: 'Présence enregistrée !',
      deletedToast: 'Présence supprimée.',
      importedToast: 'Sauvegarde importée !',
      importErrorToast: 'Fichier invalide.',
      recurringBadge: 'Récurrent',
    },
    labels: {
      time: 'Horaire',
      space: 'Espaces',
      group: 'Groupe',
      contact: 'Référent',
      notes: 'Notes',
      people: 'places',
      bookingsCount: 'présences',
      more: 'autres',
    },
  },
};
