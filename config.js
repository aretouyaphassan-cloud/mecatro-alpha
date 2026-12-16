/* Configuration publique du site. Tout ce qui est ici est visible par les visiteurs.
   N'y placer QUE la clé Supabase « anon / publishable ». Jamais la clé service_role. */
window.MECATRO_CONFIG = {
  whatsappNumber: '237695821512',
  supabaseUrl: '',
  supabaseAnonKey: '',
  /* Adresse HTTPS définitive du site, sans barre finale. Exemple : 'https://mecatro-alpha.cm'
     Tant que le domaine n'est pas acheté, laisser vide : les QR sont alors générés avec
     l'adresse courante et marqués « PROVISOIRE — NE PAS IMPRIMER ». */
  siteUrl: '',
  /* Passer à true UNIQUEMENT après achat du domaine, HTTPS actif et test du lien q.html?c=c1. */
  siteUrlIsFinal: false,
  /* En-tête des factures. Les mentions légales (NIU, RCCM, régime fiscal…) sont à fournir par le garage
     et son comptable : tant que legalLine est vide, rien d'inventé n'est imprimé. */
  garage: {
    name: 'Garage Moderne Mecatro Alpha',
    address: 'Bastos, Yaoundé, Cameroun — côté est de la rue, immédiatement au nord de l\'ancienne Ambassade de Suisse',
    phone: '+237 695 82 15 12',
    legalLine: ''
  }
};
