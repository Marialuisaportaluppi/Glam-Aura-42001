import { useState, useEffect, useRef, ReactNode } from "react";
import logoAcademy from "./glam_aura_logo_academy_bianco.png";
import { 
  BookOpen, 
  Sparkles, 
  Award, 
  Play, 
  Pause, 
  CheckCircle, 
  Check, 
  Lock, 
  Plus, 
  Trash2, 
  Star, 
  Clock, 
  ArrowRight, 
  User, 
  AlertCircle,
  Undo,
  Film,
  Shield,
  ShieldAlert,
  Terminal,
  Printer,
  Search,
  FileText,
  Filter,
  Download,
  Highlighter,
  Edit3
} from "lucide-react";
import VirtualModel from "./components/VirtualModel";
import AiConsultant from "./components/AiConsultant";
import { MASTERCLASSES, SHADES_SHOWROOM, CERTIFICATE_QUIZ, MODEL_PRESETS, AIMS_GLOSSARY } from "./data";
import { Course, Lesson, CosmeticProduct, GlossaryEntry, StudyNote } from "./types";

const VOCE_NARRANTE_TRACKS = [
  {
    slide: "SLIDE 01",
    title: "Introduzione",
    text: "L'adozione della norma ISO/IEC 42001 non è un mero esercizio di conformità, ma una decisione strategica fondamentale per la vostra organizzazione. L'obiettivo di questo modulo è fornirvi gli strumenti per implementare un Sistema di Gestione dell'IA che non funga da freno, ma da acceleratore per un'innovazione responsabile. A differenza dei sistemi IT tradizionali, l'IA presenta sfide uniche: opacità decisionale, dipendenza dai dati e apprendimento continuo che modifica il comportamento del sistema nel tempo. Il vostro ruolo come Top Management è trovare il punto di equilibrio ottimale tra governance e innovazione."
  },
  {
    slide: "SLIDE 02",
    title: "Leadership e Impegno",
    text: "Secondo il requisito 5.1, il vostro impegno deve essere visibile e proattivo. Non si limita alla firma di una policy; la norma sottolinea l'importanza di modellare attivamente una cultura organizzativa che abbracci l'IA in modo responsabile. Siete chiamati a garantire che gli obiettivi dell'AIMS siano integrati nei processi di business core e che le risorse — finanziarie, tecniche e umane — siano effettivamente disponibili."
  },
  {
    slide: "SLIDE 03",
    title: "La AI Policy",
    text: "La AI Policy è la \"costituzione\" del vostro approccio all'IA. Ai sensi della clausola 5.2, deve fornire un quadro chiaro per stabilire i vostri obiettivi, assicurando coerenza con i valori aziendali. È fondamentale che questo documento non rimanga un exercise teorico: deve essere comunicato a tutti i livelli e reso disponibile alle parti interessate quando opportuno."
  },
  {
    slide: "SLIDE 04",
    title: "Annex A.2 e B.2",
    text: "Le linee guida degli Annex A e B chiariscono che una policy efficace deve essere informata dalla vostra specifica propensione al rischio e dall'impatto sulle parti interessate. Un aspetto cruciale è la definizione di processi per la gestione delle deviazioni: come deve reagire l'organizzazione quando non è possibile soddisfare i criteri della policy?"
  },
  {
    slide: "SLIDE 05",
    title: "Ruoli e Responsabilità",
    text: "Per garantire l'efficacia della governance, il requisito 5.3 impone un'assegnazione inequivocabile di responsabilità e autorità. Siete voi a dover definire chi avrà il compito di assicurare la conformità al sistema e chi dovrà monitorarne costantemente i risultati, permettendovi di esercitare la supervisione strategica basandovi su dati oggettivi e performance misurabili."
  },
  {
    slide: "SLIDE 06",
    title: "Domini Critici di Supervisione",
    text: "Entrando nel dettaglio operativo, la guida B.3.2 identifica aree specifiche dove l'assenza di un responsabile chiaro rappresenta un rischio critico. Oltre alla gestione tecnica, è imperativo definire ruoli per la Privacy, la Security e la Safety, poiché l'IA può avere impatti diretti sulla sicurezza fisica e sul benessere delle persone."
  },
  {
    slide: "SLIDE 07",
    title: "Meccanismi di Segnalazione",
    text: "La norma ISO 42001 richiede l'istituzione di un canale formale per la segnalazione di preoccupazioni etiche o tecniche legate all'IA. Per il Top Management, questo è un sensore critico per intercettare rischi prima che diventino crisi. La protezione dalle ritorsioni deve essere estesa non solo a chi segnala, ma anche a chi conduce le investigazioni."
  },
  {
    slide: "SLIDE 08",
    title: "Conclusioni",
    text: "In conclusione, la governance dell'IA non è un onere burocratico, ma il presupposto per una crescita sostenibile. Un AIMS robusto vi permette di generare evidenza documentale della vostra responsabilità e trasparenza verso clienti, autorità e partner. Una leadership forte e una policy chiara sono gli asset che trasformeranno la governance in un generatore di fiducia nell'era dell'IA."
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"curriculum" | "lab" | "oracle" | "showroom" | "exam">("curriculum");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("ims-fundamentals");
  const [selectedLessonId, setSelectedLessonId] = useState<string>("im1");
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [makeupKit, setMakeupKit] = useState<string[]>([]);
  
  // Custom mode to toggle between simulated Video and official PDF text
  const [curriculumContentMode, setCurriculumContentMode] = useState<"video" | "pdf">("pdf");

  // Search and filter for ISO 42001 Glossary
  const [glossarySearch, setGlossarySearch] = useState<string>("");
  const [selectedGlossaryClause, setSelectedGlossaryClause] = useState<string>("all");

  // Simulated ISO Interactive Progress
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Toggle study view mode between embedded PDF and manual syllabus notes
  const [studyViewType, setStudyViewType] = useState<"pdf" | "text">("pdf");

  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      // Filter Italian voices
      const italian = voices.filter(v => v.lang.startsWith("it"));
      setAvailableVoices(italian);

      if (italian.length > 0) {
        // Find best female italian voice
        const femaleKeywords = ["gemma", "elsa", "alice", "paola", "federica", "cosmopolitan", "samantha", "sara", "lucia", "female", "femm"];
        let defaultVoice = null;
        for (const kw of femaleKeywords) {
          const matched = italian.find(v => v.name.toLowerCase().includes(kw));
          if (matched) {
            defaultVoice = matched;
            break;
          }
        }
        if (!defaultVoice) {
          defaultVoice = italian.find(v => v.name.toLowerCase().includes("google") || v.name.toLowerCase().includes("microsoft")) || italian[0];
        }
        if (defaultVoice) {
          setSelectedVoiceName(defaultVoice.name);
        }
      }
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const getPdfUrlForLesson = (lId: string, cId: string) => {
    let baseUrl = "/The_AI_Governance_Blueprint.pdf";
    let page = 1;

    if (cId === "ims-fundamentals") {
      baseUrl = "/The_AI_Governance_Blueprint.pdf";
      if (lId === "im1") page = 1;
      else if (lId === "im2") page = 5;
      else if (lId === "im3") page = 9;
    } else if (cId === "risk-impact") {
      baseUrl = "/Strategic_AI_Governance.pdf";
      if (lId === "ri1") page = 1;
      else if (lId === "ri2") page = 4;
      else if (lId === "ri3") page = 8;
      else if (lId === "ri4") page = 11;
    } else { // lifecycle-controls
      if (lId === "lc1" || lId === "lc2") {
        baseUrl = "/The_AI_Governance_Blueprint.pdf";
        page = lId === "lc1" ? 12 : 16;
      } else {
        baseUrl = "/Strategic_AI_Governance.pdf";
        page = lId === "lc3" ? 14 : 18;
      }
    }

    return `${baseUrl}#page=${page}`;
  };

  // Quiz States
  const [quizAnswers, setQuizAnswers] = useState<{ [qId: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [studentName, setStudentName] = useState<string>("");
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const [isPaying, setIsPaying] = useState<boolean>(false);

  // Narrative Audio Player States
  const [currentAudioIndex, setCurrentAudioIndex] = useState<number>(0);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [audioProgress, setAudioProgress] = useState<number>(0);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startNarrativeAudio = (index: number, speed: number) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    
    // Cancel active playback
    window.speechSynthesis.cancel();
    if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    
    const track = VOCE_NARRANTE_TRACKS[index];
    const utterance = new SpeechSynthesisUtterance(track.text);
    utterance.lang = "it-IT";
    utterance.rate = speed;
    
    // Find designated premium/selected italian voice
    const voices = window.speechSynthesis.getVoices();
    let preferredVoice = voices.find(v => v.name === selectedVoiceName);
    if (!preferredVoice) {
      preferredVoice = voices.find(v => v.lang.startsWith("it"));
    }
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.onend = () => {
      setAudioPlaying(false);
      setAudioProgress(100);
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };

    utterance.onerror = () => {
      setAudioPlaying(false);
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
    
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    
    // Simulate audio progress bar
    let elapsedTime = 0;
    const wordCount = track.text.split(" ").length;
    // Average reading rate: 130 words per minute (~2.1 words/sec)
    const estimatedDurationSec = (wordCount / 2.1) / speed;
    
    setAudioProgress(0);
    audioIntervalRef.current = setInterval(() => {
      elapsedTime += 1.0;
      const progressPercent = Math.min(100, Math.round((elapsedTime / estimatedDurationSec) * 100));
      setAudioProgress(progressPercent);
      if (elapsedTime >= estimatedDurationSec) {
        if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      }
    }, 1000);
  };

  const stopNarrativeAudio = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    setAudioPlaying(false);
  };

  // Cleanup TTS on unmount
  useEffect(() => {
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Control Policy Filter
  const [showroomFilter, setShowroomFilter] = useState<string>("all");

  // Study Notes Feature States
  const [studyNotes, setStudyNotes] = useState<StudyNote[]>([]);
  const [selectedTextForNote, setSelectedTextForNote] = useState<string>("");
  const [noteInputText, setNoteInputText] = useState<string>("");
  const [noteColor, setNoteColor] = useState<"golden" | "rose" | "emerald">("golden");

  // Selection objects
  const selectedCourse = MASTERCLASSES.find((c) => c.id === selectedCourseId) || MASTERCLASSES[0];
  const selectedLesson = selectedCourse.lessons.find((l) => l.id === selectedLessonId) || selectedCourse.lessons[0];

  // Load from localStorage if present
  useEffect(() => {
    const savedCompleted = localStorage.getItem("aura_completed_lessons");
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted));

    const savedKit = localStorage.getItem("aura_makeup_kit");
    if (savedKit) setMakeupKit(JSON.parse(savedKit));

    const savedName = localStorage.getItem("aura_student_name");
    if (savedName) setStudentName(savedName);

    const savedPaid = localStorage.getItem("aura_premium_paid");
    if (savedPaid) setIsPaid(savedPaid === "true");

    const savedNotes = localStorage.getItem("glamaura_study_notes");
    if (savedNotes) {
      try {
        setStudyNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.error("Error parsing saved study notes", e);
      }
    }
  }, []);

  // Save to localStorage helper
  const updateCompletedLessons = (list: string[]) => {
    setCompletedLessons(list);
    localStorage.setItem("aura_completed_lessons", JSON.stringify(list));
  };

  const saveStudyNotes = (nextNotes: StudyNote[]) => {
    setStudyNotes(nextNotes);
    localStorage.setItem("glamaura_study_notes", JSON.stringify(nextNotes));
  };

  const handleCreateNote = () => {
    if (!selectedTextForNote.trim()) return;

    const newNote: StudyNote = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      lessonId: selectedLessonId,
      highlightedText: selectedTextForNote.trim(),
      noteText: noteInputText.trim() ? noteInputText.trim() : undefined,
      color: noteColor,
      createdAt: Date.now()
    };

    const nextNotes = [newNote, ...studyNotes];
    saveStudyNotes(nextNotes);
    
    // reset draft fields
    setSelectedTextForNote("");
    setNoteInputText("");
  };

  const handleDeleteNote = (noteId: string) => {
    const nextNotes = studyNotes.filter(n => n.id !== noteId);
    saveStudyNotes(nextNotes);
  };

  // Render lesson text with student study highlights applied
  const renderContentWithHighlights = (text: string) => {
    const lessonNotes = studyNotes.filter((n) => n.lessonId === selectedLessonId);
    if (lessonNotes.length === 0) return text;

    interface HighlightInterval {
      start: number;
      end: number;
      note: StudyNote;
    }

    const intervals: HighlightInterval[] = [];

    for (const note of lessonNotes) {
      const searchStr = note.highlightedText;
      if (!searchStr || searchStr.trim().length === 0) continue;
      
      let idx = text.indexOf(searchStr);
      while (idx !== -1) {
        // Prevent duplicate intervals for the exact same position if there's multiple matching notes
        const alreadyExists = intervals.some(
          (item) => item.start === idx && item.end === idx + searchStr.length
        );
        if (!alreadyExists) {
          intervals.push({
            start: idx,
            end: idx + searchStr.length,
            note,
          });
        }
        idx = text.indexOf(searchStr, idx + 1);
      }
    }

    if (intervals.length === 0) return text;

    // Sort intervals by start ascending, then by length descending
    intervals.sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start;
      return (b.end - b.start) - (a.end - a.start);
    });

    // Merge/filter out overlapping intervals (keep the first/widest ones)
    const activeIntervals: HighlightInterval[] = [];
    let currentEnd = -1;

    for (const interval of intervals) {
      if (interval.start >= currentEnd) {
        activeIntervals.push(interval);
        currentEnd = interval.end;
      }
    }

    // Slice string into elements
    const elements: ReactNode[] = [];
    let lastIndex = 0;

    activeIntervals.forEach((interval, index) => {
      // Add text before highlight
      if (interval.start > lastIndex) {
        elements.push(text.substring(lastIndex, interval.start));
      }

      // Base color style configurations
      let colorClass = "bg-[#D4AF37]/35 text-white border-b border-[#D4AF37]";
      if (interval.note.color === "rose") {
        colorClass = "bg-rose-500/30 text-white border-b border-rose-500";
      } else if (interval.note.color === "emerald") {
        colorClass = "bg-[#10b981]/30 text-white border-b border-[#10b981]";
      }

      // Add actual highlighted tag element
      elements.push(
        <mark
          key={`hl-${interval.note.id}-${index}`}
          className={`${colorClass} rounded px-1 relative cursor-help inline group transition-colors duration-200`}
          title={interval.note.noteText ? `Appunto: ${interval.note.noteText}` : "Testo evidenziato dal lettore"}
        >
          {text.substring(interval.start, interval.end)}
          {interval.note.noteText && (
            <span className="ml-1 text-[9px] uppercase tracking-normal bg-[#18181b]/95 text-[#D4AF37] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 font-sans whitespace-nowrap align-middle border border-white/5 font-bold shadow">
              📝 nota
            </span>
          )}
        </mark>
      );

      lastIndex = interval.end;
    });

    // Add remaining tail text
    if (lastIndex < text.length) {
      elements.push(text.substring(lastIndex));
    }

    return elements;
  };

  const toggleMakeupKit = (productId: string) => {
    let nextKit = [...makeupKit];
    if (nextKit.includes(productId)) {
      nextKit = nextKit.filter((id) => id !== productId);
    } else {
      nextKit.push(productId);
    }
    setMakeupKit(nextKit);
    localStorage.setItem("aura_makeup_kit", JSON.stringify(nextKit));
  };

  const clearMakeupKit = () => {
    setMakeupKit([]);
    localStorage.removeItem("aura_makeup_kit");
  };

  // Video Streaming Simulator for Audit Sessions
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setPlayProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            // Auto complete lesson
            if (!completedLessons.includes(selectedLessonId)) {
              updateCompletedLessons([...completedLessons, selectedLessonId]);
            }
            return 100;
          }
          return prev + 10; // Simulates quick finish in ~10 seconds
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, selectedLessonId, completedLessons]);

  // Handle lesson changes
  const switchLesson = (lessonId: string) => {
    setIsPlaying(false);
    setPlayProgress(0);
    setSelectedLessonId(lessonId);
  };

  const handleDownloadPDF = (lesson: Lesson) => {
    const docTitle = `Dispensa Didattica Ufficiale - ${lesson.title}`;
    const cleanContent = lesson.pdfContent || `Questa lezione approfondisce gli aspetti pratici e i controlli normativi per la lezione "${lesson.title}".`;
    
    // Generiamo una pagina HTML perfettamente impaginata in stile certificato accademico di lusso, usabile per fare "Stampa -> Salva come PDF"
    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${docTitle}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Inter:wght@400;500;650;800&family=JetBrains+Mono:wght@400;700&display=swap');
    
    body {
      font-family: "Inter", sans-serif;
      line-height: 1.7;
      color: #1c1917;
      max-width: 820px;
      margin: 0 auto;
      padding: 50px 35px;
      background-color: #fcfbfa;
    }
    
    .certificate-border {
      border: 3px double #D4AF37;
      padding: 40px;
      background-color: #ffffff;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      border-radius: 12px;
    }
    
    .header {
      border-bottom: 2px solid #D4AF37;
      padding-bottom: 24px;
      margin-bottom: 35px;
      text-align: center;
    }
    
    .badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      color: #b08c00;
      background-color: #fffbeb;
      border: 1px solid #fde68a;
      padding: 6px 14px;
      border-radius: 6px;
      display: inline-block;
      margin-bottom: 16px;
      font-weight: 700;
    }
    
    h1 {
      font-family: 'Cinzel', serif;
      font-size: 26px;
      margin: 0 0 10px 0;
      color: #171412;
      font-weight: 800;
      letter-spacing: -0.01em;
    }
    
    .subtitle {
      font-size: 13px;
      color: #57534e;
      margin: 0;
      font-family: 'JetBrains Mono', monospace;
      letter-spacing: -0.02em;
    }
    
    .content-box {
      font-family: "Inter", sans-serif;
      font-size: 14.5px;
      color: #292524;
      text-align: justify;
      margin-top: 15px;
    }

    .content-box h3, .content-box h4 {
      font-family: 'Cinzel', serif;
      color: #171412;
      margin-top: 25px;
      margin-bottom: 12px;
      border-left: 3px solid #D4AF37;
      padding-left: 10px;
    }
    
    .content-box p {
      margin-bottom: 18px;
    }

    .content-box ul {
      margin-bottom: 18px;
      padding-left: 20px;
    }

    .content-box li {
      margin-bottom: 8px;
    }
    
    .footer {
      margin-top: 60px;
      border-top: 1px solid #e7e5e4;
      padding-top: 25px;
      font-size: 11px;
      text-align: center;
      color: #78716c;
      font-family: 'JetBrains Mono', monospace;
    }
    
    .btn-print {
      margin-bottom: 30px;
      padding: 12px 24px;
      background-color: #D4AF37;
      color: #000000;
      border: 1px solid #c49c27;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 850;
      font-family: 'Inter', sans-serif;
      text-transform: uppercase;
      font-size: 11px;
      letter-spacing: 0.08em;
      transition: all 0.2s ease;
      box-shadow: 0 4px 6px -1px rgba(212, 175, 55, 0.2);
    }

    .btn-print:hover {
      background-color: #c49c27;
      box-shadow: 0 6px 12px -1px rgba(212, 175, 55, 0.3);
    }
    
    @media print {
      .btn-print {
        display: none;
      }
      body {
        padding: 0;
        background: #ffffff;
      }
      .certificate-border {
        border: none;
        box-shadow: none;
        padding: 0;
      }
    }
  </style>
  <script>
    function triggerPrint() {
      window.print();
    }
  </script>
