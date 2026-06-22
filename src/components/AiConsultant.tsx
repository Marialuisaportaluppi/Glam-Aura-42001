import { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, User, HelpCircle, Loader2, Award, Clipboard, Shield, Cpu, Database, Server } from "lucide-react";

interface ConsultResult {
  signatureLookName: string;
  description: string;
  steps: { segment: string; details: string }[];
  recommendedProducts: { type: string; name: string; shade: string }[];
  proTips: string[];
  academyMessage: string;
}

export default function AiConsultant() {
  const [undertone, setUndertone] = useState<string>("Transformer LLM");
  const [eyeColor, setEyeColor] = useState<string>("PII Protetto / Sensibile");
  const [skinType, setSkinType] = useState<string>("Cloud Pubblico Condiviso");
  const [stylePreference, setStylePreference] = useState<string>("Firewall Attivo dei Prompt");
  const [concern, setConcern] = useState<string>("Gestione ed emendamento dei Bias");
  const [details, setDetails] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [consultResult, setConsultResult] = useState<ConsultResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const triggerConsultation = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setConsultResult(null);

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          undertone,
          eyeColor,
          skinType,
          stylePreference,
          concern,
          details,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to formulate audit consultation. Server response failed.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      setConsultResult(data);
    } catch (e: any) {
      console.error("AI Audit Consultation fetch failed:", e);
      setErrorMessage(e.message || "Failed to contact compliance server. Using fallback audit ledger.");
      
      setConsultResult({
        signatureLookName: "Piano di Studio Glam Aura: Focus Modello IA",
        description: "Un piano strategico di allineamento e conformità preliminare progettato per un'architettura ad hoc. Questo bilancio unisce la sorveglianza attiva degli ingressi con filtri di controllo e logging persistente, riducendo l'esposizione al rischio e gettando le fondamenta per la conformità allo standard ISO/IEC 42001:2023.",
        steps: [
          { segment: "1. Contesto e Politica (Clausola 4 & 5)", details: "Redigere la prima stesura della Politica dell'IA aziendale. Definire l'ambito dell'AIMS includendo esplicitamente i sistemi di monitoraggio e imputazione automatici." },
          { segment: "2. Valutazione dei Rischi (Clausola 6.1)", details: "Identificare sistematicamente i vettori di allucinazione, deriva concettuale, corruzione dati e copyright. Registrare ogni minaccia nel Registro dei Rischi IA." },
          { segment: "3. Valutazione d'Impatto dei Sistemi IA (A.5)", details: "Svolgere un 'AI System Impact Assessment' (AISIA) preliminare. Coinvolgere esperti esterni per valutare i diritti di terze parti e la discriminazione potenziale." },
          { segment: "4. Sanificazione e Qualità dei Dataset (A.7)", details: "Eseguire test statistici e operativi per identificare squilibri di genere, etnia o provenienza geografica nel pre-training-set. Tracciare l'intera catena di possesso dei dati." },
          { segment: "5. Logging Automatizzato e Trasparenza (A.6)", details: "Abilitare le registrazioni automatiche in sola scrittura differita per tutti gli input d'utente e le risposte del modello. Definire la soglia di arresto automatico (safety shutdown)." }
        ],
        recommendedProducts: [
          { type: "A.2 Politiche d'IA", name: "Codice Etico e Standard Operativo dei Modelli", shade: "Mandatorio" },
          { type: "A.5 Impatto IA", name: "Metodologia di Impact Assessment Algoritmico", shade: "Critico" },
          { type: "A.7 Dati per IA", name: "Procedura di Sanificazione Dataset e Marcatura GDPR", shade: "Critico" },
          { type: "A.6 Ciclo di Vita", name: "Tracciabilità Pipeline di Training (MLOps)", shade: "Consigliato" }
        ],
        proTips: [
          "Fissa un comitato con cadenza mensile che rilegga i registri degli overrides manuali per evitare sfasamenti tra logiche del modello e buonsenso umano.",
          "Quando usi servizi cloud di terze parti, assicurati che i contratti escludano l'addestramento non autorizzato sui dati transazionali dei tuoi utenti reali o transazioni.",
          "Proteggi gli endpoint con controlli ampi anti-prompt-injection per evitare la fuga non autorizzata di pesi interni e istruzioni di sistema primarie."
        ],
        academyMessage: "Questo report preliminare si allinea ottimamente con il nostro Capitolo 2: AI Risk & Impact Assessments (Clausola 6 & 8). Ti consigliamo di completare lo studio dei capitoli didattici per accrescere le tue competenze!"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="ai-compliance-advisor-section">
      {/* Parameters Input Form - 5 Columns */}
      <div className="lg:col-span-5 bg-[#121212] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6 animate-fadeIn" id="ai-advisor-form">
        <div className="border-b border-white/5 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="text-xl font-serif text-white font-medium">Oracolo dello Studio ISO 42001</h2>
          </div>
          <p className="text-xs text-white/50 font-sans leading-relaxed">
            Interroga l'Oracolo di Studio basato su Gemini per analizzare i rischi della tua architettura IA ed evidenziare i punti chiave di conformità.
          </p>
        </div>

        <div className="space-y-4 text-xs font-sans">
          
          {/* Architecture Tech Stack */}
          <div id="wrapper-input-architecture">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#D4AF37]" /> Architettura Modello IA
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {["Transformer LLM", "Decision Trees", "Convolutional CNN", "Agentic System"].map((u) => (
                <button
                  key={u}
                  onClick={() => setUndertone(u)}
                  className={`py-2 px-1.5 rounded-xl text-center border text-[11px] transition-all font-medium ${
                    undertone === u
                      ? "bg-gradient-to-tr from-[#D4AF37] to-[#f9e5a2] text-black border-transparent font-semibold"
                      : "bg-[#0c0c0c] border-white/5 text-stone-400 hover:text-white"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {/* Hosting Environment */}
          <div id="wrapper-input-host">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-[#D4AF37]" /> Infrastruttura di Hosting
            </label>
            <select
              value={skinType}
              onChange={(e) => setSkinType(e.target.value)}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {[
                "Cloud Pubblico Condiviso", 
                "Cloud Privato Dedicato", 
                "Infrastruttura On-Premise Blindata", 
                "Distribuzione Edge / Cluster Distribuiti"
              ].map((st) => (
                <option key={st} value={st} className="bg-stone-900 text-white">{st}</option>
              ))}
            </select>
          </div>

          {/* Data Sensitivity */}
          <div id="wrapper-input-data">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#D4AF37]" /> Grado di Sensibilità Dati
            </label>
            <select
              value={eyeColor}
              onChange={(e) => setEyeColor(e.target.value)}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {[
                "Dati Pubblici / Informazioni di Dominio", 
                "PII Protetto / Sensibile (GDPR)", 
                "Dati Aziendali Proprietari Interne", 
                "Dati Sanitari / Genetici di Categoria Speciale"
              ].map((ec) => (
                <option key={ec} value={ec} className="bg-stone-900 text-white">{ec}</option>
              ))}
            </select>
          </div>

          {/* Safety Guardrail style */}
          <div id="wrapper-input-guards">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#D4AF37]" /> Meccanismo di Controllo Primario
            </label>
            <select
              value={stylePreference}
              onChange={(e) => setStylePreference(e.target.value)}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {[
                "Firewall Attivo dei Prompt (Input/Output gating)", 
                "Sanificazione Statistica con Blacklist statiche", 
                "Bypass di Sicurezza (Zero Guardrail)", 
                "Allineamento Relazionale RLHF / DPO del modello"
              ].map((style) => (
                <option key={style} value={style} className="bg-stone-900 text-white">{style}</option>
              ))}
            </select>
          </div>

          {/* Core Risk Concern */}
          <div id="wrapper-input-risk">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono">Preoccupazione Metodologica Principale</label>
            <select
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {[
                "Gestione ed emendamento dei Bias e discriminazioni", 
                "Tracciabilità d'origine dei Dati d'addestramento", 
                "Sicurezza contro Prompt Injection e Jailbreak", 
                "Spiegabilità (Explanability) delle decisioni automatiche", 
                "Strutturazione di audit log inalterabili"
              ].map((con) => (
                <option key={con} value={con} className="bg-stone-900 text-white">{con}</option>
              ))}
            </select>
          </div>

          {/* Extra specifics */}
          <div id="wrapper-input-extra">
            <label className="block text-stone-300 font-semibold mb-1.5 uppercase tracking-wider font-mono">Dettagli Aggiuntivi di Configurazione (Opzionale)</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="E.g. Utilizzo di pesi estratti da Hugging Face, pipeline MLOps basata su AWS, certificazione ISO 27001 già conseguita..."
              rows={3}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-[#D4AF37] placeholder-stone-600 leading-normal"
            />
          </div>

        </div>

        <button
          id="btn-form-generate-look"
          onClick={triggerConsultation}
          disabled={isLoading}
          className="w-full py-3.5 px-4 bg-gradient-to-tr from-[#D4AF37] to-[#f9e5a2] text-black rounded-xl text-xs font-semibold uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-black" />
              Analisi dei Rischi in corso...
            </>
          ) : (
            <>
              INTERROGA ORACOLO DI STUDIO
              <ArrowRight className="w-4 h-4 text-black" />
            </>
          )}
        </button>
      </div>

      {/* AI Output Look File - 7 Columns */}
      <div className="lg:col-span-7 flex flex-col justify-stretch" id="decision-output-pane">
        
        {isLoading && (
          <div className="flex-1 bg-stone-900 border border-stone-800 rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-6 animate-pulse" id="ai-loading-mask">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/20 border-t-2 border-t-[#D4AF37] animate-spin" />
              <Shield className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-[#D4AF37] animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-serif text-lg font-medium">Valutazione dei Rischi AIMS in corso</h4>
              <p className="text-stone-400 font-mono text-xs max-w-sm mx-auto leading-relaxed">
                Analisi dell'architettura: <span className="text-[#D4AF37] font-semibold">{undertone}</span>. Protezione host: <span className="text-white">{skinType}</span>. Elaborazione dei controlli mitiganti Allegato A...
              </p>
            </div>

            <div className="flex gap-1.5 justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50 animate-bounce delay-75" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50 animate-bounce delay-150" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50 animate-bounce delay-300" />
            </div>
          </div>
        )}

        {!isLoading && !consultResult && (
          <div className="flex-1 bg-stone-950 border border-stone-850 rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4" id="ai-idle-prompt">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/15 mb-2">
              <ShieldCheck className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <div className="space-y-1 max-w-md">
              <h4 className="text-stone-200 font-serif text-lg font-medium">Bespoke Design Chamber - ISO 42001</h4>
              <p className="text-stone-500 font-sans text-xs leading-relaxed">
                Specifica le variabili della tua infrastruttura di intelligenza artificiale sul modulo di sinistra. L'Oracolo elaborerà un dettagliato **Audit Alignment Dossier** con suggerimenti per l'allineamento dei gap di sicurezza e i riferimenti ai controlli da formalizzare per l'ente di certificazione.
              </p>
            </div>
          </div>
        )}

        {!isLoading && consultResult && (
          <div className="flex-1 bg-stone-950 border-2 border-stone-900 rounded-3xl p-6 relative overflow-hidden space-y-6" id="ai-look-ledger-content">
            
            {/* Watermark brand decor */}
            <div className="absolute top-3 right-6 font-mono text-[9px] text-stone-700 tracking-widest pointer-events-none uppercase">
              ISO/IEC 42001:2023 ELITE CERTIFICATE DOSSIER
            </div>

            {/* Look Header block */}
            <div className="border-b border-stone-900 pb-5 space-y-2">
              <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest block font-bold">Piano Personale di Allineamento (Audit Ledger)</span>
              <h3 className="text-2xl font-serif text-stone-100 font-medium tracking-tight" id="look-signature-title">
                {consultResult.signatureLookName}
              </h3>
              <p className="text-xs text-stone-400 font-sans italic leading-relaxed">
                "{consultResult.description}"
              </p>
            </div>

            {/* Core Application Sequence */}
            <div id="look-ledger-steps" className="space-y-4">
              <h4 className="text-xs font-mono text-stone-500 tracking-widest uppercase mb-1 flex items-center gap-2">
                <Clipboard className="w-3.5 h-3.5 text-[#D4AF37]" /> SEQUENZA DI REMEDIATION CONSIGLIATA
              </h4>
              <div className="space-y-3.5">
                {consultResult.steps.map((step, idx) => (
                  <div key={idx} id={`look-step-${idx}`} className="bg-stone-900/50 border border-stone-900 rounded-xl p-3.5 flex gap-3 text-xs leading-relaxed">
                    <span className="text-[#D4AF37] font-mono font-bold shrink-0">{idx + 1}.</span>
                    <div className="space-y-0.5">
                      <span className="block font-semibold text-stone-200 font-serif text-[12px]">{step.segment}</span>
                      <p className="text-stone-300 font-sans leading-relaxed">{step.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Cosmetics Kit matching */}
            <div id="look-ledger-products" className="space-y-3">
              <h4 className="text-xs font-mono text-stone-500 tracking-widest uppercase mb-1 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#D4AF37]" /> CONTROLLI PRIORITARI DA IMPLEMENTARE
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {consultResult.recommendedProducts.map((p, idx) => (
                  <div key={idx} className="bg-stone-900 border border-stone-850 p-3.5 rounded-xl flex flex-col justify-center">
                    <div className="flex items-center justify-between pointer-events-none mb-1">
                      <span className="text-[10px] uppercase font-mono text-stone-500 font-bold">{p.type}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    </div>
                    <span className="text-stone-200 font-semibold truncate font-serif">{p.name}</span>
                    <span className="text-[#D4AF37] text-[10px] font-mono uppercase mt-1 font-medium bg-black/40 px-2 py-0.5 rounded w-max border border-white/5">{p.shade}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Golden Expert Tips */}
            <div id="look-ledger-tips" className="bg-stone-900/30 border border-stone-900 rounded-2xl p-4 space-y-2">
              <h5 className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider font-semibold">RACCOMANDAZIONI CHIAVE DI STUDIO</h5>
              <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-stone-400 leading-relaxed font-sans">
                {consultResult.proTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Academy Path Recommendation */}
            <div id="look-ledger-path" className="border-t border-stone-900 pt-4 flex items-center gap-3.5 text-xs text-stone-400 bg-[#D4AF37]/5 p-3.5 rounded-2xl border border-[#D4AF37]/15">
              <div className="p-2 bg-[#D4AF37]/10 rounded-full shrink-0">
                <Award className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div className="space-y-0.5">
                <span className="font-mono text-[9px] text-[#D4AF37] uppercase tracking-widest font-semibold block">ALLINEAMENTO FORMAZIONE CONSIGLIATO</span>
                <p className="font-serif italic text-stone-200">{consultResult.academyMessage}</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
