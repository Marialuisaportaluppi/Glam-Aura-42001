import { Course, CosmeticProduct, QuizQuestion, LookPreset, GlossaryEntry } from "./types";

export const AIMS_GLOSSARY: GlossaryEntry[] = [
  {
    term: "organizzazione (3.1)",
    clause: "Clausola 3.1",
    definition: "Persona o gruppo di persone che ha proprie funzioni con responsabilità, autorità e relazioni per raggiungere i propri obiettivi.",
    notes: [
      "Il concetto di organizzazione comprende, a titolo esemplificativo ma non esaustivo, ditta individuale, società, corporazione, impresa, autorità, società di persone, ente benefico o istituzione, o parte o combinazione di essi, siano essi costituiti o meno, pubblici o privati.",
      "Se l'organizzazione fa parte di un'entità più grande, il termine si riferisce solo alla parte che rientra nell'ambito dell'AIMS."
    ]
  },
  {
    term: "parte interessata (3.2)",
    clause: "Clausola 3.2",
    definition: "Persona o organizzazione che può influenzare, essere influenzata da, o percepirsi come influenzata da una decisione o attività.",
    notes: [
      "Una panoramica delle parti interessate all'IA è fornita nella norma ISO/IEC 22989:2022, 5.19."
    ]
  },
  {
    term: "alta dirigenza (3.3)",
    clause: "Clausola 3.3",
    definition: "Persona o gruppo di persone che dirige e controlla un'organizzazione al livello più alto.",
    notes: [
      "L'alta direzione ha il potere di delegare l'autorità e fornire risorse all'interno dell'organizzazione.",
      "Se l'ambito del sistema di gestione copre solo una parte di un'organizzazione, allora l'alta direzione si riferisce a coloro che dirigono e controllano quella parte."
    ]
  },
  {
    term: "sistema di gestione (3.4)",
    clause: "Clausola 3.4",
    definition: "Insieme di elementi interrelati o interagenti di un'organizzazione per stabilire politiche e obiettivi, nonché processi per raggiungere tali obiettivi.",
    notes: [
      "Un sistema di gestione può riguardare una singola disciplina o diverse discipline.",
      "Gli elementi includono la struttura dell'organizzazione, i ruoli e le responsabilità, la pianificazione e il funzionamento."
    ]
  },
  {
    term: "politica (3.5)",
    clause: "Clausola 3.5",
    definition: "Intenzioni e direzione di un'organizzazione come formalmente espresse dalla sua direzione generale (alta dirigenza).",
    notes: []
  },
  {
    term: "obiettivo (3.6)",
    clause: "Clausola 3.6",
    definition: "Risultato da raggiungere.",
    notes: [
      "Un obiettivo può essere espresso in altri modi, ad esempio come risultato previsto, scopo, criterio operativo o traguardo.",
      "Nel contesto dell'AIMS, gli obiettivi sono definiti in conformità con la politica sull'IA per raggiungere risultati specifici."
    ]
  },
  {
    term: "rischio (3.7)",
    clause: "Clausola 3.7",
    definition: "Effetto dell'incertezza.",
    notes: [
      "Un effetto è una deviazione dall'atteso, sia essa positiva o negativa.",
      "La deviazione può riguardare il raggiungimento degli obiettivi dell'IA, la sicurezza o l'impatto sociale.",
      "Il rischio è spesso caratterizzato facendo riferimento a eventi potenziali e conseguenze, o a una combinazione di questi."
    ]
  },
  {
    term: "processo (3.8)",
    clause: "Clausola 3.8",
    definition: "Insieme di attività interrelate o interagenti che utilizzano o trasformano input per fornire un risultato.",
    notes: []
  },
  {
    term: "competenza (3.9)",
    clause: "Clausola 3.9",
    definition: "Capacità di applicare conoscenze e abilità per raggiungere i risultati previsti.",
    notes: []
  },
  {
    term: "informazioni documentate (3.10)",
    clause: "Clausola 3.10",
    definition: "Informazioni che un'organizzazione è tenuta a controllare e conservare e il supporto su cui sono contenute.",
    notes: [
      "Possono essere in qualsiasi formato e supporto e provenire da qualsiasi fonte.",
      "Riguardano il sistema di gestione, i processi correlati, le verifiche e le prove dei risultati conseguiti."
    ]
  },
  {
    term: "risultato misurabile (3.11)",
    clause: "Clausola 3.11",
    definition: "Prestazioni o esiti che possono essere misurati sia quantitativamente che qualitativamente.",
    notes: [
      "Riguarda la gestione di attività, processi, prodotti, servizi, sistemi o organizzazioni.",
      "Nell'AIMS si intendono sia i risultati ottenuti mediante l'utilizzo di sistemi di IA, sia i risultati del sistema di gestione."
    ]
  },
  {
    term: "miglioramento continuo (3.12)",
    clause: "Clausola 3.12",
    definition: "Attività ricorrente per migliorare le prestazioni complessive del sistema.",
    notes: []
  },
  {
    term: "efficacia (3.13)",
    clause: "Clausola 3.13",
    definition: "Misura in cui le attività pianificate vengono realizzate e i risultati pianificati vengono conseguiti.",
    notes: []
  },
  {
    term: "requisito (3.14)",
    clause: "Clausola 3.14",
    definition: "Necessità o aspettativa che è dichiarata, generalmente implicito o obbligatorio.",
    notes: [
      "Con 'generalmente implicito' si intende che è consuetudine o prassi comune per l'organizzazione e le sue parti interessate.",
      "Un requisito specificato è indicato ad esempio nelle informazioni documentate."
    ]
  },
  {
    term: "conformità (3.15)",
    clause: "Clausola 3.15",
    definition: "Adempimento di un requisito.",
    notes: []
  },
  {
    term: "non conformità (3.16)",
    clause: "Clausola 3.16",
    definition: "Mancato adempimento di un requisito.",
    notes: []
  },
  {
    term: "azione correttiva (3.17)",
    clause: "Clausola 3.17",
    definition: "Azione volta a eliminare la causa o le cause di una non conformità e a prevenirne il ripetersi.",
    notes: []
  },
  {
    term: "processo di audit (3.18)",
    clause: "Clausola 3.18",
    definition: "Processo sistematico, indipendente e documentato per ottenere prove di audit e valutarle oggettivamente per determinare la misura in cui i criteri di audit sono soddisfatti.",
    notes: [
      "Un audit interno è condotto dall'organizzazione stessa o da una parte esterna per suo conto.",
      "Può trattarsi di audit di prima, seconda o terza parte."
    ]
  },
  {
    term: "misura (3.19)",
    clause: "Clausola 3.19",
    definition: "Processo sistematico per determinare un valore.",
    notes: []
  },
  {
    term: "monitoraggio (3.20)",
    clause: "Clausola 3.20",
    definition: "Determinazione dello stato di un sistema, di un processo o di un'attività.",
    notes: [
      "Per determinare lo stato, potrebbe essere necessario controllare, supervisionare o osservare criticamente."
    ]
  },
  {
    term: "controllo (3.21)",
    clause: "Clausola 3.21",
    definition: "Misura di rischio che mantiene e/o modifica il rischio.",
    notes: [
      "I controlli includono, a titolo esemplificativo ma non esaustivo, qualsiasi processo, politica, dispositivo, pratica o azione che modifica il rischio.",
      "I controlli potrebbero non sempre esercitare l'effetto modificatore previsto."
    ]
  },
  {
    term: "organo di governo (3.22)",
    clause: "Clausola 3.22",
    definition: "Persona o gruppo di persone responsabili delle prestazioni e della conformità dell'organizzazione.",
    notes: [
      "Può includere il consiglio di amministrazione, comitati del consiglio, consiglio di sorveglianza, fiduciari o supervisori.",
      "Non tutte le organizzazioni (specie quelle piccole) dispongono di un organo di governo separato dall'alta dirigenza."
    ]
  },
  {
    term: "sicurezza delle informazioni (3.23)",
    clause: "Clausola 3.23",
    definition: "Preservazione della riservatezza, dell'integrità e della disponibilità delle informazioni.",
    notes: [
      "Possono essere coinvolte anche altre proprietà come l'autenticità, la responsabilità, la non ripudiabilità e l'affidabilità."
    ]
  },
  {
    term: "valutazione d'impatto dei sistemi di IA (3.24)",
    clause: "Clausola 3.24",
    definition: "Processo formale e documentato mediante il quale un'organizzazione che sviluppa, fornisce o utilizza prodotti o servizi che impiegano l'intelligenza artificiale identifica, valuta e affronta gli impatti su individui, gruppi di individui o entrambi, e sulla società.",
    notes: []
  },
  {
    term: "qualità dei dati (3.25)",
    clause: "Clausola 3.25",
    definition: "Caratteristica dei dati che i dati soddisfano i requisiti dei dati dell'organizzazione per un contesto specifico.",
    notes: []
  },
  {
    term: "dichiarazione di applicabilità (3.26)",
    clause: "Clausola 3.26",
    definition: "Documentazione di tutti i controlli necessari dell'Allegato A (con la relativa giustificazione dell'inclusione o dell'esclusione) ai fini del trattamento del rischio IA.",
    notes: [
      "I rischi identificati e le relative misure (controlli) stabilite devono essere registrate nella SoA."
    ]
  }
];

