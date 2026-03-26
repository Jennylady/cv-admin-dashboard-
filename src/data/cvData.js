export const profile = {
  name: 'RAZANAPARANY Ladydi Jénnysca',
  title: 'Administratrice systèmes & réseaux • DevOps • Développement web',
  subtitle: 'Étudiante en administration systèmes et réseaux, spécialisée en DevOps, sécurité et interfaces web modernes.',
  location: 'Fianarantsoa, Madagascar',
  email: 'jennysclady@gmail.com',
  phones: ['+261 38 91 706 71', '+261 32 16 447 65'],
  github: 'github.com/jennylady',
  bio: 'Profil hybride capable d’administrer, sécuriser, automatiser et concevoir des interfaces modernes. J’aime les environnements techniques exigeants, les projets utiles et les expériences où l’on construit des solutions concrètes.',
};

export const stats = [
  { label: 'Expériences', value: '02', note: 'stages validés' },
  { label: 'Compétences', value: '06', note: 'blocs techniques' },
  { label: 'Certifications', value: '04', note: 'récentes' },
  { label: 'Distinctions', value: '07', note: 'prix & concours' },
];

export const alerts = [
  { type: 'critical', title: 'Profil polyvalent détecté', text: 'Administration systèmes, DevOps, sécurité et frontend réunis dans un seul profil.' },
  { type: 'warning', title: 'Charge projet élevée', text: 'Multiples concours, hackathons et projets IA / cybersécurité mentionnés.' },
  { type: 'success', title: 'Certification récente', text: 'Participation au Helen Storrow Seminar 2026 confirmée.' },
  { type: 'info', title: 'Interface ready', text: 'React.js, HTML, CSS et JavaScript présents dans le stack.' },
];

export const skillGroups = [
  { name: 'Infrastructure & Systèmes', level: 92, items: ['Administration systèmes et réseaux', 'LDAP / Active Directory', 'IDS / IPS', 'Linux'] },
  { name: 'DevOps & Automatisation', level: 88, items: ['CI/CD', 'Déploiement de services', 'Automatisation', 'Git'] },
  { name: 'Frontend & UI', level: 86, items: ['React.js', 'Next.js', 'HTML', 'CSS', 'JavaScript'] },
  { name: 'Développement', level: 80, items: ['Python', 'Java', 'PHP', 'C++'] },
  { name: 'Data & IA', level: 76, items: ['Machine Learning', 'Whisper', 'scikit-learn', 'KNIME'] },
  { name: 'Bases de données', level: 82, items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'Firebase'] },
];

export const experiences = [
  {
    role: 'Stagiaire DevOps & Frontend',
    company: 'Innov-T',
    period: 'Août 2024 — Janvier 2025',
    status: 'Terminé',
    details: [
      'Participation au développement frontend.',
      'Déploiement et automatisation de services.',
      'Maintenance applicative et amélioration continue.'
    ]
  },
  {
    role: 'Stagiaire Administratrice systèmes & réseaux',
    company: 'Refrigepêche Ouest',
    period: 'Septembre 2023 — Novembre 2023',
    status: 'Terminé',
    details: [
      'Gestion des accès utilisateurs avec LDAP et Active Directory.',
      'Déploiement de solutions IDS/IPS.',
      'Support technique et maintenance matérielle / logicielle.'
    ]
  }
];

export const education = [
  { degree: 'Master 2 en Administration des systèmes et réseaux', period: '2024 — 2026' },
  { degree: 'Licence en Administration des systèmes et réseaux', period: '2021 — 2024' },
  { degree: 'Baccalauréat Série C', period: '2019 — 2020' },
];

export const awards = [
  { rank: '3ème place', date: 'Oct. 2025', title: 'Optimisation du coût des produits grâce à l’IA', description: 'Application orientée optimisation par intelligence artificielle.' },
  { rank: '3ème place', date: 'Mai 2025', title: 'The End Page', description: 'Application d’accompagnement émotionnel après rupture.' },
  { rank: '2ème place', date: 'Avr. 2025', title: 'Guichet Fantôme', description: 'Service public intelligent basé sur appels vocaux et IA.' },
  { rank: '1ère place', date: 'Nov. 2024', title: 'IA pour la santé sexuelle', description: 'Application d’intelligence artificielle dédiée à la santé sexuelle.' },
];

export const certifications = [
  { name: 'Helen Storrow Seminar 2026', date: 'Février 2026', issuer: 'WAGGGS • Our Chalet' },
  { name: 'Principes de cybersécurité', date: 'Décembre 2025', issuer: 'Cisco Networking Academy' },
  { name: 'Data Science avec Knime', date: 'Juin - Juillet 2025', issuer: 'ONG Idea Academy' },
  { name: 'Entrepreneuriat', date: 'Octobre 2024', issuer: 'Maison de l’entrepreneuriat' },
];

export const languages = [
  { name: 'Malagasy', level: 'Langue maternelle', percent: 100 },
  { name: 'Français', level: 'Courant', percent: 90 },
  { name: 'Anglais', level: 'Intermédiaire', percent: 68 },
];

export const qualities = ['Rigoureuse', 'Curieuse', 'Autonome', 'Esprit d’équipe', 'Persévérante', 'Challengeuse'];

export const interests = ['Cybersécurité', 'Environnement', 'Lecture', 'Volleyball'];

export const fileMap = {
  'about.txt': [
    'Nom: ' + profile.name,
    'Titre: ' + profile.title,
    'Rôle: ' + profile.subtitle,
    'Localisation: ' + profile.location,
    'Email: ' + profile.email,
  ],
  'skills.json': skillGroups.flatMap((group) => [group.name + ' [' + group.level + '%]', ...group.items.map((item) => ' - ' + item), '']),
  'experience.log': experiences.flatMap((item) => [item.role + ' - ' + item.company, item.period + ' - ' + item.status, ...item.details.map((d) => ' - ' + d), '']),
  'contact.vcf': [
    'FN:' + profile.name,
    'EMAIL:' + profile.email,
    'TEL:' + profile.phones.join(' / '),
    'URL:' + profile.github,
  ],
};
