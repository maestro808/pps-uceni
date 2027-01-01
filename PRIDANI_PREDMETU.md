# Jak přidat další předmět

Aplikace je plně připravená na libovolný počet předmětů. Každý předmět má vlastní pokrok v `localStorage`, vlastní sync hash, vlastní stupnici známek i vlastní zkoušku nanečisto.

## Postup ve 3 krocích

1. **Vytvoř složku pro data předmětu**, např. `data/dbs/`:
   - `data/dbs/modules.js` – pole modulů vložené do `window.STUDY_MODULES.push({ id, order, badge, title, shortTitle, subtitle, learnHtml, cheatGroups, flashcards })`
   - `data/dbs/questions.js` – mapa otázek `window.STUDY_QUESTIONS_BY_MODULE = { "<modId>": [ ... ] }`

2. **Přidej záznam do `data/subjects.js`**:
   ```js
   {
     id: 'dbs',
     name: 'Databázové systémy',
     shortName: 'DBS',
     icon: '🗄️',
     subtitle: 'SQL, normalizace, transakce',
     storageKey: 'study_progress_dbs_v1',
     navKey: 'study_nav_dbs_v1',
     hashPrefix: 'DBS1',
     exam: {
       questionCount: 20,
       timeLimitMin: 30,
       passScore: 12,
       optionalModuleIds: [],
       optionalLabel: '',
       grades: [
         { min: 18, label: 'A' },
         { min: 16, label: 'B' },
         { min: 14, label: 'C' },
         { min: 13, label: 'D' },
         { min: 12, label: 'E' },
         { min: 0, label: 'F' }
       ]
     },
     scripts: [
       'data/dbs/questions.js',
       'data/dbs/modules.js'
     ]
   }
   ```

3. **Přidej nové soubory do `sw.js`** (pokud chceš i offline PWA cache) a zvedni verzi `CACHE_NAME`.

Přepínač předmětů v levém menu se zobrazí automaticky, jakmile jsou v `data/subjects.js` alespoň 2 předměty. Předmět lze otevřít i přímo přes URL parametr `?subject=dbs`.