</head>
<body>
  <div style="text-align: center;">
    <button class="btn-print" onclick="triggerPrint()">Salva o Stampa come PDF ufficale</button>
  </div>
  <div class="certificate-border">
    <div class="header" style="background-color: #0d0c0a; padding: 30px; border-radius: 12px; margin-bottom: 30px; text-align: center;">
      <div style="margin-bottom: 20px;">
        <img src="/src/glam_aura_logo_academy_bianco.png" style="height: 48px; object-fit: contain;" alt="Glam Aura Logo" />
      </div>
      <div class="badge font-bold" style="color: #D4AF37; background-color: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.3); margin-bottom: 12px;">Glam Aura Academy &bull; Dispensa di Studio ISO/IEC 42001</div>
      <h1 style="color: #ffffff; font-family: 'Cinzel', serif; font-size: 24px; margin: 0 0 8px 0; font-weight: 800;">${lesson.title}</h1>
      <p class="subtitle" style="color: #a8a29e; font-size: 11px;">Materiale di studio ad uso personale &bull; Standard ISO/IEC 42001:2023</p>
    </div>
    
    <div class="content-box">
      <!-- We parse very basic markdown elements so it looks beautiful and clean -->
      ${cleanContent
        .replace(/### (.*)/g, '<h3>$1</h3>')
        .replace(/#### (.*)/g, '<h4>$1</h4>')
        .replace(/\\n/g, '<br/>')
        .split('\n')
        .map(paragraph => {
          if (paragraph.trim().startsWith('*') || paragraph.trim().startsWith('-')) {
            return '<li>' + paragraph.replace(/^[\s*\-]+/, '').trim() + '</li>';
          }
          if (paragraph.trim().startsWith('1.') || paragraph.trim().startsWith('2.') || paragraph.trim().startsWith('3.') || paragraph.trim().startsWith('4.')) {
            return '<p style="padding-left:14px;"><strong>' + paragraph.substr(0,2) + '</strong> ' + paragraph.substr(2).trim() + '</p>';
          }
          if (paragraph.trim().length === 0) return '';
          if (paragraph.includes('<h3>') || paragraph.includes('<h4>') || paragraph.includes('<li>')) return paragraph;
          return '<p>' + paragraph + '</p>';
        })
        .join('\n')
      }
    </div>

    <div class="footer">
      Documento ad uso didattico di: <strong>luisa.portaluppi@gmail.com</strong><br/>
      Portale di Studio Glam Aura &bull; Generato in tempo reale il ${new Date().toLocaleDateString('it-IT')}
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${lesson.id.toUpperCase()}_DISPENSA_${lesson.title.replace(/[^a-zA-Z0-9]/g, "_")}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadDocStrategic = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Governance Strategica dell'IA - ISO/IEC 42001</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Inter:wght@400;500;650;800&family=JetBrains+Mono:wght@400;700&display=swap');
    body {
      font-family: "Inter", sans-serif;
      background-color: #0d0c0a;
      color: #e5e5e5;
      padding: 40px 20px;
      margin: 0;
    }
    .slide-deck {
      max-width: 900px;
      margin: 0 auto;
    }
    .slide {
      background-color: #141311;
      border: 1px solid #D4AF37;
      border-radius: 12px;
      padding: 40px;
      margin-bottom: 40px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      position: relative;
      page-break-after: always;
      min-height: 480px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .slide-header {
      border-bottom: 1px solid rgba(212,175,55,0.2);
      padding-bottom: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .slide-title {
      font-family: 'Cinzel', serif;
      color: #D4AF37;
      font-size: 22px;
      margin: 0;
    }
    .slide-num {
      font-family: 'JetBrains Mono', monospace;
      color: #8c8270;
      font-size: 11px;
    }
    .slide-body {
      flex: 1;
      margin-top: 25px;
      font-size: 13.5px;
      line-height: 1.6;
    }
    .emphasis {
      color: #D4AF37;
      font-weight: bold;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 15px;
    }
    .grid-box {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(212,175,55,0.1);
      padding: 15px;
      border-radius: 8px;
    }
    .grid-title {
      color: #D4AF37;
      font-family: 'Cinzel', serif;
      font-size: 14px;
      margin-bottom: 8px;
    }
    .slide-footer {
      border-top: 1px solid rgba(255,255,255,0.05);
      padding-top: 15px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #8c8270;
      font-family: 'JetBrains Mono', monospace;
    }
    .btn-print {
      display: block;
      width: fit-content;
      margin: 0 auto 30px auto;
      padding: 12px 24px;
      background-color: #D4AF37;
      color: #000;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 12px;
    }
    @media print {
      .btn-print { display: none; }
      body { background-color: #fff; color: #000; padding: 0; }
      .slide { border: 2px solid #000; background: #fff; box-shadow: none; margin: 0; page-break-after: always; min-height: 100%; }
      .grid-box { background: #fff; border: 1px solid #111; }
      .slide-title { color: #000; }
      .emphasis { color: #000; }
    }
  </style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">Salva o Stampa PDF</button>
  <div class="slide-deck">
    <!-- Slide 1 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">GLAM AURA ACADEMY</span>
        <span class="slide-num">SLIDE 1 / 16</span>
      </div>
      <div class="slide-body" style="text-align: center; display:flex; flex-direction:column; justify-content:center; align-items:center;">
        <img src="/src/glam_aura_logo_academy_bianco.png" style="height: 48px; margin-bottom: 24px; object-fit: contain;" alt="Glam Aura Logo" />
        <h1 style="font-family:'Cinzel', serif; color:#D4AF37; font-size:32px; margin-bottom:15px;">Governance Strategica dell'IA</h1>
        <p style="font-family:'JetBrains Mono', monospace; font-size:14px; color:#8c8270;">Analisi Ufficiale ed Implementativa Standard ISO/IEC 42001:2023</p>
        <div style="width:120px; height:2px; background-color:#D4AF37; margin:20px 0;"></div>
        <p style="font-size:12px; color:rgba(255,255,255,0.6)">Dispensa Didattica ad Uso Esclusivo degli Iscritti alla Masterclass</p>
      </div>
      <div class="slide-footer">
        <span>Licenza: luisa.portaluppi@gmail.com</span>
        <span>ISO/IEC 42001:2023 SGIA</span>
      </div>
    </div>

    <!-- Slide 2 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Oltre i Paradigmi Classici</span>
        <span class="slide-num">SLIDE 2 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'Intelligenza Artificiale non è un normale aggiornamento software. Richiede una nuova e specifica <span class="emphasis">Governance</span> gestita direttamente dal vertice aziendale.</p>
        <div class="grid-2">
          <div class="grid-box">
            <div class="grid-title">IT Tradizionale</div>
            <p style="font-size:11.5px; margin:0; color:rgba(255,255,255,0.7)">
              • Logica interamente codificata dall'uomo.<br/>
              • Comportamento deterministico, lineare e statico.<br/>
              • Trasparenza totale: il codice è interamente ispezionabile.
            </p>
          </div>
          <div class="grid-box">
            <div class="grid-title">Sistemi di IA (ISO 42001)</div>
            <p style="font-size:11.5px; margin:0; color:rgba(255,255,255,0.7)">
              • Apprendimento induttivo guidato dai dati.<br/>
              • Cambiamento dinamico e mutamento continuo durante l'uso (concept drift).<br/>
              • Opacità matematica (Scatola Nera / Black Box).
            </p>
          </div>
        </div>
        <p style="margin-top:15px; font-size:12px; font-style:italic; text-align:center; color:#D4AF37;">"I controlli IT classici gestiscono la sicurezza del contenitore; l'ISO 42001 governa il comportamento e l'impatto del contenuto."</p>
      </div>
      <div class="slide-footer">
        <span>Docente: Marialuisa Portaluppi</span>
        <span>Glam Aura Academy &bull; SGIA</span>
      </div>
    </div>

    <!-- Slide 3 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Il Perimetro dello Standard ISO/IEC 42001</span>
        <span class="slide-num">SLIDE 3 / 16</span>
      </div>
      <div class="slide-body">
        <p>Uno standard internazionale strutturato per aiutare le aziende a sviluppare e utilizzare sistemi di IA in modo trasparente, responsabile ed etico.</p>
        <ul>
          <li><span class="emphasis">Flessibile e Basato sul Rischio:</span> Bilancia l'efficacia dei meccanismi di governance con la rapidità dell'innovazione tecnologica.</li>
          <li><span class="emphasis">Agnostico rispetto al ruolo:</span> Si applica equamente a fornitori, sviluppatori, integratori e utenti finali di sistemi di IA.</li>
          <li><span class="emphasis">Perfettamente Integrabile:</span> Condivide l'impianto armonizzato (Harmonized Structure) per allinearsi agevolmente a ISO 27001 (Sicurezza) e ISO 9001 (Qualità).</li>
        </ul>
      </div>
      <div class="slide-footer">
        <span>Dispensa ad uso di: luisa.portaluppi@gmail.com</span>
        <span>Standard ISO/IEC 42001</span>
      </div>
    </div>

    <!-- Slide 4 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">La Mappa Ontologica della Governance</span>
        <span class="slide-num">SLIDE 4 / 16</span>
      </div>
      <div class="slide-body">
        <p>I legami logici ed operativi che intercorrono tra i pilastri direttivi dell'azienda e gli impatti esterni del sistema:</p>
        <div style="background:rgba(255,255,255,0.02); padding:15px; border-radius:8px; font-size:12.5px; line-height:1.8;">
          • L'<strong>Organizzazione</strong> stabilisce la <strong>Policy IA</strong>.<br/>
          • La Policy IA guida l'intero <strong>Sistema di Gestione dell'IA (AIMS)</strong>.<br/>
          • L'AIMS controlla direttamente ed impone requisiti sul <strong>Sistema d'IA</strong> e sulle <strong>Risorse/Dati</strong>.<br/>
          • Il funzionamento operativo del Sistema genera continuamente <strong>Rischio</strong> ed <strong>Impatto</strong>, i quali colpiscono direttamente le <strong>Parti Interessate</strong> (Clienti, Utenti finali e l'intera Società).
        </div>
      </div>
      <div class="slide-footer">
        <span>Docente: Marialuisa Portaluppi</span>
        <span>AIMS Ontologia dello standard</span>
      </div>
    </div>

    <!-- Slide 5 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Il Motore Operativo: Ciclo PDCA Continuo</span>
        <span class="slide-num">SLIDE 5 / 16</span>
      </div>
      <div class="slide-body">
        <p>Il sistema di gestione non è statico ma segue il ciclo continuo del miglioramento constante:</p>
        <div class="grid-2">
          <div class="grid-box">
            <div class="grid-title">1. PLAN (Pianificare)</div>
            <p style="font-size:11px; margin:0; color:rgba(255,255,255,0.7)">Clausole 4, 5, 6, 7. Comprendere il contesto ed il cambiamento climatico, istituire la Leadership, redigere la Policy ed eseguire l'assessment preventivo dei rischi.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">2. DO (Eseguire)</div>
            <p style="font-size:11px; margin:0; color:rgba(255,255,255,0.7)">Clausola 8, Allegato A. Implementare i controlli tecnici sulle risorse, sui dati d'addestramento e governare lo sviluppo dell'algoritmo.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">3. CHECK (Verificare)</div>
            <p style="font-size:11px; margin:0; color:rgba(255,255,255,0.7)">Clausola 9. Eseguire monitoraggi rigorosi, misurare le allucinazioni e l'efficacia dell'AIMS mediante audit interni dedicati.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">4. ACT (Migliorare)</div>
            <p style="font-size:11px; margin:0; color:rgba(255,255,255,0.7)">Clausola 10. Intraprendere tempestive azioni correttive qualora si verifichino non conformità o deviazioni algoritmiche (data drift).</p>
          </div>
        </div>
      </div>
      <div class="slide-footer">
        <span>Contesto e Miglioramento AIMS</span>
        <span>ISO/IEC 42001</span>
      </div>
    </div>

    <!-- Slide 6 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">L'Allineamento Strategico</span>
        <span class="slide-num">SLIDE 6 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'adozione di un sistema di gestione dell'IA è una scelta di governance primaria e strategica. L'alta dirigenza (Top Management) detiene l'accountability finale del sistema:</p>
        <p style="font-size:12.5px; color:rgba(255,255,255,0.8)">
          1. <strong>Leadership e Impegno:</strong> Integrare attivamente l'IA nei processi organizzativi core.<br/>
          2. <strong>AI Policy (A.2):</strong> Strutturare un framework solido approvando ruoli ed obiettivi aziendali etici.<br/>
          3. <strong>Ruoli e Responsabilità (A.3):</strong> Assegnazione chiara dei ruoli ed escalation path per problematiche riscontrate.
        </p>
      </div>
      <div class="slide-footer">
        <span>Leadership del Vertice</span>
        <span>Glam Aura Academy &bull; SGIA</span>
      </div>
    </div>

    <!-- Slide 7 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Il Cuore della Pianificazione: Il Doppio Rischio</span>
        <span class="slide-num">SLIDE 7 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'ISO 42001 richiede un approccio a "doppia lente" (Dual-Lens Assessment) unico nel suo genere:</p>
        <div class="grid-2">
          <div class="grid-box border-[#D4AF37]/40">
            <div class="grid-title">AI Risk Assessment (6.1.2)</div>
            <p style="font-size:11.5px; margin:0; color:rgba(255,255,255,0.7)">
              • Focus: <strong>Proteggere l'Organizzazione</strong>.<br/>
              • Misura: Costi finanziari, allineamento normativo, tutela della reputazione aziendale.
            </p>
          </div>
          <div class="grid-box border-[#D4AF37]/40">
            <div class="grid-title">AI System Impact Assessment (6.1.4)</div>
            <p style="font-size:11.5px; margin:0; color:rgba(255,255,255,0.7)">
              • Focus: <strong>Proteggere il Mondo esterno</strong>.<br/>
              • Misura: Diritti umani, benessere fisico e psicologico, equità sociale e rispetto della privacy.
            </p>
          </div>
        </div>
      </div>
      <div class="slide-footer">
        <span>Iscritta: luisa.portaluppi@gmail.com</span>
        <span>Dual-Lens Risk Approach</span>
      </div>
    </div>

    <!-- Slide 8 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Confronto Diagnostico: Rischio vs. Impatto</span>
        <span class="slide-num">SLIDE 8 / 16</span>
      </div>
      <div class="slide-body">
        <table style="width:100%; font-size:11.5px; border-collapse:collapse; text-align:left; margin-top:10px;">
          <thead>
            <tr style="border-bottom:1px solid rgba(212,175,55,0.3); color:#D4AF37;">
              <th style="padding:10px;">Dimensione</th>
              <th style="padding:10px;">Valutazione Rischio IA (6.1.2)</th>
              <th style="padding:10px;">Valutazione d'Impatto IA (6.1.4)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
              <td style="padding:10px; font-weight:bold;">Focus Primario</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Proteggere l'Organizzazione e i suoi traguardi strategici.</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Proteggere gli Individui, le comunità e la Società esterna.</td>
            </tr>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
              <td style="padding:10px; font-weight:bold;">Parametri chiave</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Danni finanziari, responsabilità civile e reputazione del brand.</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Diritti umani, non discriminazione (equità), tutela della privacy e salute fisica.</td>
            </tr>
            <tr>
              <td style="padding:10px; font-weight:bold;">Output Richiesto</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Piano di Trattamento del Rischio (SoA - Dichiarazione di Applicabilità).</td>
              <td style="padding:10px; color:rgba(255,255,255,0.8)">Procedure documentate di mitigazione d'impatto e reporting.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="slide-footer">
        <span>Lead Auditor Marialuisa Portaluppi</span>
        <span>AIMS Linee Guida</span>
      </div>
    </div>

    <!-- Slide 9 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Mappare l'Onda d'Urto: Modello a Increspatura</span>
        <span class="slide-num">SLIDE 9 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'Impatto si propaga dal core algoritmico verso l'esterno secondo il <span class="emphasis">Rippling Impact Model</span>:</p>
        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.2); padding:15px; border-radius:8px; font-size:12.5px;">
          • <strong>Livello 1 - Sistema IA:</strong> Analisi del caricamento dei pesi, consumi hardware ad alta intensità di calcolo ed efficienza tecnica.<br/>
          • <strong>Livello 2 - Gruppi e Comunità:</strong> Analisi d'impatto su gruppi protetti o storicamente svantaggiati, sicurezza dei lavoratori.<br/>
          • <strong>Livello 3 - Individui:</strong> Garanzia di equità algoritmica, spiegabilità oggettiva degli output, riservatezza e privacy dei dati.<br/>
          • <strong>Livello 4 - Società:</strong> Consumo energetico globale (emissioni de carbonio), stabilità economica, disinformazione di massa e democrazia.
        </div>
      </div>
      <div class="slide-footer">
        <span>Glam Aura Academy &bull; ISO 42001</span>
      </div>
    </div>

    <!-- Slide 10 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">La Torre di Controllo: Allegato A</span>
        <span class="slide-num">SLIDE 10 / 16</span>
      </div>
      <div class="slide-body">
        <p>Lo standard elenca 38 controlli operativi complessi, sintetizzati in <span class="emphasis">4 pilastri operativi dell'IA Trustworthy</span>:</p>
        <div class="grid-2">
          <div class="grid-box">
            <div class="grid-title">1. Organizzazione e Policy</div>
            <p style="font-size:11px; margin:0;">Regole chiare dall'alto, ruoli di auditing, e canali di escalation rapida in caso di allucinazioni gravi.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">2. Risorse e Dati (A.7)</div>
            <p style="font-size:11px; margin:0;">Tracciabilità e qualità dei vettori d'addestramento, lineage delle fonti e pulizia strutturata dei record.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">3. Ciclo di Vita (A.6)</div>
            <p style="font-size:11px; margin:0;">Test di robustezza continui prima e dopo il deployment, metriche antiruggine contro il Data Drift.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">4. Ecosistema Esteso (A.10)</div>
            <p style="font-size:11px; margin:0;">Controllo etico e tecnico stringente di terze parti, delle API esterne e dei modelli Foundation (es. LLM).</p>
          </div>
        </div>
      </div>
      <div class="slide-footer">
        <span>AIMS Dashboard</span>
        <span>Standard ISO 42001:2023</span>
      </div>
    </div>

    <!-- Slide 11 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Governarsi sulla Materia Prima</span>
        <span class="slide-num">SLIDE 11 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'IA non viene scritta riga per riga: l'IA viene <span class="emphasis">addestrata</span>. Il controllo della materia prima (il dato) è cruciale per bloccare bias cognitivi ambientali:</p>
        <div style="background:rgba(212,175,55,0.04); border-left:3px solid #D4AF37; padding:15px; border-radius:4px; font-size:12px; margin-bottom:15px; line-height:1.7;">
          • <strong>Risorse di Sistema e Umane (A.4.5, A.4.6):</strong> Mappare l'infrastruttura di GPU e le competenze etico-tecniche necessarie.<br/>
          • <strong>Acquisizione e Provenienza (A.7.3, A.7.5):</strong> Tracciare con asettica sicurezza da dove arrivano i database storici e se l'uso è lecito.<br/>
          • <strong>Qualità dei Dati (A.7.4):</strong> Rilevare tempestivamente sbilanciamenti, distorsioni o record tossici prima di nutrire la rete neurale.
        </div>
      </div>
      <div class="slide-footer">
        <span>Licenza: luisa.portaluppi@gmail.com</span>
      </div>
    </div>

    <!-- Slide 12 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Il Nastro del Ciclo di Vita dell'IA</span>
        <span class="slide-num">SLIDE 12 / 16</span>
      </div>
      <div class="slide-body">
        <p>Lo sviluppo segue un nastro continuo di controlli bloccanti (Gates) per lo sviluppo sicuro:</p>
        <div class="grid-2">
          <div class="grid-box">
            <div class="grid-title">Gate 1: Specifiche (A.6.2.2)</div>
            <p style="font-size:11.5px; margin:0;">Identificare l'uso previsto (Intended Use) ed i possibili pericoli preventivati.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">Gate 2: Convalida (A.6.2.4)</div>
            <p style="font-size:11.5px; margin:0;">Testare la resilienza e l'accuratezza algoritmica statistica prima del deployment.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">Gate 3: Deployment (A.6.2.5)</div>
            <p style="font-size:11.5px; margin:0;">Passaggio controllato in produzione con controlli manuali ed oversight umano attivo.</p>
          </div>
          <div class="grid-box">
            <div class="grid-title">Gate 4: Monitoraggio (A.6.2.6)</div>
            <p style="font-size:11.5px; margin:0;">Consapevolezza e telemetria continua contro deviazioni cognitive in tempo reale.</p>
          </div>
        </div>
      </div>
      <div class="slide-footer">
        <span>Oversight Umano e Monitoraggio</span>
      </div>
    </div>

    <!-- Slide 13 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">L'Ecosistema Esteso: Supply Chain</span>
        <span class="slide-num">SLIDE 13 / 16</span>
      </div>
      <div class="slide-body">
        <p>L'accountability sull'intelligenza artificiale non può mai essere delocalizzata. L'AIMS non finisce all'ingresso dell'ufficio:</p>
        <ul>
          <li><strong>Controllo dei Fornitori (A.10.3):</strong> Validare ed imporre criteri etici stringenti quando si noleggiano API LLM esterne o modelli preparati da terzi.</li>
          <li><strong>Informazioni Trasparenti per gli Utenti (A.8.2):</strong> Segnalare formalmente quando un utente interagisce con un robot o un output sintetico.</li>
          <li><strong>Reporting di Danni Esterni (A.8.3):</strong> Fornire e pubblicizzare canali dedicati per chi vuole segnalare un errore o un bias algoritmico.</li>
        </ul>
      </div>
      <div class="slide-footer">
        <span>Docente: Marialuisa Portaluppi</span>
      </div>
    </div>

    <!-- Slide 14 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">La Salvaguardia della Scatola Nera</span>
        <span class="slide-num">SLIDE 14 / 16</span>
      </div>
      <div class="slide-body">
        <h3 style="font-family:'Cinzel', serif; color:#D4AF37; margin:0 0 10px 0; font-size:16px;">Risolvere il Paradosso dell'Opacità</h3>
        <p>Molti algoritmi predittivi sono scatole nere non ispezionabili matematicamente dall'essere umano. L'ISO 42001 supera questo limite insormontabile:</p>
        <p style="font-size:12.5px; border-left:3px solid #D4AF37; padding-left:12px; color:rgba(255,255,255,0.85)">
          Non si impone una trasparenza matematica impossibile; si impone una <span class="emphasis">Trasparenza Gestionale formale assoluta</span>. 
          Monitoraggio continuo del lineage del dato ad alte prestazioni, rigorose e documentate valutazioni dell'impatto (AISIA), log di controllo della filiera e presidio umano (Human In The Loop) sempre configurato.
        </p>
      </div>
      <div class="slide-footer">
        <span>Glam Aura SGIA Manuale</span>
      </div>
    </div>

    <!-- Slide 15 -->
    <div class="slide">
      <div class="slide-header">
        <span class="slide-title">Sintesi: La Governance Full Stack</span>
        <span class="slide-num">SLIDE 15 / 16</span>
      </div>
      <div class="slide-body">
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; font-size:12px;">
            <strong style="color:#D4AF37">LIVELLO EXECUTIVE (Intento Strategico):</strong> Le politiche e i valori etici definitori.
          </div>
          <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; font-size:12px;">
            <strong style="color:#D4AF37">LIVELLO MANAGERIALE (Traduzione Analitica):</strong> La valutazione dei rischi e degli impatti (Dual Assessment).
          </div>
          <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; font-size:12px;">
            <strong style="color:#D4AF37">LIVELLO OPERATIVO (Esecuzione Algoritmica):</strong> Controlli dell'Allegato A applicati ai dati e ai modelli.
          </div>
        </div>
      </div>
      <div class="slide-footer">
        <span>Full Stack AIMS Integration</span>
      </div>
    </div>

    <!-- Slide 16 -->
    <div class="slide" style="border-color:#D4AF37;">
      <div class="slide-header">
        <span class="slide-title">Fiducia Verificabile e Certificabile</span>
        <span class="slide-num">SLIDE 16 / 16</span>
      </div>
      <div class="slide-body" style="text-align: center; display:flex; flex-direction:column; justify-content:center; align-items:center;">
        <h2 style="font-family:'Cinzel', serif; color:#D4AF37; font-size:24px; margin-bottom:12px;">La Certificazione AIMS</h2>
        <p style="font-size:13px; max-width:600px; color:rgba(255,255,255,0.8);">
          Ottenere l'accreditamento formale ISO/IEC 42001:2023 non è un mero esercizio normativo. 
          Costituisce il vero pilastro competitivo per dimostrare a soci, garanti ed utenti finali un'eccellenza etica insuperabile nel mondo dell'Intelligenza Artificiale.
        </p>
        <span style="font-family:'JetBrains Mono', monospace; font-size:13px; color:#D4AF37; margin-top:20px; font-weight:bold;">Congratulazioni per aver completato questo documento!</span>
      </div>
      <div class="slide-footer">
        <span>Studente: luisa.portaluppi@gmail.com</span>
        <span>Lead Auditor: Marialuisa Portaluppi</span>
      </div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GLAM_AURA_SLIDES_GOVERNANCE_STRATEGICA_ISO42001.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadDocBeyond = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Oltre la Conformità: Il Motore di Governance - ISO/IEC 42001</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Inter:wght@400;500;650;800&family=JetBrains+Mono:wght@400;700&display=swap');
    body { font-family: "Inter", sans-serif; background-color: #0b0f14; color: #e2e8f0; padding: 40px 20px; }
    .slide-deck { max-width: 900px; margin: 0 auto; }
    .slide { background-color: #111827; border: 1px solid #3b82f6; border-radius: 12px; padding: 40px; margin-bottom: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.4); page-break-after: always; min-height: 480px; display: flex; flex-direction: column; justify-content: space-between; }
    .slide-header { border-bottom: 1px solid rgba(59,130,246,0.2); padding-bottom: 15px; display: flex; justify-content: space-between; align-items: center; }
    .slide-title { font-family: 'Cinzel', serif; color: #3b82f6; font-size: 20px; margin: 0; }
    .slide-num { font-family: 'JetBrains Mono', monospace; color: #64748b; font-size: 11px; }
    .slide-body { flex: 1; margin-top: 25px; font-size: 13.5px; line-height: 1.6; }
    .emphasis { color: #60a5fa; font-weight: bold; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px; }
    .grid-box { background: rgba(255,255,255,0.02); border: 1px solid rgba(59,130,246,0.1); padding: 15px; border-radius: 8px; }
    .grid-title { color: #60a5fa; font-family: 'Cinzel', serif; font-size: 14px; margin-bottom: 8px; }
    .slide-footer { border-top: 1px solid rgba(255,255,255,0.05); padding-top: 15px; display: flex; justify-content: space-between; font-size: 10px; color: #64748b; font-family: 'JetBrains Mono', monospace; }
    .btn-print { display: block; width: fit-content; margin: 0 auto 30px auto; padding: 12px 24px; background-color: #3b82f6; color: #fff; border: none; border-radius: 8px; cursor: pointer; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; font-size: 12px; }
    @media print {
      .btn-print { display: none; }
      body { background-color: #fff; color: #000; padding: 0; }
      .slide { border: 2px solid #000; background: #fff; box-shadow: none; margin: 0; page-break-after: always; }
      .grid-box { background: #fff; border: 1px solid #111; }
      .slide-title { color: #000; }
      .emphasis { color: #000; }
    }
  </style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">Salva o Stampa PDF</button>
  <div class="slide-deck">
    <div class="slide">
      <div class="slide-header"><span class="slide-title">GLAM AURA ACADEMY</span><span class="slide-num">SLIDE 1 / 13</span></div>
      <div class="slide-body" style="text-align: center; display:flex; flex-direction:column; justify-content:center; align-items:center;">
        <img src="/src/glam_aura_logo_academy_bianco.png" style="height: 48px; margin-bottom: 24px; object-fit: contain;" alt="Glam Aura Logo" />
        <h1 style="font-family:'Cinzel', serif; color:#3b82f6; font-size:30px; margin-bottom:15px;">Oltre la Conformità: Il Motor di Governance</h1>
        <p style="font-family:'JetBrains Mono', monospace; font-size:13px; color:#64748b;">Guida esecutiva per tradurre lo standard ISO/IEC 42001 in Vantaggio Competitivo</p>
        <div style="width:120px; height:2px; background-color:#3b82f6; margin:20px 0;"></div>
        <p style="font-size:12px; color:rgba(255,255,255,0.6)">Studio Autorizzato di Rispetto Etico e Allineamento Organizzativo</p>
      </div>
      <div class="slide-footer"><span>Licenza: luisa.portaluppi@gmail.com</span><span>ISO/IEC 42001 AIMS</span></div>
    </div>
    
    <div class="slide">
      <div class="slide-header"><span class="slide-title">Perché l'IT Tradizionale fallisce?</span><span class="slide-num">SLIDE 2 / 13</span></div>
      <div class="slide-body">
        <p>I vecchi protocolli IT si limitano a salvaguardare il perimetro ("il contenitore"), mentre l'IA richiede un monitoraggio continuo del comportamento dinamico ("il contenuto"):</p>
        <div class="grid-2">
          <div class="grid-box text-xs">
            <div class="grid-title">Infrastruttura Classica</div>
            • REGOLE FISSE: I programmatori codificano logiche immutabili.<br/>
            • COMPORTAMENTO STATICO: Gli output non variano senza interventi.<br/>
            • TRACCIABILITÀ CODE-LEVEL: Codice ispezionabile riga per riga.
          </div>
          <div class="grid-box text-xs">
            <div class="grid-title">Infrastruttura IA</div>
            • APPRENDIMENTO CONTINUO: Gli algoritmi mutano cammin facendo.<br/>
            • SCATOLA NERA: I processi neurali sono imperscrutabili matematicamente.<br/>
            • APPRENDIMENTO DAI DATI: L'efficacia dipende dalla qualità ed assenza di bias.
          </div>
        </div>
      </div>
      <div class="slide-footer"><span>Glam Aura - Masterclass Premium</span><span>Sistemi di Controllo IA</span></div>
    </div>

    <div class="slide">
      <div class="slide-header"><span class="slide-title">Il Doppio Obiettivo della Valutazione</span><span class="slide-num">SLIDE 6 / 13</span></div>
      <div class="slide-body">
        <p style="font-weight:bold; color:#60a5fa;">The Dual-Lens Approach:</p>
        <p>Lo standard ISO 42001 impone due processi di valutazione complementari e bidirezionali:</p>
        <div class="grid-2">
          <div class="grid-box">
            <div class="grid-title">Organizzazione: AI Risk Assessment</div>
            L'obiettivo è assicurare il raggiungimento degli obiettivi aziendali e prevenire perdite finanziarie o reputazionali per l'azienda stessa.
          </div>
          <div class="grid-box">
            <div class="grid-title">Mondo Esterno: Impact Assessment</div>
            L'obiettivo è identificare e mitigare le conseguenze nocive o discriminatorie sui diritti umani, il benessere sociale, fisico e psicologico delle persone.
          </div>
        </div>
      </div>
      <div class="slide-footer"><span>Docente d'Esame: Marialuisa Portaluppi</span><span>Standard ISO 42001:2023</span></div>
    </div>

    <div class="slide">
      <div class="slide-header"><span class="slide-title">Sintesi: Il Cambiamento Climatico e Climatologia in IA</span><span class="slide-num">SLIDE 11 / 13</span></div>
      <div class="slide-body">
        <p>Un aspetto chiave introdotto dall'ISO/IEC 42001 riguarda la clausola <strong>4.1 (Cambiamento Climatico)</strong>:</p>
        <div class="grid-box" style="margin-top:10px;">
          • L'addestramento ed il computo di modelli di intelligenza artificiale complessi richiede un'enorme disponibilità di calcolo.<br/>
          • L'AIMS <strong>impone di considerare l'impatto termico, l'efficienza energetica dei clusters GPU e le emissioni di gas serra (GHG)</strong> nell'ambito di fattibilità e posizionamento strategico.<br/>
          • L'organizzazione deve comprovare se l'inquinamento computazionale è rilevante e mitigare i consumi energetici con green computing o partner certificati.
        </div>
      </div>
      <div class="slide-footer"><span>Ambiente e AIMS</span><span>Licenza: luisa.portaluppi@gmail.com</span></div>
    </div>

    <div class="slide">
      <div class="slide-header"><span class="slide-title">Generare Valore Strategico</span><span class="slide-num">SLIDE 13 / 13</span></div>
      <div class="slide-body" style="text-align:center; display:flex; flex-direction:column; justify-content:center; align-items:center;">
        <h2 style="font-family:'Cinzel', serif; color:#3b82f6; font-size:22px; margin-bottom:10px;">La Governance come Acceleratore</h2>
        <p style="font-size:12.5px; max-width:650px; color:rgba(255,255,255,0.8)">
          L'adozione dello standard ISO/IEC 42001 non è un mero vincolo burocratico. Costituisce la vera leva di fiducia per conquistare il mercato, mitigare i rischi legali di allucinazioni e stabilire relazioni durature basate su trasparenza e eticità.
        </p>
        <span style="font-family:'JetBrains Mono', monospace; color:#3b82f6; font-weight:bold; font-size:11px; margin-top:20px;">SBLOCCATO CON SUCCESSO DA LUISA PORTALUPPI</span>
      </div>
      <div class="slide-footer"><span>Glam Aura Academy</span><span>Fiducia Verificabile</span></div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GLAM_AURA_SLIDES_OLTRE_LA_CONFORMITA_ISO42001.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadDocInfographic = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Infografica Poster: ISO/IEC 42001 - Gestire l'IA con Responsabilità</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Inter:wght@400;650;800&family=JetBrains+Mono:wght@400;700&display=swap');
    body { font-family: "Inter", sans-serif; background-color: #0b0a08; color: #fff; padding: 40px; }
    .poster { max-width: 800px; margin: 0 auto; border: 4px solid #D4AF37; padding: 50px; background-color: #12100d; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.6); text-align: center; }
    h1 { font-family: 'Cinzel', serif; color: #D4AF37; font-size: 32px; margin-bottom: 5px; }
    .subtitle { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #a49175; margin-bottom: 40px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin: 30px 0; text-align: left; }
    .box { border: 1px solid rgba(212,175,55,0.3); border-radius: 12px; padding: 25px; background-color: rgba(255,255,255,0.01); }
    .box-title { font-family: 'Cinzel', serif; color: #D4AF37; font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid rgba(212,175,55,0.2); padding-bottom: 8px; }
    .box-body { font-size: 12px; line-height: 1.6; color: #d6cfc7; }
    .core { margin: 40px auto; padding: 25px; border-radius: 50%; width: 280px; height: 280px; border: 3px dashed #D4AF37; display: flex; flex-direction: column; justify-content: center; align-items: center; background: radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%); }
    .core-title { font-family: 'Cinzel', serif; color: #D4AF37; font-size: 15px; font-weight: bold; }
    .core-text { font-size: 11px; color: #dfd7cf; margin-top: 5px; max-width: 220px; text-align: center; }
    .footer { border-top: 1px solid rgba(212,175,55,0.2); padding-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8a7c68; margin-top: 40px; }
    .btn-print { display: block; width: fit-content; margin: 0 auto 30px auto; padding: 12px 24px; background-color: #D4AF37; color: #000; border: none; border-radius: 8px; cursor: pointer; font-weight: 800; text-transform: uppercase; font-size: 12px; }
    @media print {
      .btn-print { display: none; }
      body { background: #fff; color: #000; padding: 0; }
      .poster { border: 3px solid #000; background: #fff; box-shadow: none; max-width: 100%; border-radius: 0; }
      .box { border: 1px solid #000; background: #fff; }
      .box-title { color: #000; border-bottom: 1px solid #000; }
      .core { border: 2px dashed #000; background: #fff; }
      .core-title { color: #000; }
      h1 { color: #111; }
    }
  </style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">Salva o Stampa PDF</button>
  <div class="poster">
    <div style="margin-bottom: 25px;">
      <img src="/src/glam_aura_logo_academy_bianco.png" style="height: 48px; object-fit: contain;" alt="Glam Aura Logo" />
    </div>
    <h1 style="color:#D4AF37;">ISO/IEC 42001:2023</h1>
    <p class="subtitle">Gestire l'Intelligenza Artificiale con Responsabilità</p>
    
    <div class="core">
      <span style="font-size:24px;">☀️</span>
      <div class="core-title" style="margin-top:10px;">OBIETTIVO CORE</div>
      <p class="core-text">TRASFORMARE L'ETICA DELL'IA IN PROCESSI AZIENDALI MISURABILI E VERIFICABILI</p>
    </div>

    <div class="grid">
      <div class="box">
        <div class="box-title">1. Leadership e Politica</div>
        <div class="box-body">Il top management deve stabilire politiche formali sull'IA (A.2) ed obiettivi (Clausola 6.2) per assicurare che lo sviluppo sia allineato ai valori etici aziendali. Devono assumere ruoli (A.3) di garanzia diretta e supervisione etica.</div>
      </div>
      <div class="box">
        <div class="box-title">2. Gestione dei Rischi</div>
        <div class="box-body">Istituire un processo ripetibile e sistematico di AI Risk Assessment (6.1.2) per mitigare problematiche operative, costi, allucinazioni e attacchi di sicurezza informatica focalizzati sui modelli d'IA.</div>
      </div>
      <div class="box">
        <div class="box-title">3. Governance dei Dati</div>
        <div class="box-body">Presidio rigido della qualità dei dati (A.7.4), della tracciabilità di provenienza del dataset (A.7.5) e dei metodi di normalizzazione e pulizia (A.7.6), garantendo l'abbattimento di bias e la tutela della privacy.</div>
      </div>
      <div class="box">
        <div class="box-title">4. Impatto dei Sistemi</div>
        <div class="box-body">Conduzione obbligatoria dell'AI System Impact Assessment (AISIA - 6.1.4) stimando l'impatto algoritmico sui diritti fondamentali dell'uomo, sull'uguaglianza, sulla fatica psicologica e sulle emissioni di gas serra (clima).</div>
      </div>
    </div>
    
    <div class="footer">
      <span>Glam Aura Academy Portale di Studio &bull; luisa.portaluppi@gmail.com &bull; Dott.ssa Marialuisa Portaluppi</span>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GLAM_AURA_INFOGRAFICA_SINTESI_AIMS_ISO42001.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadFullBinder = () => {
    let masterText = "";
    MASTERCLASSES.forEach(course => {
      masterText += `<div style="page-break-after:always; margin-top:40px;">
        <h2 style="font-family:'Cinzel', serif; border-bottom: 2px solid #D4AF37; padding-bottom: 12px; color:#D4AF37;">${course.title}</h2>
        <p style="font-style:italic; font-size:12px; color:#a49175; margin-bottom:20px;">Corso tenuto da: ${course.instructor}</p>
      </div>`;
      course.lessons.forEach(l => {
        masterText += `<div style="margin-top:25px; margin-bottom:35px;">
          <h3 style="font-family:'Cinzel', serif; color:#171412; border-left: 3px solid #D4AF37; padding-left:12px; margin-bottom:15px;">${l.title}</h3>
          <div>${(l.pdfContent || '')
            .replace(/### (.*)/g, '<h4 style="font-family:Cinzel,serif; color:#78350f; margin-top:20px; font-size:15px;">$1</h4>')
            .replace(/#### (.*)/g, '<h5 style="color:#111; font-weight:bold; margin-top:15px; font-size:13px;">$1</h5>')
            .replace(/\n/g, '<br/>')
          }</div>
        </div>`;
      });
    });

    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Dispensa Unificata Completa AIMS ISO/IEC 42001</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Inter:wght@400;550;700&display=swap');
    body { font-family: "Inter", sans-serif; max-width: 820px; margin: 0 auto; padding: 40px; background-color: #faf9f6; color: #1c1917; line-height:1.75;}
    .border-deck { border: 3px double #D4AF37; padding: 40px; background-color: #fff; border-radius: 12px; }
    h1, h2 { font-family: 'Cinzel', serif; color: #78350f; text-align: center; margin:0 0 10px 0;}
    p { margin-bottom: 14px; text-align: justify; font-size: 13.5px; }
    .footer { text-align: center; font-size: 10px; margin-top: 50px; color: #78716c; border-top: 1px solid #e7e5e4; padding-top: 15px; }
    .btn-print { display: block; width: fit-content; margin: 0 auto 30px auto; padding: 12px 24px; background-color: #D4AF37; color: #000; border: none; border-radius: 8px; cursor: pointer; font-weight: 800; text-transform: uppercase; font-size: 12px; }
    @media print { .btn-print { display: none; } body { padding:0; background:#fff; } .border-deck { border:none; box-shadow:none; padding:0; } }
  </style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">Salva o Stampa PDF Dispensa Unificata</button>
  <div class="border-deck">
    <div style="text-align: center; margin-bottom: 20px;">
      <img src="/src/glam_aura_logo_academy_bianco.png" style="height: 52px; filter: invert(1); object-fit: contain;" alt="Glam Aura Academy Logo" />
    </div>
    <h1 style="color:#D4AF37;">GLAM AURA ACADEMY</h1>
    <h2>DISPENSA UNIFICATA COMPLETA DI STUDIO</h2>
    <p style="text-align:center; font-style:italic;">Raccolta integrale di capitoli per il superamento dell'esame di Lead Auditor e DPO ISO/IEC 42001:2023</p>
    <div style="border-bottom: 2px solid #D4AF37; margin: 25px 0;"></div>
    
    <div>
      ${masterText}
    </div>

    <div class="footer">
      Documento Didattico Riservato a: <strong>luisa.portaluppi@gmail.com</strong><br/>
      Standard ISO/IEC 42001 &bull; Glam Aura Academy
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GLAM_AURA_DISPENSA_COMPLETA_UNIFICATA_ISO42001.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Calculate stats
  const totalLessonsCount = MASTERCLASSES.reduce((acc, c) => acc + c.lessons.length, 0);
  const completionPercentage = Math.round((completedLessons.length / totalLessonsCount) * 100) || 0;

  // Handle quiz submission
  const submitQuiz = () => {
    let correctCount = 0;
    CERTIFICATE_QUIZ.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / CERTIFICATE_QUIZ.length) * 100);
    setQuizScore(finalScore);
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  // Showroom Filtered controls
  const filteredProducts = showroomFilter === "all" 
    ? SHADES_SHOWROOM 
    : SHADES_SHOWROOM.filter((p) => p.category === showroomFilter);

  // Trigger browser print for certificate
  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-100 flex flex-col font-sans" id="academy-root-view">
      
      {/* Top Preheader branding */}
      <div className="bg-stone-950 text-[10px] uppercase tracking-[0.25em] text-stone-400 py-3 px-6 border-b border-white/5 flex justify-between items-center" id="preheader-bar">
        <span>Glam Aura &bull; Portale di Studio Formativo Ufficiale</span>
        <span className="hidden sm:inline text-[#D4AF37] flex items-center gap-1.5 font-mono">
          <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" /> STANDARD UNI/CEI ISO/IEC 42001:2023
        </span>
      </div>

      {!isPaid ? (
        /* LANDING PAGE CON PAGAMENTO ALL'INIZIO */
        <div className="flex-1 flex flex-col animate-fadeIn bg-stone-950/20" id="landing-paywall-screen">
          {/* Elegant Floating Header */}
          <header className="border-b border-white/5 py-5 px-6 sm:px-8 bg-stone-950/90 backdrop-blur-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img 
                  src={logoAcademy} 
                  alt="Glam Aura Academy Logo" 
                  className="h-10 sm:h-12 w-auto object-contain border-r border-white/10 pr-4"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-serif tracking-tight text-[#D4AF37] font-bold">Glam <span className="text-stone-100 font-normal">Aura</span></span>
                    <span className="text-[9px] font-mono text-stone-400 px-1.5 py-0.5 bg-stone-900 border border-white/5 rounded font-bold">ACADEMY</span>
                  </div>
                  <span className="text-[9px] text-stone-500 font-sans tracking-tight">Artificial Intelligence Management System (AIMS)</span>
                </div>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-[#D4AF37] border border-amber-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" /> ACCESSO CORSO PROTETTO
              </span>
            </div>
          </header>

          <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-8 py-10 md:py-16 space-y-12">
            
            {/* Elegant Serif Academico Welcome Cover */}
            <div className="text-center space-y-4 max-w-3xl mx-auto animate-fadeIn duration-500">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase font-bold">BENVENUTE E BENVENUTI</span>
              <h1 className="text-3xl sm:text-5xl font-serif text-stone-100 tracking-tight font-extrabold leading-tight">
                Benvenute e Benvenuti alla <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-[#D4AF37] to-amber-600 italic">Glam Aura Academy</span>
              </h1>
              <p className="text-sm text-stone-400 leading-relaxed font-sans mt-2">
                Il portale accademico di eccellenza d'esame e formazione professionale guidato dalla Lead Auditor e DPO <strong>Marialuisa Portaluppi</strong>. Abilita la tua organizzazione ed impara ad istituire, mantenere e certificare un solido Sistema di Gestione dell'IA conforme al prestigioso standard internazionale <strong>ISO/IEC 42001:2023</strong>.
              </p>
            </div>

            {/* Split Grid: Infografica PDF sbloccabili e Form d'acquisto */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Left Column: Pre-visualizzazione PDF e Documenti Inclusi */}
              <div className="lg:col-span-7 space-y-6">
                <div className="border-b border-white/5 pb-3">
                  <h4 className="text-xs font-mono uppercase tracking-[0.25em] text-[#D4AF37] font-bold flex items-center gap-2">
                    🔒 MATERIALI DIDATTICI INCLUSI NELL'ISCRIZIONE
                  </h4>
                  <p className="text-[11px] text-stone-500">I seguenti PDF e PNG originali verranno resi immediatamente disponibili per il download o consultazione una volta completata l'iscrizione:</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 bg-stone-900/60 border border-white/5 rounded-xl flex flex-col justify-between h-36 opacity-75 relative group hover:border-[#D4AF37]/30 transition-all">
                    <div className="absolute top-2.5 right-2.5 text-[#D4AF37] text-xs">🔒</div>
                    <div>
                      <span className="text-xl">📄</span>
                      <h5 className="text-[11px] font-serif text-stone-100 font-bold mt-2">The AI Governance Blueprint</h5>
                      <p className="text-[9px] text-stone-500 mt-1 line-clamp-2">Quadro strategico primario per la conformità organizzativa.</p>
                    </div>
                    <span className="text-[9px] font-mono text-stone-500 block">Download Bloccato</span>
                  </div>

                  <div className="p-4 bg-stone-900/60 border border-white/5 rounded-xl flex flex-col justify-between h-36 opacity-75 relative group hover:border-[#D4AF37]/30 transition-all">
                    <div className="absolute top-2.5 right-2.5 text-[#D4AF37] text-xs">🔒</div>
                    <div>
                      <span className="text-xl">📄</span>
                      <h5 className="text-[11px] font-serif text-stone-100 font-bold mt-2">Strategic AI Governance</h5>
                      <p className="text-[9px] text-stone-500 mt-1 line-clamp-2">Linee guida e compendio d'auditing per lo standard ISO 42001.</p>
                    </div>
                    <span className="text-[9px] font-mono text-stone-500 block">Download Bloccato</span>
                  </div>

                  <div className="p-4 bg-stone-900/60 border border-white/5 rounded-xl flex flex-col justify-between h-36 opacity-75 relative group hover:border-[#D4AF37]/30 transition-all">
                    <div className="absolute top-2.5 right-2.5 text-[#D4AF37] text-xs">🔒</div>
                    <div>
                      <span className="text-xl">🖼️</span>
                      <h5 className="text-[11px] font-serif text-stone-100 font-bold mt-2">Gestire l'IA con Responsabilità</h5>
                      <p className="text-[9px] text-stone-500 mt-1 line-clamp-2">Poster infografico in altissima risoluzione stampabile.</p>
                    </div>
                    <span className="text-[9px] font-mono text-stone-500 block">Download Bloccato</span>
                  </div>
                </div>

                <div className="p-5 bg-[#121212]/40 border border-white/5 rounded-2xl space-y-3 font-sans">
                  <h5 className="text-xs font-semibold text-stone-300">Cosa include l'iscrizione immediata:</h5>
                  <ul className="text-xs text-stone-400 space-y-2 pl-1">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#D4AF37] font-bold mt-0.5">&bull;</span>
                      <span><strong>Accesso Completo ai Moduli di Studio:</strong> Governance e Leadership, AI Risk & Impact Assessment, Ciclo di Vita IA e Schema ISO/IEC 42001.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#D4AF37] font-bold mt-0.5">&bull;</span>
                      <span><strong>Lettore di Voci Narranti d'Slide:</strong> Possibilità di riprodurre la sintesi audio accademica ufficiale per lo studio intensivo.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#D4AF37] font-bold mt-0.5">&bull;</span>
                      <span><strong>Tutor AI Interattivo:</strong> Interroga l'auditor virtuale dedicato in tempo reale su ciascun modulo dello standard.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#D4AF37] font-bold mt-0.5">&bull;</span>
                      <span><strong>Esame finale con Certificazione:</strong> Sostieni il test d'esame per convalidare le competenze e stampare l'attestato di merito ufficiale in formato CJS/PDF.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Simulated Stripe Form Card */}
              <div className="lg:col-span-5 bg-stone-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative">
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#D4AF37] block font-bold">Iscrizione Telematica Protetta</span>
                  <h3 className="text-lg font-serif text-white font-bold italic">Quota Masterclass Uncompleta</h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-serif font-bold text-[#D4AF37]">€350,00</span>
                    <span className="text-[9px] text-stone-500 uppercase tracking-widest font-mono">Quota una tantum</span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-stone-400 mb-1.5 font-mono uppercase text-[8.5px] font-bold tracking-wider">Nome dell'Iscritto / Azienda</label>
                    <input 
                      type="text" 
                      placeholder="es. Luisa Portaluppi" 
                      value={studentName} 
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        localStorage.setItem("aura_student_name", e.target.value);
                      }}
                      className="w-full bg-stone-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-[#D4AF37] text-xs font-medium font-sans"
                      id="pay-input-name-landing"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-400 mb-1.5 font-mono uppercase text-[8.5px] font-bold tracking-wider">Numero di Carta (Simulazione Protetta)</label>
                    <div className="relative font-mono">
                      <input 
                        type="text" 
                        placeholder="•••• •••• •••• ••••" 
                        defaultValue="4000 1234 5678 9010" 
                        disabled
                        className="w-full bg-stone-950 border border-white/5 rounded-xl p-3 text-stone-600 font-mono text-xs cursor-not-allowed"
                        id="pay-input-card-landing"
                      />
                      <span className="absolute right-3.5 top-3 text-[9px] text-stone-500">VISA / MC</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsPaying(true);
                    setTimeout(() => {
                      setIsPaid(true);
                      setIsPaying(false);
                      localStorage.setItem("aura_premium_paid", "true");
                    }, 1400);
                  }}
                  disabled={isPaying || !studentName.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-amber-400 hover:to-[#dfbb52] text-stone-950 font-bold uppercase tracking-widest text-[11px] rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-2 font-mono"
                  id="unlock-payment-btn-landing"
                >
                  {isPaying ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                      <span>Elaborazione transazione sicura...</span>
                    </>
                  ) : (
                    <span>Procedi all'Iscrizione ed Abilita</span>
                  )}
                </button>
                
                <p className="text-[9px] text-stone-500 font-sans text-center mt-2 leading-normal">
                  🔒 Connessione cifrata TLS. Nessun importo reale addebitato. Transazione simulata ai fini dello sblocco didattico dell'esame.
                </p>
              </div>
            </div>
          </main>
        </div>
      ) : (
        <>
          {/* Main Elegant Navigation Header */}
          <header className="border-b border-white/5 sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-md z-40 transition-all pointer-events-auto" id="main-navigation-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4.5 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand Block: Elegant Serif Academico */}
          <div className="flex items-center gap-4 py-1 select-none cursor-pointer" id="glam-aura-academy-logo" onClick={() => setActiveTab("curriculum")}>
            <img 
              src={logoAcademy} 
              alt="Glam Aura Academy" 
              className="h-10 sm:h-12 w-auto object-contain border-r border-white/10 pr-4"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col items-start">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-serif tracking-tight text-[#D4AF37] font-bold">Glam <span className="text-stone-100 font-normal">Aura</span></span>
                <span className="text-[9px] font-mono text-stone-400 px-1.5 py-0.5 bg-stone-900 border border-white/5 rounded font-bold">ACADEMY</span>
              </div>
              <span className="text-[9px] text-stone-400 font-sans mt-0.5 tracking-wide">Sistemi di Gestione dell'Intelligenza Artificiale (SGIA)</span>
            </div>
          </div>

          {/* Nav Links Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-xs uppercase tracking-wider text-stone-400">
            <button
              onClick={() => setActiveTab("curriculum")}
              className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${
                activeTab === "curriculum" 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "hover:text-white hover:bg-white/5"
              }`}
              id="tab-btn-curriculum"
            >
              Materiale di Studio [ {completedLessons.length}/{totalLessonsCount} ]
            </button>
            <button
              onClick={() => setActiveTab("oracle")}
              className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${
                activeTab === "oracle" 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "hover:text-white hover:bg-white/5"
              }`}
              id="tab-btn-oracle"
            >
              Domande &amp; Risposte AI
            </button>
            <button
              onClick={() => setActiveTab("exam")}
              className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${
                activeTab === "exam" 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "hover:text-white hover:bg-white/5"
              }`}
              id="tab-btn-exam"
            >
              Test di Verifica {completionPercentage === 100 && <span className="ml-1 text-[#D4AF37] animate-bounce">&bull;</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 md:py-12 space-y-12 animate-fadeIn" id="main-content-layout">
        
        {/* TAB 1: CURRICULUM ARCHITECTURE */}
        {activeTab === "curriculum" && (          <div className="space-y-10" id="curriculum-tab-view">
            
            {/* Split Page Hero Panel */}
            <div className="flex flex-col lg:flex-row gap-8 items-center border-b border-white/5 pb-10">
              <div className="w-full lg:w-1/2 space-y-6">
                
                {/* Premium Centered Academy Book Cover / Logo Apertura */}
                <div className="bg-gradient-to-br from-stone-900 via-[#121212] to-stone-950 border-2 border-[#D4AF37]/30 p-8 rounded-3xl flex flex-col items-center text-center space-y-5 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-stone-900 via-[#D4AF37] to-stone-900" />
                  <img 
                    src={logoAcademy} 
                    alt="Glam Aura Academy Logo" 
                    className="h-28 sm:h-32 w-auto object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h2 className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-bold font-mono">Portale Didattico Ufficiale</h2>
                    <h1 className="text-2xl font-serif text-stone-100 mt-1 font-bold">Glam Aura Academy</h1>
                    <p className="text-[10px] uppercase font-mono text-stone-400 tracking-widest mt-1">Sistemi di Gestione dell'Intelligenza Artificiale (SGIA)</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-[#D4AF37] text-xs uppercase tracking-[0.25em] font-semibold font-mono">GUIDA UFFICIALE ALLA FORMAZIONE ISO 42001</h2>
                  <p className="text-stone-300 text-xs leading-relaxed max-w-lg">
                    Benvenute e Benvenuti nel portale formativo e di conformità ufficiale ai requisiti dello standard internazionale <strong>ISO/IEC 42001:2023</strong>. Consulta le dispense didattiche predisposte, scarica i moduli in formato PDF stampabile per preparare l'esame e interroga l'assistente AI dedicato per chiarire concetti normativi complessi.
                  </p>
                </div>

                <div className="flex gap-6 border-t border-white/5 pt-4 text-xs font-mono">
                  <div>
                    <div className="text-sm font-serif italic text-[#D4AF37] font-bold">ISO/IEC 42001:2023</div>
                    <div className="text-[9px] uppercase tracking-widest text-stone-500">Norma Internazionale</div>
                  </div>
                  <div>
                    <div className="text-sm font-serif italic text-[#D4AF37] font-bold">Glam Aura</div>
                    <div className="text-[9px] uppercase tracking-widest text-stone-500">Quadro di Valutazione</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-[#D4AF37] font-bold">{completedLessons.length} / {totalLessonsCount}</div>
                    <div className="text-[9px] uppercase tracking-widest text-stone-500">Capitoli Completati</div>
                  </div>
                </div>
              </div>

              {/* Masterclass Selection Hub */}
              <div className="w-full lg:w-1/2 bg-[#121212] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-mono block">MODULI FORMATIVI MASTERCLASS</span>
                    <p className="text-xs text-[#D4AF37] font-mono uppercase font-semibold">Corsi di Studio ISO 42001</p>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono">3 Moduli Attivi</span>
                </div>

                {/* Course Selection Cards */}
                <div className="space-y-2">
                  {MASTERCLASSES.map((course) => {
                    const isSelected = selectedCourseId === course.id;
                    return (
                      <button
                        key={course.id}
                        onClick={() => {
                          setSelectedCourseId(course.id);
                          setSelectedLessonId(course.lessons[0].id);
                        }}
                        className={`w-full text-left p-3 rounded-xl border transition-all relative flex flex-col justify-between overflow-hidden group ${
                          isSelected 
                            ? "bg-gradient-to-r from-stone-950 to-[#121212] border-[#D4AF37] shadow-md" 
                            : "bg-[#090909] border-white/5 hover:border-white/10 hover:bg-stone-900"
                        }`}
                        id={`course-selector-${course.id}`}
                      >
                        <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex justify-between items-center w-full">
                          <span className="text-stone-400 font-mono text-[9px] uppercase tracking-wide">
                            {course.difficulty} &bull; {course.duration}
                          </span>
                          <span className="text-[9px] bg-amber-500/10 text-[#D4AF37] border border-amber-500/20 px-2 py-0.5 rounded uppercase font-mono">
                            {course.lessons.length} Capitoli
                          </span>
                        </div>
                        <h4 className="text-sm font-serif italic text-white mt-1 tracking-tight group-hover:text-[#D4AF37] transition-all font-bold">
                          {course.title}
                        </h4>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* PORTALE ISCRIZIONI & PREMIUM DOWNLOADS COMPLIANCE CENTRE */}
            <div className="bg-[#12110f] border-2 border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl" id="premium-downloads-manager">
              {/* Abs decorative background glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#D4AF37]/3 rounded-full blur-2xl pointer-events-none" />

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-pulse" />
                    <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#D4AF37] font-semibold">GLAM AURA ACADEMY &bull; ACCESSO COMPLETO</span>
                  </div>
                  <h3 className="text-xl font-serif text-white tracking-tight font-bold">
                    Area Riservata &amp; Download Materiali Didattici Ufficiali
                  </h3>
                  <p className="text-xs text-stone-400">
                    Sblocca immediatamente le slides ufficiali delle docenze, le infografiche in alta risoluzione ed il compendio unico stampabile.
                  </p>
                </div>
                
                {/* Visual badge */}
                <span className="px-3 py-1 rounded-full text-[10px] font-mono border bg-amber-500/10 text-[#D4AF37] border-amber-500/20">
                  Stato: ✓ ISCRITTO ATTIVO
                </span>
              </div>

              <div className="space-y-6 animate-fadeIn" id="unlocked-premium-board">
                <div className="p-4 bg-amber-500/5 border border-[#D4AF37]/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
                      ✓ ISCRIZIONE CORSO VALIDATA CON SUCCESSO
                    </p>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Iscrizione intestata con successo a: <strong className="text-white">{studentName || "Luisa Portaluppi"}</strong>. Tutti i materiali di studio e le slide sono pronti per essere salvati sul tuo dispositivo.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsPaid(false);
                      localStorage.setItem("aura_premium_paid", "false");
                    }}
                    className="text-[10px] font-mono bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white px-3 py-1.5 rounded-lg border border-white/5 uppercase transition-all whitespace-nowrap self-end sm:self-auto"
                    title="Simula l'uscita o il re-acquisto per testare nuovamente la Landing Page"
                  >
                    Simula Uscita (Disabilita Iscrizione)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="premium-download-buttons">
                    <button
                      onClick={downloadDocStrategic}
                      className="p-4 bg-stone-950 border border-white/5 hover:border-[#D4AF37] rounded-2xl text-left hover:bg-stone-900 transition-all group flex flex-col justify-between h-40"
                    >
                      <div>
                        <span className="text-xl">📊</span>
                        <h4 className="text-xs font-serif text-stone-100 font-semibold mt-2 group-hover:text-[#D4AF37]">
                          Governance Strategica IA
                        </h4>
                        <p className="text-[10px] text-stone-500 mt-1">
                          Corso 1: Slide Ufficiali di studio e ontologia (16 slide).
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica PDF/HTML &rarr;</span>
                    </button>

                    <button
                      onClick={downloadDocBeyond}
                      className="p-4 bg-stone-950 border border-white/5 hover:border-[#D4AF37] rounded-2xl text-left hover:bg-stone-900 transition-all group flex flex-col justify-between h-40"
                    >
                      <div>
                        <span className="text-xl">⚙️</span>
                        <h4 className="text-xs font-serif text-stone-100 font-semibold mt-2 group-hover:text-[#D4AF37]">
                          Oltre la Conformità
                        </h4>
                        <p className="text-[10px] text-stone-500 mt-1">
                          Corso 2: Il Motore di Governance e Climatologia (13 slide).
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica PDF/HTML &rarr;</span>
                    </button>

                    <button
                      onClick={downloadDocInfographic}
                      className="p-4 bg-stone-950 border border-white/5 hover:border-[#D4AF37] rounded-2xl text-left hover:bg-stone-900 transition-all group flex flex-col justify-between h-40"
                    >
                      <div>
                        <span className="text-xl">🎨</span>
                        <h4 className="text-xs font-serif text-stone-100 font-semibold mt-2 group-hover:text-[#D4AF37]">
                          Poster Infografico A3
                        </h4>
                        <p className="text-[10px] text-stone-500 mt-1">
                          Infografica di Sintesi ISO/IEC 42001 pronti per stampa.
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica Poster &rarr;</span>
                    </button>

                    <button
                      onClick={downloadFullBinder}
                      className="p-4 bg-[#1e1912] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl text-left hover:bg-[#2a2218] transition-all group flex flex-col justify-between h-40"
                    >
                      <div>
                        <span className="text-xl">📚</span>
                        <h4 className="text-xs font-serif text-stone-100 font-semibold mt-2 group-hover:text-[#D4AF37]">
                          Dispensa Unificata Unica
                        </h4>
                        <p className="text-[10px] text-stone-500 mt-1">
                          Compilazione di tutti i capitoli di studio in un unico file stampabile.
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica Dispensa &rarr;</span>
                    </button>
                  </div>

                  {/* PORTALE ALLEGATI E DOCUMENTI CARICATI DALL'UTENTE */}
                  <div className="bg-stone-950/40 border border-[#D4AF37]/20 rounded-2xl p-5 space-y-4">
                    <div className="border-b border-white/5 pb-3">
                      <h4 className="text-xs font-serif text-[#D4AF37] font-bold tracking-widest uppercase flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                        📁 I Tuoi Documenti Caricati dell'Organizzazione
                      </h4>
                      <p className="text-[10px] text-stone-400">Risorse originali e file di governance integrati per l'auditing ISO 42001</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Documento 1: Blueprint */}
                      <a
                        href="/The_AI_Governance_Blueprint.pdf"
                        download="The_AI_Governance_Blueprint.pdf"
                        className="p-4 bg-stone-900/60 border border-white/5 hover:border-[#D4AF37]/50 rounded-xl transition-all group flex flex-col justify-between h-36"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xl">📄</span>
                            <img src={logoAcademy} className="h-3.5 object-contain opacity-85 group-hover:opacity-100 transition-opacity" alt="Academy Logo" />
                          </div>
                          <h5 className="text-xs font-serif text-stone-100 font-bold mt-2.5 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                            The AI Governance Blueprint
                          </h5>
                          <p className="text-[10px] text-stone-400 mt-1 line-clamp-2">
                            Il quadro strategico primario per la conformità organizzativa.
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica File Originale &rarr;</span>
                      </a>

                      {/* Documento 2: Strategic Governance */}
                      <a
                        href="/Strategic_AI_Governance.pdf"
                        download="Strategic_AI_Governance.pdf"
                        className="p-4 bg-stone-900/60 border border-white/5 hover:border-[#D4AF37]/50 rounded-xl transition-all group flex flex-col justify-between h-36"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xl">📄</span>
                            <img src={logoAcademy} className="h-3.5 object-contain opacity-85 group-hover:opacity-100 transition-opacity" alt="Academy Logo" />
                          </div>
                          <h5 className="text-xs font-serif text-stone-100 font-bold mt-2.5 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                            Strategic AI Governance
                          </h5>
                          <p className="text-[10px] text-stone-400 mt-1 line-clamp-2">
                            Linee guida dettagliate per l'auditing e la conformità dello standard ISO/IEC 42001.
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica File Originale &rarr;</span>
                      </a>

                      {/* Documento 3: Poster Mappatura */}
                      <a
                        href="/Gestire_l_IA_con_Responsabilita.png"
                        download="Gestire_l_IA_con_Responsabilità.png"
                        className="p-4 bg-stone-900/60 border border-white/5 hover:border-[#D4AF37]/50 rounded-xl transition-all group flex flex-col justify-between h-36"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xl">🖼️</span>
                            <img src={logoAcademy} className="h-3.5 object-contain opacity-85 group-hover:opacity-100 transition-opacity" alt="Academy Logo" />
                          </div>
                          <h5 className="text-xs font-serif text-stone-100 font-bold mt-2.5 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                            Gestire l'IA con Responsabilità
                          </h5>
                          <p className="text-[10px] text-stone-400 mt-1 line-clamp-2">
                            Mappatura ad alta risoluzione del piano dei controlli di sicurezza.
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-[#D4AF37] mt-3 block group-hover:underline">Scarica Immagine PNG &rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>
            </div>

            {/* Selected Masterclass Study Suite */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="course-study-suite">
              {/* Left Details & Lesson Tree Map - 5 columns */}
              <div className="lg:col-span-5 bg-[#121212] border border-white/5 rounded-3xl p-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="space-y-1.5">
                    <span className="bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-mono uppercase px-2.5 py-0.5 rounded border border-[#D4AF37]/15 font-bold">
                      PIANO OPERATIVO DI DOCENZA
                    </span>
                    <h3 className="text-lg font-serif italic text-white leading-snug mt-1 font-bold">
                      {selectedCourse.title}
                    </h3>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans">
                      {selectedCourse.description}
                    </p>
                  </div>

                  {/* Instructor Bio block */}
                  <div className="mt-4 p-3 bg-stone-950/60 rounded-xl border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stone-900 border border-[#D4AF37]/25 flex items-center justify-center font-bold font-serif text-[#D4AF37] text-xs">
                        {selectedCourse.instructor[0]}
                      </div>
                      <div>
                        <span className="block text-[8.5px] text-stone-500 font-mono uppercase">Docente Responsabile</span>
                        <span className="text-xs font-semibold text-stone-200">{selectedCourse.instructor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Learning Objectives */}
                  <div className="mt-4 space-y-2">
                    <h5 className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-bold">Obiettivi del Modulo</h5>
                    <ul className="space-y-1 text-xs text-stone-300">
                      {selectedCourse.learningObjectives.map((obj, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Lesson Stack Selector */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest flex items-center gap-2 font-bold">
                    <BookOpen className="w-3.5 h-3.5" /> INDICE CAPITOLI ATTIVI
                  </h4>
                  <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {selectedCourse.lessons.map((les, index) => {
                      const isCurrent = les.id === selectedLessonId;
                      const isCompleted = completedLessons.includes(les.id);
                      return (
                        <button
                          key={les.id}
                          onClick={() => {
                            setSelectedLessonId(les.id);
                            setStudyViewType("pdf");
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between text-xs font-sans ${
                            isCurrent
                              ? "bg-stone-900 border-[#D4AF37]/50 text-white font-medium shadow-lg"
                              : "bg-black/40 border-white/5 text-stone-300 hover:border-[#D4AF37]/30 hover:text-white"
                          }`}
                          id={`lesson-selector-${les.id}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-serif italic font-bold text-stone-600 text-xs">{index + 1}</span>
                            <div className="text-left">
                              <span className={`block transition-colors ${isCurrent ? 'text-white' : 'text-stone-300'}`}>
                                {les.title}
                              </span>
                              <span className="text-[8.5px] text-stone-500 font-mono">{les.duration}</span>
                            </div>
                          </div>
                          {isCompleted ? (
                            <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] fill-transparent shrink-0" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-stone-700 block shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Study reading pane - 7 columns */}
              <div className="lg:col-span-7 bg-[#121212] border border-white/5 rounded-3xl p-6 flex flex-col justify-between space-y-5 shadow-xl" id="media-theatre-display">
                
                {/* Header info */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-3 gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-[0.25em] block font-bold">
                      Dispensa Didattica Integrale
                    </span>
                    <h3 className="text-base font-serif italic text-stone-100 font-semibold">{selectedLesson.title}</h3>
                  </div>
                  
                  <span className="text-[9px] font-mono text-stone-400 bg-stone-950 px-2 py-1 rounded border border-white/5">
                    {selectedLesson.duration} di studio
                  </span>
                </div>

                {/* LETTORE AUDIO VOCE NARRANTE - SCRIPT PDF VERBATIM */}
                <div className="bg-stone-950/90 border border-[#D4AF37]/30 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xl" id="voce-narrante-player">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                        <span className="text-sm">🎙️</span>
                      </div>
                      <div>
                        <h4 className="text-[11px] font-serif text-stone-100 font-bold uppercase tracking-wider">Voce Narrante d'Esame</h4>
                        <span className="text-[7.5px] bg-stone-900 text-[#D4AF37] font-mono px-1.5 py-0.5 rounded tracking-widest border border-[#D4AF37]/20 uppercase inline-block mt-0.5">AUDIO PDF INSEGNAMENTO ATTIVO</span>
                      </div>
                    </div>
                    
                    {/* Audio Speed selection button */}
                    <div className="flex items-center gap-1.5 self-end sm:self-auto">
                      <span className="text-[8px] font-mono text-stone-500 uppercase">Velocità:</span>
                      <button
                        onClick={() => {
                          const speeds = [1, 1.25, 1.5, 2];
                          const nextIdx = (speeds.indexOf(audioSpeed) + 1) % speeds.length;
                          setAudioSpeed(speeds[nextIdx]);
                          if (audioPlaying) {
                            startNarrativeAudio(currentAudioIndex, speeds[nextIdx]);
                          }
                        }}
                        className="text-[8.5px] font-mono bg-stone-900 border border-white/10 hover:border-[#D4AF37] text-stone-100 px-2 py-0.5 rounded transition-all"
                      >
                        {audioSpeed}x
                      </button>
                    </div>
                  </div>

                  {/* Wave e selezione traccia */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    {/* Selector */}
                    <div className="md:col-span-5 space-y-2">
                      <div>
                        <label className="block text-[8px] font-mono text-stone-500 uppercase tracking-widest mb-1">Traccia Slide d'Esame</label>
                        <select
                          value={currentAudioIndex}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setCurrentAudioIndex(val);
                            if (audioPlaying) {
                              startNarrativeAudio(val, audioSpeed);
                            }
                          }}
                          className="w-full bg-[#121212] border border-white/10 text-stone-200 rounded-lg p-1 text-xs font-serif font-medium focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                        >
                          {VOCE_NARRANTE_TRACKS.map((t, idx) => (
                            <option key={idx} value={idx}>
                              {t.slide} — {t.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {availableVoices.length > 0 && (
                        <div>
                          <label className="block text-[8px] font-mono text-[#D4AF37] uppercase tracking-widest mb-1">
                            ♀️ Seleziona Voce Femmina / Premium
                          </label>
                          <select
                            value={selectedVoiceName}
                            onChange={(e) => {
                              setSelectedVoiceName(e.target.value);
                              if (audioPlaying) {
                                stopNarrativeAudio();
                                setTimeout(() => {
                                  startNarrativeAudio(currentAudioIndex, audioSpeed);
                                }, 150);
                              }
                            }}
                            className="w-full bg-[#121212] border border-white/10 text-[10px] text-stone-200 rounded-lg p-1 font-mono focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                          >
                            {availableVoices.map((v) => {
                              const isFemale = ["gemma", "elsa", "alice", "paola", "federica", "cosmopolitan", "samantha", "sara", "lucia", "female", "femm"].some(kw => v.name.toLowerCase().includes(kw));
                              return (
                                <option key={v.name} value={v.name}>
                                  {isFemale ? "♀️ PREMIUM FEMMINILE: " : "🎤 VOCE ALTERNATIVA: "} {v.name.replace("Microsoft", "MS")}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Progress e wave */}
                    <div className="md:col-span-7 flex flex-col justify-end space-y-1.5">
                      <div className="flex items-end gap-[2px] px-1 h-5 select-none bg-stone-900/40 py-1 justify-center rounded border border-white/5">
                        {[...Array(24)].map((_, idx) => {
                          const hVar = audioPlaying 
                            ? Math.sin((audioProgress * 0.4) + idx) * 8 + 10
                            : 3;
                          return (
                            <div 
                              key={idx}
                              className={`w-[3px] rounded-full transition-all duration-300 ${
                                audioPlaying ? 'bg-amber-400 opacity-90' : 'bg-stone-700 opacity-30'
                              }`}
                              style={{ height: `${Math.max(3, Math.min(16, hVar))}px` }}
                            />
                          );
                        })}
                      </div>

                      {/* Progress slider bar finta */}
                      <div className="space-y-0.5">
                        <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-500 uppercase">
                          <span>Avanzamento</span>
                          <span>{audioProgress}%</span>
                        </div>
                        <div className="w-full h-[3px] bg-stone-900 border border-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-500 to-[#D4AF37] transition-all duration-300"
                            style={{ width: `${audioProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Playback Controls & Excerpt */}
                  <div className="flex items-center justify-between bg-stone-900/50 p-2 rounded-xl border border-white/5">
                    <p className="text-[9.5px] text-stone-400 italic line-clamp-1 max-w-[70%] font-sans">
                      💬 "{VOCE_NARRANTE_TRACKS[currentAudioIndex].text}"
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const prev = (currentAudioIndex - 1 + VOCE_NARRANTE_TRACKS.length) % VOCE_NARRANTE_TRACKS.length;
                          setCurrentAudioIndex(prev);
                          if (audioPlaying) {
                            startNarrativeAudio(prev, audioSpeed);
                          }
                        }}
                        className="text-stone-400 hover:text-white transition-all text-xs px-1"
                        title="Slide Precedente"
                      >
                        ◀
                      </button>

                      <button
                        onClick={() => {
                          if (audioPlaying) {
                            stopNarrativeAudio();
                          } else {
                            setAudioPlaying(true);
                            startNarrativeAudio(currentAudioIndex, audioSpeed);
                          }
                        }}
                        className="w-7 h-7 rounded-full bg-gradient-to-r from-amber-500 to-[#D4AF37] text-stone-950 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md focus:outline-none"
                      >
                        {audioPlaying ? (
                          <span className="text-[10px]">⏸</span>
                        ) : (
                          <span className="text-[10px] pl-[1px]">▶</span>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          const next = (currentAudioIndex + 1) % VOCE_NARRANTE_TRACKS.length;
                          setCurrentAudioIndex(next);
                          if (audioPlaying) {
                            startNarrativeAudio(next, audioSpeed);
                          }
                        }}
                        className="text-stone-400 hover:text-white transition-all text-xs px-1"
                        title="Slide Successiva"
                      >
                        ▶
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#090909] rounded-2xl border border-white/5 p-6 hover:border-[#D4AF37]/20 transition-all flex-1 min-h-[400px] overflow-y-auto space-y-5 border-dashed" id="pdf-doc-reader">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <img src={logoAcademy} className="h-4 object-contain opacity-90 hidden sm:block mr-1" alt="Academy Logo" />
                      <FileText className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">INSEGNAMENTO TEORICO-PRATICO</span>
                    </div>

                    {/* INTERACTIVE STUDY MODE SWITCHER */}
                    <div className="flex items-center gap-1.5 bg-stone-950 p-1 rounded-xl border border-white/5 self-start sm:self-auto">
                      <button
                        onClick={() => setStudyViewType("pdf")}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-mono uppercase font-bold tracking-wider transition-all cursor-pointer ${
                          studyViewType === "pdf"
                            ? "bg-[#D4AF37] text-stone-950 shadow-md"
                            : "text-stone-400 hover:text-white"
                        }`}
                        title="Visualizza il documento PDF reale originale inserito"
                      >
                        📄 PDF Reale
                      </button>
                      <button
                        onClick={() => setStudyViewType("text")}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-mono uppercase font-bold tracking-wider transition-all cursor-pointer ${
                          studyViewType === "text"
                            ? "bg-[#D4AF37] text-stone-950 shadow-md"
                            : "text-stone-400 hover:text-white"
                        }`}
                        title="Leggi la trascrizione testuale con l'evidenziatore interattivo"
                      >
                        📝 Note Testo
                      </button>
                    </div>

                    <button
                      onClick={() => handleDownloadPDF(selectedLesson)}
                      className="flex items-center gap-1.5 px-3 py-1 bg-stone-900 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-950 text-[10px] font-mono uppercase font-bold rounded-lg transition-all shadow-md active:scale-95 cursor-pointer"
                      title="Scarica la dispensa didattica in formato PDF/HTML"
                      id="btn-download-pdf-chapter"
                    >
                      <Download className="w-3 h-3" /> Scarica Capitolo
                    </button>
                  </div>

                  {studyViewType === "pdf" ? (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="p-3.5 bg-amber-500/10 border border-[#D4AF37]/20 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                        <div className="space-y-0.5">
                          <span className="text-[9px] bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/35 px-1.5 py-0.5 rounded uppercase font-mono font-bold">Documentazione Integrale Sbloccata</span>
                          <h4 className="text-xs font-serif italic text-stone-200 mt-1">
                            Dispositivo di lettura: <strong className="text-stone-100 text-xs">{getPdfUrlForLesson(selectedLessonId, selectedCourseId).replace("/", "").split("#")[0]}</strong>
                          </h4>
                        </div>
                        <a 
                          href={getPdfUrlForLesson(selectedLessonId, selectedCourseId)} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-stone-950 text-[#D4AF37] border border-white/5 hover:border-[#D4AF37] text-[10px] font-mono uppercase font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 hover:text-white cursor-pointer active:scale-95 shadow"
                        >
                          <span>↗ Schermo Intero (Nuovo Tab)</span>
                        </a>
                      </div>

                      <div className="w-full h-[620px] rounded-2xl overflow-hidden border border-white/5 bg-stone-950 shadow-2xl relative">
                        <iframe
                          key={`${selectedCourseId}-${selectedLessonId}`}
                          src={`${getPdfUrlForLesson(selectedLessonId, selectedCourseId)}&toolbar=1&navpanes=0&scrollbar=1&statusbar=0`}
                          className="w-full h-full border-none"
                          title="Real PDF Viewer d'Esame"
                        />
                      </div>
                    </div>
                  ) : (
                    <div 
                      className="prose prose-invert max-w-none text-xs leading-relaxed text-stone-300 font-sans whitespace-pre-line space-y-4 select-text selection:bg-[#D4AF37]/35 selection:text-white animate-fadeIn"
                      onMouseUp={() => {
                        const sel = window.getSelection();
                        if (sel) {
                          const selectedText = sel.toString().trim();
                          if (selectedText.length > 2) {
                            setSelectedTextForNote(selectedText);
                          }
                        }
                      }}
                    >
                      {selectedLesson.pdfContent ? (
                        renderContentWithHighlights(selectedLesson.pdfContent)
                      ) : (
                        renderContentWithHighlights(
                          `### Testo Didattico Associato\n\nQuesta lezione approfondisce gli aspetti pratici e i controlli normativi per la lezione **"${selectedLesson.title}"**.\n\n*Si prega di completare lo studio della dispensa e di consultare il Glossario AIMS ufficiale in fondo alla pagina per chiarire ciascuno dei termini tecnici definiti dallo standard (es. organizzazione, dichiarazione di applicabilità, alta dirigenza).*`
                        )
                      )}
                    </div>
                  )}

                  {/* Quick Warning boxes for Specific Clauses to look realistic with PDF styling */}
                  <div className="mt-5 p-4 bg-[#D4AF37]/5 rounded-xl border border-[#D4AF37]/10 space-y-1">
                    <div className="flex items-center gap-2 text-[9px] font-mono text-[#D4AF37] uppercase font-bold">
                      <AlertCircle className="w-3.5 h-3.5" /> REQUISITO DI APPRENDIMENTO
                    </div>
                    <p className="text-[11px] text-stone-400 leading-normal font-sans">
                      Questo testo riproduce fedelmente i concetti chiave e i controlli dello standard ISO/IEC 42001:2023. Lo studio accurato sblocca le risposte necessarie per l'esame finale.
                    </p>
                  </div>

                  {/* Interactive Notes Console */}
                  <div className="mt-6 pt-5 border-t border-white/5 space-y-4 font-sans" id="study-notes-console">
                    <div className="flex items-center gap-2">
                      <Highlighter className="w-4 h-4 text-[#D4AF37]" />
                      <h4 className="text-xs uppercase tracking-wider font-mono text-[#D4AF37] font-bold">
                        Strumenti di Studio: Evidenziatore &amp; Note
                      </h4>
                    </div>

                    {/* Tutorial Hint */}
                    <p className="text-[11px] text-stone-500 leading-normal">
                      💡 <strong>Seleziona con il mouse</strong> un pezzo di testo qui sopra nel lettore per caricarlo automaticamente nell'evidenziatore, oppure compilalo manualmente qui sotto.
                    </p>

                    {/* Editor Form */}
                    <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 space-y-3">
                      <div>
                        <label className="block text-[9px] uppercase tracking-wider text-stone-400 font-mono mb-1 font-bold">
                          Testo da Evidenziare
                        </label>
                        <textarea
                          rows={2}
                          value={selectedTextForNote}
                          onChange={(e) => setSelectedTextForNote(e.target.value)}
                          placeholder="Fai doppio clic o trascina il cursore sul testo del capitolo soprastante per selezionarlo, oppure digita/incolla qui il passaggio chiave..."
                          className="w-full bg-black/60 border border-white/10 rounded-xl p-2.5 text-xs text-stone-200 placeholder-stone-605 focus:outline-none focus:border-[#D4AF37]/50"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-stone-400 font-mono mb-1 font-bold">
                            Nota di Studio / Appunto Personale (Opzionale)
                          </label>
                          <input
                            type="text"
                            value={noteInputText}
                            onChange={(e) => setNoteInputText(e.target.value)}
                            placeholder="es. Da ricordare per la Gap Analysis..."
                            className="w-full h-[38px] bg-black/60 border border-white/10 rounded-xl px-3 text-xs text-stone-250 placeholder-stone-600 focus:outline-none focus:border-[#D4AF37]/50"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-stone-400 font-mono mb-1 font-bold">
                            Colore Evidenziatore
                          </label>
                          <div className="flex items-center gap-3 h-[38px]">
                            {[
                              { id: "golden", name: "Oro Glam", bg: "bg-[#D4AF37]", border: "border-[#D4AF37]" },
                              { id: "rose", name: "Rosa Aura", bg: "bg-rose-500", border: "border-rose-500" },
                              { id: "emerald", name: "Smeraldo SGIA", bg: "bg-[#10b981]", border: "border-[#10b981]" }
                            ].map((col) => (
                              <button
                                key={col.id}
                                type="button"
                                onClick={() => setNoteColor(col.id as any)}
                                className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono rounded-lg border transition-all ${
                                  noteColor === col.id
                                    ? `bg-stone-900 border-${col.id === 'golden' ? '[#D4AF37]' : col.id === 'rose' ? 'rose-500' : '[#10b981]'} text-white font-semibold`
                                    : "bg-black/30 border-white/5 text-stone-500 hover:text-stone-300"
                                }`}
                              >
                                <span className={`w-2 h-2 rounded-full ${col.bg}`} />
                                {col.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        {selectedTextForNote ? (
                          <button
                            type="button"
                            onClick={() => setSelectedTextForNote("")}
                            className="text-[10px] font-mono text-stone-500 hover:text-stone-300 transition-colors"
                          >
                            Cancella selezione
                          </button>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={handleCreateNote}
                          disabled={!selectedTextForNote.trim()}
                          className={`px-4 py-2 rounded-xl text-[10.5px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                            selectedTextForNote.trim()
                              ? "bg-[#D4AF37] text-black hover:brightness-110 cursor-pointer"
                              : "bg-stone-900 border border-white/5 text-stone-605 cursor-not-allowed"
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" /> Salva ed Evidenzia
                        </button>
                      </div>
                    </div>

                    {/* Saved Notes List for current lesson ID */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-stone-950/40 p-1.5 rounded-xl px-3 border border-white/5">
                        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block font-bold">
                          Appunti di questo Capitolo ({studyNotes.filter(n => n.lessonId === selectedLessonId).length})
                        </span>
                        {studyNotes.filter(n => n.lessonId === selectedLessonId).length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const notesToExport = studyNotes.filter(n => n.lessonId === selectedLessonId);
                              const md = notesToExport
                                .map(n => `- **Evidenziato**: "${n.highlightedText}"\n  **Nota**: ${n.noteText || "Nessuna"}`)
                                .join("\n\n");
                              navigator.clipboard.writeText(md);
                              alert("Note copiate negli appunti in formato Markdown!");
                            }}
                            className="text-[9px] font-mono text-[#D4AF37] hover:underline"
                          >
                            Esporta in Appunti / MD
                          </button>
                        )}
                      </div>

                      {studyNotes.filter(n => n.lessonId === selectedLessonId).length === 0 ? (
                        <div className="text-center p-6 border border-white/5 rounded-2xl bg-[#090909] text-[10.5px] text-stone-500 italic">
                          Nessun appunto inserito per questo capitolo. Seleziona del testo qui sopra per iniziare!
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 gap-2.5 max-h-[250px] overflow-y-auto pr-1 text-left">
                          {studyNotes
                            .filter(n => n.lessonId === selectedLessonId)
                            .map((note) => {
                              let leftColor = "border-l-4 border-l-[#D4AF37]";
                              let noteBg = "bg-[#D4AF37]/5";
                              if (note.color === "rose") {
                                leftColor = "border-l-4 border-l-rose-500";
                                noteBg = "bg-rose-500/5";
                              } else if (note.color === "emerald") {
                                leftColor = "border-l-4 border-l-emerald-500";
                                noteBg = "bg-emerald-500/5";
                              }

                              return (
                                <div
                                  key={note.id}
                                  className={`rounded-xl border border-white/5 p-3 flex justify-between items-start gap-3 transition-all ${leftColor} ${noteBg}`}
                                >
                                  <div className="space-y-1.5 flex-1 min-w-0">
                                    <p className="text-[11px] text-stone-200 italic font-mono leading-relaxed line-clamp-2">
                                      "{note.highlightedText}"
                                    </p>
                                    {note.noteText && (
                                      <p className="text-xs text-stone-400 font-sans leading-normal flex items-start gap-1">
                                        <span className="text-[#D4AF37] font-semibold text-[10px] uppercase font-mono mt-0.5 select-none">[Nota]:</span>
                                        {note.noteText}
                                      </p>
                                    )}
                                    <span className="block text-[8px] text-stone-500 font-mono">
                                      {new Date(note.createdAt).toLocaleString("it-IT")}
                                    </span>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => handleDeleteNote(note.id)}
                                    className="p-1.5 text-stone-500 hover:text-rose-400 transition-colors rounded-lg bg-black/40 hover:bg-rose-500/10 border border-white/5 shrink-0"
                                    title="Elimina Appunto ed Evidenziatore"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              );
                            })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mark as completed controls block */}
                <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="flex items-center gap-2 text-stone-500 font-mono text-[9.5px]">
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>L'avanzamento viene salvato in locale nel browser</span>
                  </div>

                  <button
                    onClick={() => {
                      const list = completedLessons.includes(selectedLessonId)
                        ? completedLessons.filter((id) => id !== selectedLessonId)
                        : [...completedLessons, selectedLessonId];
                      updateCompletedLessons(list);
                    }}
                    className={`px-4 py-2 rounded-xl text-[10.5px] font-mono uppercase tracking-wide border transition-all cursor-pointer ${
                      completedLessons.includes(selectedLessonId)
                        ? "bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]"
                        : "bg-transparent border-white/10 text-stone-300 hover:text-white"
                    }`}
                  >
                    {completedLessons.includes(selectedLessonId) ? "✓ CAPITOLO COMPLETATO" : "SEGNA COME COMPLETATO"}
                  </button>
                </div>
              </div>

            </div>

            {/* SECTION: GLOSSARIO TECNICO AIMS (ISO/IEC 42001:2023) */}
            <div className="bg-[#121212] border border-white/5 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl" id="glossario-aims-section">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/5 pb-4 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] text-[10px] font-mono uppercase tracking-[0.2em] font-bold">TERMINOLOGIA UFFICIALE</span>
                  </div>
                  <h3 className="text-2xl font-serif italic text-white font-bold">Glossario AIMS (ISO/IEC 42001:2023)</h3>
                  <p className="text-xs text-stone-400 font-sans max-w-xl">
                    Consulta i termini e le definizioni formali stabiliti nella Sezione 3 dello Standard Internazionale per favorire la corretta interpretazione dei requisiti di conformità.
                  </p>
                </div>
                
                {/* Search & Filter Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                  {/* Search input with icon */}
                  <div className="relative flex-1 sm:w-64">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
                      <Search className="h-3.5 w-3.5" />
                    </span>
                    <input
                      type="text"
                      value={glossarySearch}
                      onChange={(e) => setGlossarySearch(e.target.value)}
                      placeholder="Cerca termine o definizione..."
                      className="w-full pl-9 pr-4 py-2 bg-stone-950 border border-white/10 rounded-xl text-xs text-stone-250 placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]/50 focus:ring-1 focus:ring-[#D4AF37]/50 font-sans transition-all"
                    />
                  </div>

                  {/* Clause Select Filter */}
                  <div className="relative">
                    <select
                      value={selectedGlossaryClause}
                      onChange={(e) => setSelectedGlossaryClause(e.target.value)}
                      className="w-full sm:w-auto pl-3 pr-8 py-2 bg-stone-950 border border-white/10 rounded-xl text-xs text-stone-300 focus:outline-none focus:border-[#D4AF37]/50 focus:ring-1 focus:ring-[#D4AF37]/50 font-sans appearance-none select-none cursor-pointer"
                    >
                      <option value="all">Tutti i Capitoli</option>
                      <option value="Clausola 3.1">Soggetti & Org (3.1 - 3.3)</option>
                      <option value="Clausola 3.4">Sistema & Dir. (3.4 - 3.6)</option>
                      <option value="Clausola 3.7">Governance & Rischio (3.7 - 3.20)</option>
                      <option value="Clausola 3.21">Controlli & Impatto (3.21 - 3.26)</option>
                    </select>
                    {/* Decorative Chevron/Arrow inside select */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-stone-400">
                      <Filter className="h-3 w-3 text-stone-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Glossary Grid Result Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-h-[500px] overflow-y-auto pr-1 select-none scrollbar-thin scrollbar-thumb-stone-850 scrollbar-track-transparent">
                {AIMS_GLOSSARY.filter((entry) => {
                  const matchesSearch = entry.term.toLowerCase().includes(glossarySearch.toLowerCase()) || 
                                        entry.definition.toLowerCase().includes(glossarySearch.toLowerCase());
                  
                  // Helper categories groupings mapped logically
                  let matchesGroup = true;
                  if (selectedGlossaryClause !== "all") {
                    const numberPart = parseFloat(entry.term.match(/\d+\.\d+/)?.[0] || "0");
                    if (selectedGlossaryClause === "Clausola 3.1") {
                      matchesGroup = numberPart >= 3.1 && numberPart <= 3.3;
                    } else if (selectedGlossaryClause === "Clausola 3.4") {
                      matchesGroup = numberPart >= 3.4 && numberPart <= 3.6;
                    } else if (selectedGlossaryClause === "Clausola 3.7") {
                      matchesGroup = numberPart >= 3.7 && numberPart <= 3.20;
                    } else if (selectedGlossaryClause === "Clausola 3.21") {
                      matchesGroup = numberPart >= 3.21 && numberPart <= 3.26;
                    }
                  }
                  
                  return matchesSearch && matchesGroup;
                }).map((entry, index) => (
                  <div 
                    key={entry.term}
                    className="p-5 bg-stone-950/70 border border-white/5 rounded-2xl flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all group hover:bg-[#121212]/40"
                    id={`glossary-entry-${index}`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">
                        <span>{entry.clause || "Clausola 3"}</span>
                        <span className="text-stone-600 bg-stone-900 border border-white/5 px-2 py-0.5 rounded">Rif. Standard</span>
                      </div>
                      
                      <h4 className="text-sm font-serif font-bold italic text-stone-100 uppercase tracking-tight group-hover:text-[#D4AF37] transition-all">
                        {entry.term}
                      </h4>
                      
                      <p className="text-xs text-stone-300 leading-relaxed font-sans">
                        {entry.definition}
                      </p>
                    </div>

                    {/* Expandable Notes for True Craftsmanship */}
                    {entry.notes && entry.notes.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-white/5 space-y-1">
                        <span className="text-[9px] font-mono uppercase text-stone-500 block font-semibold">Note Ufficiali dello Standard:</span>
                        {entry.notes.map((note, nIdx) => (
                          <p key={nIdx} className="text-[10px] text-stone-400 font-mono leading-normal pl-2 border-l border-[#D4AF37]/30 font-light">
                            {note}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Empty Search Fallback */}
                {AIMS_GLOSSARY.filter((entry) => {
                  const matchesSearch = entry.term.toLowerCase().includes(glossarySearch.toLowerCase()) || 
                                        entry.definition.toLowerCase().includes(glossarySearch.toLowerCase());
                  
                  let matchesGroup = true;
                  if (selectedGlossaryClause !== "all") {
                    const numberPart = parseFloat(entry.term.match(/\d+\.\d+/)?.[0] || "0");
                    if (selectedGlossaryClause === "Clausola 3.1") {
                      matchesGroup = numberPart >= 3.1 && numberPart <= 3.3;
                    } else if (selectedGlossaryClause === "Clausola 3.4") {
                      matchesGroup = numberPart >= 3.4 && numberPart <= 3.6;
                    } else if (selectedGlossaryClause === "Clausola 3.7") {
                      matchesGroup = numberPart >= 3.7 && numberPart <= 3.20;
                    } else if (selectedGlossaryClause === "Clausola 3.21") {
                      matchesGroup = numberPart >= 3.21 && numberPart <= 3.26;
                    }
                  }
                  return matchesSearch && matchesGroup;
                }).length === 0 && (
                  <div className="col-span-full py-8 text-center bg-stone-950/40 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center space-y-2">
                    <span className="text-stone-500 font-mono text-xs">Nessun termine corrispondente trovato per "{glossarySearch}"</span>
                    <button
                      onClick={() => { setGlossarySearch(""); setSelectedGlossaryClause("all"); }}
                      className="text-[#D4AF37] hover:underline text-xs font-mono"
                    >
                      Resetta Filtri di Ricerca
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: AUDIT COMPLIANCE ORACLE (AI CONSULTANT) */}
        {activeTab === "oracle" && (
          <div className="space-y-8 animate-fadeIn" id="aesthetics-oracle-view">
            <div className="border-b border-white/5 pb-5">
              <span className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-medium font-mono">Modello Predittivo Gemini</span>
              <h1 className="text-3xl font-serif italic text-white mt-1">Oracolo d'Audit & Gap Assessment</h1>
              <p className="text-xs text-white/50 font-sans mt-1.5 max-w-xl">
                Sfrutta l'intelligenza avanzata di Gemini per analizzare in tempo reale i gap architetturali e i requisiti di mitigazione. L'Oracolo redigerà un dossier di remediation completo.
              </p>
            </div>

            {/* Mount our AiConsultant component */}
            <AiConsultant />
          </div>
        )}

        {/* TAB 5: GRADUATION EXAM & CERTIFICATE */}
        {activeTab === "exam" && (
          <div className="space-y-10" id="exam-certification-view">
            
            {/* Page header banner with status warnings */}
            <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <span className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-medium font-mono">Traguardo Verification</span>
                <h1 className="text-2xl sm:text-3xl font-serif italic text-white flex items-center gap-2">
                  Test di Verifica Finale ISO 42001 &amp; Glam Aura
                </h1>
                <p className="text-xs text-stone-400 font-sans max-w-xl">
                  Dimostra la tua comprensione delle clausole principali, dei requisiti d'impatto algoritmico e del framework dell'Allegato A.
                </p>
              </div>

              <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-left font-mono text-[11px] leading-relaxed shrink-0">
                <span className="block uppercase text-stone-500 font-medium tracking-widest mb-1 font-bold">Stato Profilo Studente</span>
                <div>Capitoli completati: <span className="text-white font-bold">{completedLessons.length}</span> di {totalLessonsCount}</div>
                <div>Avanzamento didattico: <span className="text-[#D4AF37] font-semibold">{completionPercentage}%</span></div>
              </div>
            </div>

            {/* Conditional Certificate display if passed, otherwise quiz */}
            {quizSubmitted && quizScore === 100 ? (
              
              /* EXQUISITE PRINTABLE GOLDEN ACADEMY CERTIFICATE OF GRADUATION */
              <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn" id="graduate-ceremony-hull">
                
                {/* Celebration alert banner */}
                <div className="bg-[#D4AF37]/5 border-2 border-dashed border-[#D4AF37]/50 rounded-2xl p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mx-auto animate-bounce">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-white italic">Congratulazioni, hai superato l'esame!</h3>
                  <p className="text-xs text-stone-400 max-w-md mx-auto font-sans leading-relaxed">
                    Hai superato a pieni voti il test di verifica. La tua comprensione della conformità della ISO/IEC 42001:2023 è stata verificata con successo. Inserisci il tuo nome sotto per stampare l'attestato.
                  </p>
                  
                  {/* Student Name interactive form */}
                  <div className="max-w-xs mx-auto space-y-2 pt-2">
                    <label className="block text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold text-center font-mono">Nome e Cognome dello Studente</label>
                    <input
                      type="text"
                      className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-2.5 text-center text-white focus:outline-none focus:border-[#D4AF37] font-serif text-lg italic"
                      placeholder="E.g. Dr. Mario Rossi"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        localStorage.setItem("aura_student_name", e.target.value);
                      }}
                    />
                  </div>
                </div>

                {/* Printable High-Luxury Certificate */}
                <div 
                  className="bg-black text-[#f2e7c9] border-[16px] border-[#1C160B] rounded-3xl p-8 sm:p-14 relative overflow-hidden flex flex-col justify-between items-center text-center shadow-2xl min-h-[500px]"
                  style={{
                    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8), inset 0 0 20px rgba(212,175,55,0.08)",
                    borderColor: "#171412"
                  }}
                  id="printable-luxury-certificate"
                >
                  {/* Intricate Corner Gold Accents */}
                  <div className="absolute top-4 left-4 text-[#D4AF37] text-xl font-serif pointer-events-none opacity-40">&#10043;</div>
                  <div className="absolute top-4 right-4 text-[#D4AF37] text-xl font-serif pointer-events-none opacity-40">&#10043;</div>
                  <div className="absolute bottom-4 left-4 text-[#D4AF37] text-xl font-serif pointer-events-none opacity-40">&#10043;</div>
                  <div className="absolute bottom-4 right-4 text-[#D4AF37] text-xl font-serif pointer-events-none opacity-40">&#10043;</div>

                  {/* Faint luxury background watermark */}
                  <div className="absolute inset-2 border border-[#D4AF37]/15 pointer-events-none flex items-center justify-center opacity-10">
                    <div className="w-[300px] h-[300px] rounded-full border-[8px] border-[#D4AF37]" />
                  </div>

                  {/* Certificate headers */}
                  <div className="space-y-4 relative z-10">
                    <span className="text-[#D4AF37] text-xs font-mono tracking-[0.4em] uppercase block font-bold">
                      ISO/IEC 42001:2023 STUDY PORTAL &amp; STUDY PATH
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif italic text-[#f2e7c9] font-medium tracking-wide">
                      Attestato di Studio e Competenza
                    </h2>
                    <span className="w-16 h-0.5 bg-[#D4AF37] block mx-auto mt-4" />
                  </div>

                  {/* Body text representation */}
                  <div className="space-y-3 my-8 relative z-10">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-mono">SI ATTESTA CHE LO STUDENTE</p>
                    <h3 className="text-3xl sm:text-4xl font-serif text-[#D4AF37] italic font-semibold">
                      {studentName || "Studente Glam Aura"}
                    </h3>
                    <p className="text-xs text-stone-300 max-w-lg mx-auto leading-relaxed font-sans">
                      ha completato con successo lo studio approfondito dei Sistemi di Gestione dell'Intelligenza Artificiale (SGIA / AIMS), superando le verifiche di comprensione, le logiche di allineamento organizzativo e i controlli dello standard internazionale ISO/IEC 42001:2023.
                    </p>
                  </div>

                  {/* Digital Signature Block */}
                  <div className="grid grid-cols-2 gap-12 w-full max-w-lg mt-6 relative z-10 text-stone-400 font-sans">
                    <div className="border-t border-[#D4AF37]/20 pt-2.5 text-center">
                      <span className="block text-[10px] uppercase tracking-widest font-mono text-stone-555">Registro Didattico</span>
                      <span className="text-xs font-serif text-stone-300 italic">Glam Aura Registry</span>
                    </div>
                    <div className="border-t border-[#D4AF37]/20 pt-2.5 text-center">
                      <span className="block text-[10px] uppercase tracking-widest font-mono text-stone-555">Firma Direzione Glam Aura</span>
                      <span className="text-xs font-serif text-[#D4AF37] italic font-semibold">Marialuisa Portaluppi, DPO</span>
                    </div>
                  </div>

                  {/* Certified badge stamp */}
                  <div className="absolute right-12 top-12 opacity-15 pointer-events-none mt-2">
                    <div className="w-20 h-20 rounded-full border-4 border-double border-[#D4AF37] flex items-center justify-center font-mono text-[9px] text-[#D4AF37] select-none font-bold tracking-tighter">
                      AURA COMPLIANCE
                    </div>
                  </div>
                </div>

                {/* Print button & reset controls */}
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={printCertificate}
                    className="py-3.5 px-6 bg-[#D4AF37] hover:bg-[#c9a633] text-black rounded-xl text-xs font-semibold uppercase tracking-widest hover:brightness-110 shadow-lg flex items-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Stampa l'Attestato
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="py-3.5 px-6 bg-transparent border border-white/10 text-stone-400 rounded-xl text-xs font-semibold uppercase tracking-widest hover:text-white"
                  >
                    Ripeti il Test di Verifica
                  </button>
                </div>
              </div>

            ) : (
              
              /* PRESTIGE CERTIFICATION KNOWLEDGE EXAM */
              <div className="max-w-3xl mx-auto space-y-8" id="certification-exam-core">
                <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  {/* Warning message if student has not finished the classes */}
                  {completionPercentage < 100 && (
                    <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-4 rounded-xl flex gap-3 text-xs text-[#D4AF37] leading-relaxed">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <span className="font-semibold uppercase tracking-wider block">ATTENZIONE REQUISITI PRE-GRADUATION</span>
                        Non hai ancora completato tutte le {totalLessonsCount} lezioni didattiche di formazione (Moduli completi al {completionPercentage}%). Puoi eseguire l'esame per testare la tua conoscenza, ma per l'emissione formale del certificato è caldamente consigliato completare i moduli.
                      </div>
                    </div>
                  )}

                  <div className="border-b border-white/5 pb-4">
                    <h3 className="text-lg font-serif italic text-stone-100 font-bold">Questionario Ufficiale di Qualificazione</h3>
                    <p className="text-xs text-stone-500 font-mono mt-0.5 uppercase tracking-wider">È richiesto il 100% di risposte esatte per ricevere le credenziali.</p>
                  </div>

                  {/* Question Loop */}
                  <div className="space-y-6">
                    {CERTIFICATE_QUIZ.map((q, qIndex) => {
                      const isOptionSelected = quizAnswers[q.id] !== undefined;
                      return (
                        <div key={q.id} className="space-y-3" id={`quiz-block-${q.id}`}>
                          <h4 className="text-sm font-serif text-stone-200 font-medium">
                            {qIndex + 1}. {q.question}
                          </h4>
                          
                          <div className="grid grid-cols-1 gap-2 text-xs">
                            {q.options.map((opt, optIdx) => {
                              const isSelected = quizAnswers[q.id] === optIdx;
                              const isCorrect = optIdx === q.correctIndex;
                              
                              let optionStyle = "bg-black/50 border-white/5 text-stone-400 hover:text-white hover:bg-stone-900";
                              if (quizSubmitted) {
                                if (isCorrect) {
                                  optionStyle = "bg-emerald-950/40 border-emerald-500 text-emerald-400 font-semibold";
                                } else if (isSelected) {
                                  optionStyle = "bg-rose-950/40 border-rose-550 text-rose-400";
                                }
                              } else if (isSelected) {
                                optionStyle = "bg-[#D4AF37]/10 border-[#D4AF37] text-white";
                              }

                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => {
                                    if (quizSubmitted) return;
                                    setQuizAnswers({
                                      ...quizAnswers,
                                      [q.id]: optIdx
                                    });
                                  }}
                                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${optionStyle}`}
                                  disabled={quizSubmitted}
                                  id={`quiz-opt-${q.id}-${optIdx}`}
                                >
                                  <span>{opt}</span>
                                  {isSelected && !quizSubmitted && (
                                    <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Post-submission explanation summary */}
                          {quizSubmitted && (
                            <div className="p-3 bg-stone-950 rounded-xl text-[11px] text-stone-450 leading-relaxed italic font-sans border border-white/5">
                              <span className="font-semibold uppercase text-stone-400 tracking-wider font-mono block not-italic mb-0.5">Nota Esplicativa:</span>
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Submission triggers */}
                  {!quizSubmitted ? (
                    <button
                      onClick={submitQuiz}
                      className="w-full py-3.5 bg-gradient-to-tr from-[#D4AF37] to-[#f9e5a2] text-black rounded-xl text-xs uppercase font-mono tracking-widest font-bold"
                    >
                      Completa e Invia Risposte Esame
                    </button>
                  ) : (
                    <div className="space-y-4 pt-4 border-t border-white/5 text-center">
                      <div className="text-xl font-serif text-white italic">
                        Esame Chiuso Con: <span className={quizScore === 100 ? "text-[#D4AF37]" : "text-rose-400"}>{quizScore}% Risposte Esatte</span>
                      </div>
                      
                      {quizScore === 100 ? (
                        <div className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                          Eccellente! Hai dimostrato piena conoscenza della norma ISO/IEC 42001:2023. Inserisci il tuo nome sopra per generare e scaricare l'attestato ufficiale.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-xs text-rose-300 max-w-md mx-auto leading-relaxed">
                            Punteggio ottenuto {quizScore}%. La direzione d'audit richiede il 100% di risposte esatte per il rilascio del diploma. Rileggi i moduli didattici e chiedi supporto all'oracolo.
                          </p>
                          <button
                            onClick={resetQuiz}
                            className="py-2.5 px-6 bg-white/10 text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-white/20"
                          >
                            Riprova l'Esame
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        )}

      </main>
    </>
  )}

      {/* Main Luxury Footer Bar */}
      <footer className="bg-black border-t border-white/5 py-8 mt-12 text-[10px] text-stone-600" id="main-footer-view">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center gap-6 text-center">
          
          {/* Transparency Note Banner */}
          <div className="max-w-3xl mx-auto bg-stone-900/40 border border-white/5 rounded-xl p-4 text-left text-xs leading-relaxed text-stone-400 font-sans" id="ai-transparency-note-banner">
            <span className="font-bold text-[#D4AF37] uppercase tracking-widest text-[9px] font-mono block mb-1">🔍 Nota di Trasparenza</span>
            Nota di trasparenza: I presenti materiali didattici, dispense di studio e simulazioni d'esame sono stati redatti e verificati dal Comitato Scientifico della Glam Aura Academy con il supporto di sistemi di intelligenza artificiale per l’editing e l’ottimizzazione dei contenuti, in piena conformità ai requisiti di trasparenza prescritti dall'Art. 50 del Regolamento Europeo sull’Intelligenza Artificiale (EU AI Act).
          </div>

          <div className="flex flex-wrap justify-center gap-6 uppercase tracking-widest text-[10px]">
            <span className="hover:text-white transition-colors cursor-pointer">Infrastrutture Accreditate IA</span>
            <span className="hover:text-white transition-colors cursor-pointer text-amber-500">AIMS Compliance V1.22</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
