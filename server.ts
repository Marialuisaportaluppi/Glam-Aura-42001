import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // Serve static user-uploaded files from project root
  app.get("/The_AI_Governance_Blueprint.pdf", (req, res) => {
    res.sendFile(path.join(process.cwd(), "The_AI_Governance_Blueprint.pdf"));
  });

  app.get("/Strategic_AI_Governance.pdf", (req, res) => {
    res.sendFile(path.join(process.cwd(), "Strategic_AI_Governance.pdf"));
  });

  app.get("/Gestire_l_IA_con_Responsabilita.png", (req, res) => {
    res.sendFile(path.join(process.cwd(), "Gestire_l_IA_con_Responsabilità.png"));
  });

  app.get("/Gestire_l_IA_con_Responsabilità.png", (req, res) => {
    res.sendFile(path.join(process.cwd(), "Gestire_l_IA_con_Responsabilità.png"));
  });

  // API Route for AI Consultation Proxying (ISO 42001 Auditor)
  app.post("/api/consult", async (req, res) => {
    try {
      const { undertone, eyeColor, skinType, stylePreference, concern, details } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      
      // Fallback response if GEMINI_API_KEY is not defined or is a placeholder
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
        console.warn("Using beautiful default mock consult because GEMINI_API_KEY is unset.");
        return res.json({
          signatureLookName: "Piano di Studio Glam Aura: Focus Modello IA",
          description: "Un piano strategico di allineamento e conformità preliminare progettato per un'architettura ad hoc. Questo bilancio unisce la sorveglianza attiva degli ingressi con filtri di controllo e logging persistente, riducendo l'esposizione al rischio e gettando le fondamenta per la conformità allo standard ISO/IEC 42001:2023.",
          steps: [
            { segment: "1. Contesto e Politica (Clausola 4 & 5)", details: "Redigere la prima stesura della Politica dell'IA. Definire l'ambito dell'AIMS includendo esplicitamente i sistemi di monitoraggio e imputazione automatici." },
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
            "Quando usi servizi cloud di terze parti, assicurati che i contratti escludano l'addestramento non autorizzato sui dati transazionali dei tuoi utenti reali.",
            "Proteggi gli endpoint con controlli anti-prompt-injection per evitare la fuga non autorizzata di pesi interni e istruzioni di sistema primarie."
          ],
          academyMessage: "Questo report preliminare si allinea ottimamente con il nostro Capitolo 2: AI Risk & Impact Assessments (Clausola 6 & 8). Ti consigliamo di completare lo studio dei capitoli didattici per accrescere le tue competenze!"
        });
      }

      const client = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `You are an expert ISO/IEC 42001 expert advisor and AI Safety Compliance director of Glam Aura.
Develop a custom, bespoke AI Systems Quality and Compliance study roadmap for an organization or system with the following specs:
- System Architecture / Tech Stack: ${undertone}
- Datastream Highlighting Accent: ${eyeColor}
- Hosting Infrastructure / Environment: ${skinType}
- Technical Eyeliner Guardrails / Safety gating: ${stylePreference}
- Primary Compliance & Risk Concern: ${concern}
- Extra Technical Configuration Details: ${details || "None"}

Construct a professional, elegant ISO/IEC 42001 study and alignment roadmap. It must feel extremely high-end, precise, realistic, and fully aligned with the Clause structures and Annex A controls of ISO 42001. Write all texts and titles in Italian language. You MUST reply STRICTLY with a JSON object matching this schema:
{
  "signatureLookName": "A formal and executive study/remediation alignment code/title (e.g. 'Piano di Allineamento Glam Aura: [Custom ID]')",
  "description": "An elegant, comprehensive, and compliance-driven executive summary explaining why this configuration suits or requires alignment under ISO/IEC 42001:2023 clauses.",
  "steps": [
    { "segment": "A clear numbered step title in Italian (e.g. '1. Valutazione d'Impatto preventiva')", "details": "The step-by-step alignment instructions and study guidelines." }
  ],
  "recommendedProducts": [
    { "type": "Clause or Annex Domain reference (e.g., 'Allegato A.7 Dati' or 'Clausola 6.1 Rischi')", "name": "Specific policy, metric, standard or procedure that must be written/deployed", "shade": "Mandatorio or Critico or Consigliato according to their state" }
  ],
  "proTips": [
    "Expert observations and recommendations specifically designed for this model type, training style or risk posture."
  ],
  "academyMessage": "A targeted recommended study chapter of our portal to help the student master these exact requirements."
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              signatureLookName: { type: Type.STRING },
              description: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    segment: { type: Type.STRING },
                    details: { type: Type.STRING }
                  },
                  required: ["segment", "details"]
                }
              },
              recommendedProducts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: Type.STRING,
                    name: { type: Type.STRING },
                    shade: { type: Type.STRING }
                  },
                  required: ["type", "name", "shade"]
                }
              },
              proTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              academyMessage: { type: Type.STRING }
            },
            required: ["signatureLookName", "description", "steps", "recommendedProducts", "proTips", "academyMessage"]
          }
        }
      });

      const text = response.text || "{}";
      const beautyProfile = JSON.parse(text.trim());
      res.json(beautyProfile);

    } catch (e: any) {
      console.error("Gemini Compliance advisory route failed:", e);
      res.status(500).json({ error: "Il server d'audit ha rilevato una temporanea latenza. Ti preghiamo di riprovare l'inoltro dei dettagli tecnici." });
    }
  });

  // Vite development integration or production build serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ISO 42001 Compliance Audit Portal] Server running on http://localhost:${PORT}`);
  });
}

startServer();
