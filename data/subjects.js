/**
 * Registr předmětů pro univerzální interaktivní učebnici.
 * Pro přidání dalšího předmětu stačí přidat nový objekt do pole window.STUDY_SUBJECTS
 * a vytvořit odpovídající datové soubory (viz PRIDANI_PREDMETU.md).
 */
window.STUDY_SUBJECTS = [
  {
    id: 'pps',
    name: 'Počítačové sítě',
    shortName: 'PPS',
    icon: '📡',
    subtitle: 'Provoz počítačových sítí',
    storageKey: 'pps_study_progress_v2',
    navKey: 'pps_study_nav_v1',
    hashPrefix: 'PPS1',
    exam: {
      questionCount: 25,
      timeLimitMin: 30,
      passScore: 15,
      optionalModuleIds: ['netware'],
      optionalLabel: 'NetWare',
      grades: [
        { min: 21.5, label: 'A' },
        { min: 19.5, label: 'B' },
        { min: 18.0, label: 'C' },
        { min: 16.5, label: 'D' },
        { min: 15.0, label: 'E' },
        { min: 0, label: 'F' }
      ]
    },
    scripts: [
      'data/questions_all.js?v=3.1',
      'data/part1_access.js?v=3.5',
      'data/dsl.js?v=3.5',
      'data/gsm.js?v=3.5',
      'data/part2_services.js?v=3.5',
      'data/part3_sec_routing.js?v=3.5'
    ]
  }
];