export const MASTERCLASSES: Course[] = [
  {
    id: "ims-fundamentals",
    title: "1. Requisiti di Sistema & Governance dell'AIMS (Clausole 4, 5 & 7)",
    difficulty: "Beginner",
    duration: "2.5 Ore",
    lessonsCount: 3,
    instructor: "Marialuisa Portaluppi",
    instructorBio: "DPO e Lead Auditor ISO/IEC 42001:2023, Analista Tecnico di Compliance ed esperta di Data Protection e sistemi di intelligenza artificiale.",
    rating: 4.99,
    reviewCount: 245,
    description: "In questo capitolo guidato dalla Lead Auditor Marialuisa Portaluppi apprenderai come istituire un solido Sistema di Gestione dell'IA (AIMS). Comprenderai come definire il contesto organizzativo, considerare il cambiamento climatico (Clausola 4.1), allineare la leadership e pubblicare la Politica aziendale per l'IA responsabile.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    learningObjectives: [
      "Comprendere i requisiti di Contesto dell'Organizzazione descritti nella Clausola 4.",
      "Valutare la pertinenza del Cambiamento Climatico nell'AIMS conforme alla Clausola 4.1.",
      "Definire ed emettere una Politica aziendale per l'IA etica conforme alla Clausola 5.2.",
      "Identificare i confini operativi, risorse (Clausola 7.1) e competenze richieste (7.2)."
    ],
    lessons: [
      { 
        id: "im1", 
        title: "Clausola 4 - Contesto del Sistema di Gestione IA & Clima", 
        duration: "45 min", 
        videoDurationSeconds: 10, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 4: Contesto dell'Organizzazione

Le regole ufficiali estratte direttamente dallo Standard Internazionale per l'abilitazione dell'AIMS:

#### 4.1 Comprendere l'organizzazione e il suo contesto
L'organizzazione **deve individuare le problematiche esterne e interne rilevanti** per il suo scopo e che incidono sulla sua capacità di raggiungere i risultati previsti dal suo sistema di gestione dell'IA.

**Mandato sul Cambiamento Climatico:**
* L'organizzazione **dovrà stabilire se il cambiamento climatico costituisce una questione rilevante** per l'ambiente operativo dell'IA.
* Qualsiasi infrastruttura computationally-intensive (es. clusters di GPU) deve computare gli impatti termici ed emissivi a livello locale.

#### 4.2 Comprendere le esigenze e le aspettative delle parti interessate
L'organizzazione dovrà stabilire:
1. Le parti interessate rilevanti per il sistema di gestione dell'IA;
2. I requisiti pertinenti di tali parti interessate (comprese le autorità regolatore ed i cittadini privati);
3. Quali di questi requisiti saranno affrontati attraverso l'AIMS.

#### 4.3 Determinazione dell'ambito dell'AIMS
L'organizzazione dovrà definire accuratamente i limiti e l'applicabilità del sistema di gestione dell'IA al fine di stabilirne l'ambito di applicazione, che deve essere disponibile sotto forma di **informazione documentata**.`
      },
      { 
        id: "im2", 
        title: "Clausola 5 - Leadership, Politica d'IA e Assegnazione Ruoli", 
        duration: "55 min", 
        videoDurationSeconds: 12, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 5: Leadership e Impegno

#### 5.1 Leadership e impegno dell'Alta Dirigenza
L'alta dirigenza del board deve dimostrare la massima responsabilità delegando autorità ma rimanendo garante dei requisiti. Deve assicurare:
* Che la politica sull'IA e gli obiettivi dell'AIMS siano definiti in modo armonico con l'orientamento aziendale;
* L'integrazione del sistema di intelligenza artificiale nei processi operativi core;
* La disponibilità fissa di risorse adeguate e ruoli chiari.

#### 5.2 Politica sull'IA (Requisiti Mandatori)
L'alta dirigenza deve emettere ed approvare formalmente una **Politica sull'IA** che:
* Sia adeguata allo scopo dell'azienda;
* Fornisca un quadro fisso per la definizione degli obiettivi dell'IA;
* Includa l'impegno esplicito a soddisfare la conformità regolatoria ed i requisiti applicabili;
* Includa l'impegno esplicito al miglioramento continuo.

*La Politica deve essere resa disponibile a tutte le parti interessate con la massima trasparenza, comunicata internamente, e archiviata come informazione documentata.*

#### 5.3 Ruoli, responsabilità e autorità nell'organizzazione
Tutte le responsabilità per ruoli pertinenti (es. DPO, Lead Auditor, Safety Officers) devono essere assegnate dall'ALTA DIRIGENZA e comunicate in modo trasparente.`
      },
      { 
        id: "im3", 
        title: "Clausola 7 - Supporto all'AIMS (Risorse, Competenze e Consapevolezza)", 
        duration: "50 min", 
        videoDurationSeconds: 15, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 7: Supporto

#### 7.1 Risorse per i sistemi di IA
L'organizzazione dovrà determinare e fornire con continuità tutte le risorse umane, finanziarie, hardware e di computazione necessarie per:
* Creazione ed implementazione;
* Funzionamento sicuro e monitoraggio continuo;
* Valutazione periodica degli impatti.

#### 7.2 Competenza degli Auditor e degli sviluppatori
L'organizzazione deve:
* Determinare il set di competenze tecniche necessarie ad auditor, DPO e programmatori incaricati di progettare o monitorare i sistemi IA;
* Garantire che tali soggetti siano competenti sulla base di un'adeguata istruzione, formazione specifica ed accreditamenti;
* Conservare le prove documentate delle competenze acquisite.

#### 7.3 Consapevolezza (Awareness)
Tutto il personale operativo deve essere pienamente consapevole:
1. Della Politica sull'IA aziendale;
2. Del proprio specifico contributo all'efficacia dell'AIMS;
3. Delle implicazioni e rischi derivanti dalla mancata conformità alle regole previste.`
      }
    ]
  },
  {
    id: "risk-impact",
    title: "2. Pianificazione dei Rischi & AI System Impact Assessments (Clausola 6, 8 & A.5)",
    difficulty: "Intermediate",
    duration: "3.5 Ore",
    lessonsCount: 4,
    instructor: "Marialuisa Portaluppi",
    instructorBio: "DPO e Lead Auditor ISO/IEC 42001:2023, Analista Tecnico di Compliance ed esperta di Data Protection e sistemi di intelligenza artificiale.",
    rating: 4.98,
    reviewCount: 218,
    description: "Un'analisi approfondita condotta da Marialuisa Portaluppi sui processi di identificazione, analisi e trattamento dei rischi specifici dei modelli di IA. Imparerai i requisiti dell'AI System Impact Assessment (AISIA) e le misure necessarie a mitigare bias e discriminazioni.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    learningObjectives: [
      "Definire i processi di Valutazione dei Rischi IA (Clausola 6.1.2 / 8.2).",
      "Definire la Dichiarazione di Applicabilità (SoA) conforme alla Clausola 6.1.3.",
      "Pianificare la Valutazione d'Impatto dei Sistemi di IA (AISIA) (Clausola 6.1.4 / 8.4).",
      "Associare controlli della categoria A.5 della Tabella A.1 per mitigare impatti su singoli o società."
    ],
    lessons: [
      { 
        id: "ri1", 
        title: "Clausola 6.1 - Processo di Valutazione e Trattamento dei Rischi IA", 
        duration: "50 min", 
        videoDurationSeconds: 10, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 6.1: Azioni per affrontare rischi e opportunità

#### 6.1.2 Valutazione dei rischi dell'IA
L'organizzazione deve istituire e mantenere un processo di valutazione dei rischi associati all'IA che sia sistematico, ripetibile e comparabile nel tempo.
Il processo deve:
1. Individuare rischi che compromettono gli obiettivi d'IA o etici;
2. Analizzare le conseguenze potenziali per l'azienda, per gli individui interessati e per tutta la società;
3. Determinare la probabilità di accadimento di rischi (allucinazioni, fallimento dei guardrails, attacchi di inversione);
4. Assegnare i corretti livelli di severità.

#### 6.1.3 Trattamento dei rischi dell'IA
L'organizzazione deve:
* Selezionare le opzioni di trattamento (es. mitigazione, trasferimento o accettazione controllata);
* Determinare tutti i controlli necessari dell'Allegato A per mitigare i rischi identificati;
* **SoA (Dichiarazione di Applicabilità):** Redigere un documento formale che elenchi l'inclusione/esclusione di ciascun controllo indicato nella Tabella A.1.`
      },
      { 
        id: "ri2", 
        title: "Clausole 6.2 & 6.3 - Obiettivi dell'IA e Gestione delle Modifiche", 
        duration: "40 min", 
        videoDurationSeconds: 10, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 6.2 & 6.3: Obiettivi e Modifiche

#### 6.2 Obiettivi del sistema di IA
L'organizzazione deve stabilire obiettivi chiari ed espliciti per la conformità e l'efficacia dell'IA a tutti i livelli dell'azienda.
Gli obiettivi dovranno:
* Essere coerenti con la Politica sull'IA;
* Essere misurabili (laddove possibile) utilizzando indicatori tecnici o amministrativi;
* Essere continuamente monitorati, comunicati in modo chiaro e regolarmente aggiornati.

#### 6.3 Pianificazione delle modifiche operative
Qualora l'organizzazione decida di apportare modifiche all'architettura dei modelli o al sistema di gestione (AIMS), tali modifiche dovranno necessariamente essere pianificate, documentate e valutate preventivamente per evitare impatti indesiderati sulle pipeline attive.`
      },
      { 
        id: "ri3", 
        title: "Clausola 8.4 - Esecuzione dell'AI System Impact Assessment (AISIA)", 
        duration: "55 min", 
        videoDurationSeconds: 14, 
        isCompleted: false,
        pdfContent: `### ISO/IEC 42001:2023 - Clausola 8.4: Valutazione dell'Impatto dei Sistemi di IA (AISIA)

La norma richiede espressamente che l'organizzazione definisca una procedura rigorosa per valutare le conseguenze di ciascun sistema di IA:

#### Fasi dell'Impact Assessment (AISIA):
1. **Analisi dello Scopo Previsto:** Quali sono gli utilizzi previsti ed i possibili utilizzi impropri del sistema d'intelligenza artificiale?
2. **Determinazione della Criticità:** Identificare se il modello elabora dati personali (PII), se agisce per decisioni automatiche o se influenza i diritti fondamentali dei cittadini.
3. **Valutazione del Benessere:** Comprendere se il sistema d'IA può minacciare il benessere psicologico o fisico degli individui o dei lavoratori.
4. **Trattamento e Mitigazione degli Impatti:** Definire le contromisure operative immediate per azzerare o minimizzare gli impatti negativi identificati.

*I risultati di ciascun impatto documentato devono essere immutabili e conservati in un archivio sicuro (AIMS Vault).*`
      },
      { id: "ri4", title: "Allegato A.5 - Gestione degli Impatti su Individui, Gruppi e Società", duration: "45 min", videoDurationSeconds: 11, isCompleted: false, pdfContent: "### Allegato A.5 - Valutazione dell'impatto dei sistemi di intelligenza artificiale\n\n#### A.5.2 Processo di Valutazione dell'Impatto\nL'organizzazione dovrà stabilire una procedura strutturata e documentata per valutare in modo continuativo, lungo l'intero ciclo di vita del sistema di IA, le potenziali conseguenze sugli individui (posizioni giuridiche, opportunità di vita, diritti umani, benessere psicofisico) e sulla società.\n\n#### A.5.5 Valutazione dell'impatto sociale\nDocumentare ed esaminare l'impatto sotto il profilo economico, della disinformazione (come la creazione di deepfake), dell'equità algoritmica e della sostenibilità ambientale (consumo energetico)." }
    ]
  },
  {
    id: "lifecycle-controls",
    title: "3. Controlli dell'Allegato A: Ciclo di Vita, Dati & Rapporti (A.6 - A.10)",
    difficulty: "Master",
    duration: "4.8 Ore",
    lessonsCount: 4,
    instructor: "Marialuisa Portaluppi",
    instructorBio: "DPO e Lead Auditor ISO/IEC 42001:2023, Analista Tecnico di Compliance ed esperta di Data Protection e sistemi di intelligenza artificiale.",
    rating: 4.99,
    reviewCount: 302,
    description: "Una panoramica tecnica dei controlli operativi indicati in Allegato A. Tratteremo la tracciabilità delle pipeline di sviluppo (A.6), la gestione e qualità dei dati d'addestramento (A.7), la trasparenza (A.8), l'uso previsto (A.9) e la gestione di terze parti e clienti (A.10).",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
    learningObjectives: [
      "Controllare la tracciabilità del ciclo di vita del modello secondo i target A.6.",
      "Implementare procedure di audit della qualità dei dati e conformità d'uso secondo A.7.",
      "Configurare la segnalazione di problemi conforme al controllo A.3.3.",
      "Gestire le responsabilità e la supply chain con fornitori e partner (A.10.2 / A.10.3)."
    ],
    lessons: [
      { id: "lc1", title: "Allegato A.6 - Controllo del Ciclo di Vita e Registrazione degli Eventi", duration: "60 min", videoDurationSeconds: 15, isCompleted: false, pdfContent: "### Allegato A.6 - Ciclo di vita del sistema di intelligenza artificiale\n\n#### A.6.1.2 Obiettivi per lo sviluppo responsabile\nL'organizzazione deve identificare e documentare i criteri etici e di sicurezza aziendali per uno sviluppo responsabile dell'IA.\n\n#### A.6.2.3 Documentazione della progettazione e sviluppo\nDocumentare rigorosamente le scelte architetturali, i componenti hardware, l'algoritmo di apprendimento prediletto, e le minacce considerate (compresi avvelenamento dati o furto del modello).\n\n#### A.6.2.8 Logging e Registrazione Eventi\nAbilitare la registrazione automatica e sicura degli eventi durante il funzionamento attivo (runtime) del modello d'IA." },
      { id: "lc2", title: "Allegato A.7 - Qualità dei Dati, Provenienza e Preparazione", duration: "65 min", videoDurationSeconds: 16, isCompleted: false, pdfContent: "### Allegato A.7 - Dati per i sistemi di intelligenza artificiale\n\n#### A.7.4 Qualità dei Dati\nStabilire standard precisi per verificare l'integrità e la rappresentatività biologica dei dati d'addestramento e test, minimizzando la presenza di bias e distorsioni discriminatore.\n\n" +
                  "#### A.7.5 Provenienza dei Dati (Data Lineage)\nStabilire una tracciabilità trasparente ed immutabile per registrare da dove provengono i dataset estratti, la catena di custodia e i consensi d'uso.\n\n" +
                  "#### B.7.6 Criteri di Preparazione dei Dati\nStandardizzare i processi di pulizia dei vettori, normalizzazione delle scale statistiche, imputazione delle voci mancanti e normalizzazione." },
      { id: "lc3", title: "Allegato A.8 & A.9 - Trasparenza, Informazioni Utenti e Uso Responsabile", duration: "55 min", videoDurationSeconds: 15, isCompleted: false, pdfContent: "Tutte le informazioni sulla trasparenza per gli utenti sono descritte nei controlli A.8 e A.9. L'organizzazione deve informare gli utenti quando interagiscono con un sistema di IA, fornire istruzioni chiare sull'accuratezza e precisione dei risultati e istruirli su come e quando ignorare gli output del sistema per mitigare i rischi." },
      { id: "lc4", title: "Allegato A.10 & Clausola 9 - Gestione Partner/Fornitori e Programma d'Audit", duration: "50 min", videoDurationSeconds: 14, isCompleted: false, pdfContent: "La Clausola 9 impone audit interni sistematici e programmati per verificare la conformità costante, integrando il monitoraggio dei fornitori (A.10.3) e dei contratti stipulati con i partner tecnologici." }
    ]
  }
];

export const SHADES_SHOWROOM: CosmeticProduct[] = [
  // Governance
  { id: "g1", category: "complexion", brand: "Controlli A.2 / A.3", name: "Politica dell'IA Responsabile", shade: "Mandatorio", hexColor: "#EF4444", description: "Definire formalmente una politica d'IA etica, approvata dalla leadership, che vieti pratiche discriminatorie e garantisca la sicurezza aziendale (A.2.2)." },
  { id: "g2", category: "complexion", brand: "Controlli A.3", name: "Ruoli e Tracciabilità Governance", shade: "Critico", hexColor: "#F97316", description: "Assegnazione chiara dei ruoli legati al rilascio, monitoraggio e approvazione formale di ciascun sistema di IA (A.3.2)." },
  { id: "g3", category: "complexion", brand: "Controlli A.3.3", name: "Procedura di Segnalazione Problematiche", shade: "Consigliato", hexColor: "#3B82F6", description: "Definire e attuare una procedura operativa interna di Whistleblowing/Segnalazione per problematizzare violazioni nel ciclo di vita dell'IA." },
  
  // Ciclo di vita
  { id: "l1", category: "eyes", brand: "Controlli A.6.2", name: "Documentazione della Progettazione", shade: "Mandatorio", hexColor: "#EF4444", description: "Documentare rigorosamente ogni fase del ciclo di vita (progettazione, sviluppo sulla base degli obiettivi e specifiche) del modello di IA." },
  { id: "l2", category: "eyes", brand: "Controlli A.6.2.8", name: "Registrazione dei Registri Eventi (Logging)", shade: "Critico", hexColor: "#F97316", description: "Abilitare registri automatici di sistema per tracciare input, risposte, log degli eventi, e interazioni utente quando il sistema è in uso." },
  { id: "l3", category: "eyes", brand: "Controlli A.6.2.6", name: "Funzionamento e Monitoraggio Continuo", shade: "Consigliato", hexColor: "#3B82F6", description: "Fornire elementi minimi per il funzionamento continuo: monitoraggio delle prestazioni tecniche, manutenzioni, riparazioni e assistenza." },

  // Valutazioni d'Impatto
  { id: "i1", category: "cheeks", brand: "Controlli A.5.2", name: "Processo di Valutazione d'Impatto (AISIA)", shade: "Mandatorio", hexColor: "#EF4444", description: "Condurre valutazioni d'impatto stabilendo le potenziali conseguenze del sistema di IA su individui, gruppi di individui e sulla società." },
  { id: "i2", category: "cheeks", brand: "Controlli A.5.5", name: "Valutazione dell'Impatto Sociale dell'IA", shade: "Critico", hexColor: "#F97316", description: "Valutare e documentare gli impatti legati alla sostenibilità ambientale, emissioni hardware, e impatti di genere o demografici." },
  { id: "i3", category: "cheeks", brand: "Controlli A.8.3", name: "Canali di Segnalazione Esterna dei Danni", shade: "Consigliato", hexColor: "#3B82F6", description: "Fornire alle parti interessate o agli utenti esterni gli strumenti per segnalare impatti negativi o valutazioni ingiuste." },

  // Gestione Dati
  { id: "d1", category: "lips", brand: "Controlli A.7.4", name: "Qualità dei Dati per Sistemi IA", shade: "Mandatorio", hexColor: "#EF4444", description: "Verificare e documentare i requisiti per la qualità dei dati di addestramento, validazione e test (accuratezza, rappresentatività, assenza di tossicità)." },
  { id: "d2", category: "lips", brand: "Controlli A.7.5", name: "Tracciabilità della Provenienza (Data Lineage)", shade: "Critico", hexColor: "#F97316", description: "Definire e documentare un processo per registrare la provenienza dei dataset utilizzati nei sistemi d'intelligenza artificiale." },
  { id: "d3", category: "lips", brand: "Controlli A.7.6", name: "Criteri di Preparazione dei Dati", shade: "Consigliato", hexColor: "#3B82F6", description: "Documentare i metodi e le formule di trasformazione dei dati: normalizzazione, pulizia voci mancanti e normalizzazione statistica." }
];

export const CERTIFICATE_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    question: "Quale importante fattore geopolitico/globale deve essere stabilito a livello di contesto aziendale secondo la Clausola 4.1 della norma ISO/IEC 42001:2023?",
    options: [
      "Se il valore delle quote azionarie crescerà",
      "Se il cambiamento climatico costituisce una questione rilevante per l'organizzazione",
      "Il livello massimo di tassazione nazionale sui servizi Cloud",
      "L'adozione esclusiva della lingua inglese in tutti i log interni"
    ],
    correctIndex: 1,
    explanation: "La Clausola 4.1 dello standard ISO/IEC 42001:2023 specifica che 'l'organizzazione dovrà stabilire se il cambiamento climatico costituisce una questione rilevante' all'interno delle problematiche esterne e interne."
  },
  {
    id: "q2",
    question: "Che cos'è la 'Dichiarazione di Applicabilità' (Statement of Applicability) nell'AIMS (Clausola 6.1.3 f)?",
    options: [
      "Il listino prezzi delle licenze d'uso del modello IA",
      "La documentazione di tutti i controlli necessari dell'Allegato A con la relativa giustificazione dell'inclusione o esclusione",
      "Un'autocertificazione informale e non vincolante firmata dal team IT",
      "Un documento che descrive solo la densità energetica dei rack delle GPU"
    ],
    correctIndex: 1,
    explanation: "La Clausola 6.1.3 f esplicita che l'organizzazione deve produrre una dichiarazione di applicabilità (SoA) che contenga i controlli necessari dell'Allegato A e fornisca una giustificazione per la loro inclusione o esclusione."
  },
  {
    id: "q3",
    question: "Quale function deve assolvere il meccanismo di segnalazione dei problemi specificato dal controllo A.3.3 (Organizzazione Interna)?",
    options: [
      "Inoltrare tutti i bug di programmazione su forum pubblici online per una rassegna aperta",
      "Fornire opzioni di riservatezza/anonimato, tutela dalle ritorsioni e personale qualificato per investigare le problematiche dei sistemi IA",
      "Segnalare unicamente i malfunzionamenti hardware dei condizionatori d'aria",
      "Interrompere o mandare in blocco l'intera infrastruttura informatica alla prima anomalia di prompt"
    ],
    correctIndex: 1,
    explanation: "Il controllo A.3.3 e la guida B.3.3 specificano che il sistema di segnalazione deve proteggere chi segnala (tutela dalle ritorsioni), supportare anomalie del ciclo di vita dell'IA, garantire l'anonimato ed essere gestito da personale qualificato."
  },
  {
    id: "q4",
    question: "Conformemente ai controlli A.7 (Dati per i sistemi di IA), quale trattamento è richiesto per lo screening dei dataset d'addestramento?",
    options: [
      "Escludere qualsiasi forma di annotazione o metadatazione per risparmiare risorse di storage",
      "Considerare criteri di accuratezza, leggibilità, rappresentatività, gestione dei bias discriminatori e tracciabilità della provenienza dei dati",
      "Utilizzare solo dati estratti casualmente dal web senza verificare diritti o licenze d'uso",
      "Permettere l'accesso non protetto e non autenticato ai dati sensibili dell'addestramento"
    ],
    correctIndex: 1,
    explanation: "I requisiti di controllo della categoria A.7 specificano che per i dati di addestramento è mandatorio verificare la qualità, la provenienza (data lineage A.7.5) e prevenire bias discriminatori involontari (A.7.4)."
  }
];

export const MODEL_PRESETS: LookPreset[] = [
  {
    id: "sunset-aura",
    name: "Generatore IA Generativo / LLM Agent",
    vibe: "Sistema basato su modelli linguistici di grandi dimensioni per assistenza clienti finanziaria.",
    lookImage: "sunset_aura_glam",
    skinTone: "Deep Transformer LLM",
    eyeSelection: "Amber Stream",
    shadowColor: "#EF4444", // Critical Red (e.g. strict firewall)
    blushColor: "#F59E0B", // Warning Gold
    lipColor: "#D4AF37", // AIMS Accent
    eyelinerStyle: "Classic Wing", // Guardrails classic
    description: "Un profilo di sistema ottimizzato per assistenti virtuali intelligenti operanti in domini informativi o transazionali."
  },
  {
    id: "editorial-espresso",
    name: "Computer Vision & Sicurezza Monitorata",
    vibe: "Sistema predittivo di analisi flussi video e classificazione real-time su nodi Edge ad altissima velocità.",
    lookImage: "editorial_espresso_glam",
    skinTone: "Convolutional CNN",
    eyeSelection: "Green Matrix",
    shadowColor: "#10B981", // Safe Active Shield
    blushColor: "#EF4444", // High Alert
    lipColor: "#1E293B", // Dark Core
    eyelinerStyle: "Dramatic Cat", // Strict physical firewall
    description: "Idoneo ad applicazioni industriali, robotica autonoma e videosorveglianza ad alto tasso di tracciabilità operativa."
  },
  {
    id: "classic-rosewood",
    name: "Predittivo Finanziario Credit scoring",
    vibe: "Modello statistico strutturato per erogazione del credito e conformità antiriciclaggio ad alto rischio.",
    lookImage: "classic_rosewood_glam",
    skinTone: "Random Forest Decision Trees",
    eyeSelection: "Blue Glow",
    shadowColor: "#3B82F6", // Balanced Security Shield
    blushColor: "#10B981", // Green status
    lipColor: "#AE6E64", // Warm copper gateway
    eyelinerStyle: "Soft Smudged", // Soft filter gating
    description: "Dedicato al settore bancario con algoritmi decisionali deterministici per garantire l'explanability totale."
  }
];
