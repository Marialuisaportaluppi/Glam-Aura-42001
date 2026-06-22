import { useState, useEffect } from "react";
import { LookPreset } from "../types";
import { MODEL_PRESETS } from "../data";
import { Sparkles, RefreshCw, Palette, Layers, Save, FolderOpen, Trash2, Award, Shield, Cpu, Activity, Database, CheckSquare } from "lucide-react";

interface SavedCharacter {
  id: string;
  name: string;
  hairStyle: string;
  hairColor: string;
  skinColor: string;
  eyeColor: string;
  eyelinerStyle: string;
  shadowColor: string;
  shadowOpacity: number;
  blushColor: string;
  blushRadius: number;
  lipColor: string;
  lipGloss: number;
  facialFeature: string;
  clothingItem: string;
}

interface VirtualModelProps {
  onSelectedLook?: (look: LookPreset) => void;
  activeQuestCode?: string;
  onQuestVerified?: (questId: string) => void;
}

const SKIN_TONES = [
  { name: "Transformer LLM", label: "Architettura Transformer (LLM / Generativo)", hex: "#EF4444" },
  { name: "Convolutional CNN", label: "Rete Convoluzionale (CNN / Visione)", hex: "#10B981" },
  { name: "Random Forest", label: "Alberi di Decisione (Tabulare / Predittivo)", hex: "#3B82F6" },
  { name: "Agentic Loops", label: "Multi-Agente Autonomo (Decision-Making)", hex: "#F59E0B" },
  { name: "Reinforcement RL", label: "Apprendimento Rinforzato (Ottimizzazione)", hex: "#8B5CF6" },
];

const EYE_COLORS = [
  { name: "Blue Glow", hex: "#3B82F6", label: "Flusso Dati Cifrato standard" },
  { name: "Amber Stream", hex: "#F59E0B", label: "Flusso Dati Anonimizzato (SIA)" },
  { name: "Green Matrix", hex: "#10B981", label: "Flusso Pubblico Bassa Restrizione" },
  { name: "Red Alert Lock", hex: "#EF4444", label: "Flusso Protetto PII / Critico" },
  { name: "Midnight Onyx", hex: "#1F2937", label: "Flusso Dark-Ferrying Non Tracciato" },
];

const HAIR_STYLES = [
  { id: "modern-bob", name: "Sola Supervisione Hum-in-the-Loop" },
  { id: "long-waves", name: "Monitoraggio Sincrono Attivo" },
  { id: "pixie-fringe", name: "Kill-Switch d'Emergenza" },
  { id: "high-bun", name: "Escalation di Sicurezza Esterna" },
  { id: "vintage-curls", name: "Audit Analitico Differito" },
];

const CLOTHING_ITEMS = [
  { id: "evening-gown", name: "Compliance Credito & Finanza" },
  { id: "luxe-blazer", name: "Compliance Sanitaria & Diagnostica" },
  { id: "edgy-trench", name: "Sistemi Industriali & Edge-compute" },
  { id: "romantic-blouse", name: "Interfacce Conversazionali Pubbliche" },
];

const FACIAL_FEATURES = [
  { id: "none", name: "Tracciabilità Base di Controllo" },
  { id: "freckles", name: "Rilevamento Statistico Anomalie" },
  { id: "beauty-spot", name: "Log Cryptographic Sign Block" },
  { id: "suborbital-glitter", name: "Riesame Completo Continuo MLOps" },
];

export default function VirtualModel({ onSelectedLook, activeQuestCode, onQuestVerified }: VirtualModelProps) {
  const [characterName, setCharacterName] = useState<string>("Sistem-AIMS Zero");
  const [hairStyle, setHairStyle] = useState<string>("high-bun");
  const [hairColor, setHairColor] = useState<string>("#EF4444"); // Focus Alert
  const [skinColor, setSkinColor] = useState<string>("#EF4444"); // System Architecture Background Glow matches
  const [eyeColor, setEyeColor] = useState<string>("#3B82F6"); // Data Ingress
  const [shadowColor, setShadowColor] = useState<string>("#D4AF37"); // Concentric Ring Guardrail
  const [shadowOpacity, setShadowOpacity] = useState<number>(0.75); // Ring density
  const [blushColor, setBlushColor] = useState<string>("#EF4444"); // Gap tolerance color
  const [blushRadius, setBlushRadius] = useState<number>(40); // Gap tolerance size
  const [lipColor, setLipColor] = useState<string>("#EF4444"); // Ingress interface Glow
  const [lipGloss, setLipGloss] = useState<number>(0.5); // Pulse speed
  const [eyelinerStyle, setEyelinerStyle] = useState<string>('Classic Wing'); // Guardrail strictness
  const [facialFeature, setFacialFeature] = useState<string>("beauty-spot"); // Audit Logging Trace
  const [clothingItem, setClothingItem] = useState<string>("evening-gown"); // Domain
  const [activePreset, setActivePreset] = useState<string>("sunset-aura");

  const [savedCharacters, setSavedCharacters] = useState<SavedCharacter[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const list = localStorage.getItem("glam_characters");
    if (list) {
      try {
        setSavedCharacters(JSON.parse(list));
      } catch (e) {
        console.error(e);
      }
    } else {
      const seed: SavedCharacter[] = [
        {
          id: "seed-1",
          name: "LLM Chatbot Assistenza Finanziaria",
          hairStyle: "high-bun",
          hairColor: "#E5C268",
          skinColor: "#EF4444",
          eyeColor: "#3B82F6",
          eyelinerStyle: "Classic Wing",
          shadowColor: "#EF4444",
          shadowOpacity: 0.85,
          blushColor: "#EF4444",
          blushRadius: 28,
          lipColor: "#D4AF37",
          lipGloss: 0.6,
          facialFeature: "beauty-spot",
          clothingItem: "evening-gown"
        },
        {
          id: "seed-2",
          name: "Computer Vision Diagnostica Edge",
          hairStyle: "pixie-fringe",
          hairColor: "#10B981",
          skinColor: "#10B981",
          eyeColor: "#10B981",
          eyelinerStyle: "Dramatic Cat",
          shadowColor: "#10B981",
          shadowOpacity: 0.9,
          blushColor: "#F59E0B",
          blushRadius: 52,
          lipColor: "#10B981",
          lipGloss: 0.95,
          facialFeature: "freckles",
          clothingItem: "luxe-blazer"
        }
      ];
      setSavedCharacters(seed);
      localStorage.setItem("glam_characters", JSON.stringify(seed));
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const applyPreset = (preset: LookPreset) => {
    setActivePreset(preset.id);
    setCharacterName(preset.name);
    setSkinColor(preset.skinTone === "Deep Transformer LLM" ? "#EF4444" : preset.skinTone === "Convolutional CNN" ? "#10B981" : "#3B82F6");
    setEyeColor(preset.eyeSelection === "Amber Stream" ? "#F59E0B" : preset.eyeSelection === "Green Matrix" ? "#10B981" : "#3B82F6");
    setShadowColor(preset.shadowColor);
    setBlushColor(preset.blushColor);
    setLipColor(preset.lipColor);
    setEyelinerStyle(preset.eyelinerStyle);
    
    if (preset.id === "sunset-aura") {
      setHairStyle("high-bun");
      setHairColor("#EF4444");
      setLipGloss(0.5);
      setBlushRadius(30);
      setShadowOpacity(0.65);
      setFacialFeature("beauty-spot");
      setClothingItem("evening-gown");
    } else if (preset.id === "editorial-espresso") {
      setHairStyle("pixie-fringe");
      setHairColor("#10B981");
      setLipGloss(0.9);
      setBlushRadius(45);
      setShadowOpacity(0.85);
      setFacialFeature("freckles");
      setClothingItem("luxe-blazer");
    } else {
      setHairStyle("vintage-curls");
      setHairColor("#3B82F6");
      setLipGloss(0.3);
      setBlushRadius(20);
      setShadowOpacity(0.5);
      setFacialFeature("none");
      setClothingItem("edgy-trench");
    }

    if (onSelectedLook) {
      onSelectedLook(preset);
    }
    triggerToast(`Configurazione '${preset.name}' caricata nel simulatore.`);
  };

  const handleSaveCharacter = () => {
    if (!characterName.trim()) {
      triggerToast("Ti preghiamo di inserire un identificativo valido per il sistema.");
      return;
    }

    const payload: SavedCharacter = {
      id: "char-" + Date.now(),
      name: characterName,
      hairStyle,
      hairColor,
      skinColor,
      eyeColor,
      eyelinerStyle,
      shadowColor,
      shadowOpacity,
      blushColor,
      blushRadius,
      lipColor,
      lipGloss,
      facialFeature,
      clothingItem
    };

    const nextList = [payload, ...savedCharacters];
    setSavedCharacters(nextList);
    localStorage.setItem("glam_characters", JSON.stringify(nextList));
    triggerToast(`Specifiche del sistema '${characterName}' salvate nel Vault d'Audit.`);
    
    if (activeQuestCode && onQuestVerified) {
      let satisfied = false;
      if (activeQuestCode === "cannes_red_carpet" && clothingItem === "evening-gown" && (eyelinerStyle === "Classic Wing" || eyelinerStyle === "Dramatic Cat")) {
        satisfied = true;
      } else if (activeQuestCode === "ethereal_bridal" && (clothingItem === "romantic-blouse" || clothingItem === "evening-gown") && eyelinerStyle === "Soft Smudged") {
        satisfied = true;
      } else if (activeQuestCode === "chrome_runway" && (clothingItem === "luxe-blazer" || clothingItem === "edgy-trench") && eyelinerStyle === "Dramatic Cat") {
        satisfied = true;
      }

      if (satisfied) {
        onQuestVerified(activeQuestCode);
        triggerToast("Certificato d'allineamento completato con successo per questo modulo!");
      }
    }
  };

  const handleLoadCharacter = (char: SavedCharacter) => {
    setCharacterName(char.name);
    setHairStyle(char.hairStyle);
    setHairColor(char.hairColor);
    setSkinColor(char.skinColor);
    setEyeColor(char.eyeColor);
    setEyelinerStyle(char.eyelinerStyle);
    setShadowColor(char.shadowColor);
    setShadowOpacity(char.shadowOpacity);
    setBlushColor(char.blushColor || "#EF4444");
    setBlushRadius(char.blushRadius || 40);
    setLipColor(char.lipColor || "#EF4444");
    setLipGloss(char.lipGloss || 0.5);
    setFacialFeature(char.facialFeature);
    setClothingItem(char.clothingItem);
    setActivePreset("");
    triggerToast(`Formula '${char.name}' ripristinata.`);
  };

  const handleDeleteCharacter = (id: string, name: string) => {
    const next = savedCharacters.filter((c) => c.id !== id);
    setSavedCharacters(next);
    localStorage.setItem("glam_characters", JSON.stringify(next));
    triggerToast(`Configurazione '${name}' rimossa dal Vault.`);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start" id="aims-simulator-root">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#D4AF37] text-black font-semibold text-xs px-5 py-3 rounded-2xl shadow-2xl z-50 animate-bounce flex items-center gap-2 border border-black/15">
          <Activity className="w-4 h-4 animate-spin text-black" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Cybernetic Architecture Canvas Stage - Col 5 */}
      <div className="xl:col-span-5 flex flex-col items-center">
        <div className="relative w-full aspect-square max-w-[380px] bg-black border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.05)] p-0.5" id="simulator-canvas-frame">
          <svg viewBox="0 0 400 400" className="w-full h-full bg-stone-950 rounded-[22px]">
            <defs>
              <pattern id="aims-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                <circle cx="0" cy="0" r="1.5" fill="rgba(212, 175, 55, 0.2)" />
              </pattern>
              
              <radialGradient id="cyber-core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={hairColor} stopOpacity="0.4" />
                <stop offset="70%" stopColor={hairColor} stopOpacity="0.05" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="ingress-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={eyeColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Grid Map Background */}
            <rect width="100%" height="100%" fill="url(#aims-grid)" />

            {/* Glowing System Environment Backdrop */}
            <circle cx="200" cy="200" r="170" fill="url(#cyber-core-glow)" />

            {/* Concentric Cyber Security Shield Ring (shadowColor/shadowOpacity) */}
            <circle 
              cx="200" 
              cy="200" 
              r="135" 
              fill="none" 
              stroke={shadowColor} 
              strokeWidth="2" 
              strokeDasharray="15, 10" 
              opacity={shadowOpacity * 0.4} 
            >
              <animateTransform 
                attributeName="transform" 
                type="rotate" 
                from="0 200 200" 
                to="360 200 200" 
                dur="12s" 
                repeatCount="indefinite" 
              />
            </circle>

            <circle 
              cx="200" 
              cy="200" 
              r="145" 
              fill="none" 
              stroke={shadowColor} 
              strokeWidth="1" 
              strokeDasharray="4, 12" 
              opacity={shadowOpacity * 0.6} 
            >
              <animateTransform 
                attributeName="transform" 
                type="rotate" 
                from="360 200 200" 
                to="0 200 200" 
                dur="18s" 
                repeatCount="indefinite" 
              />
            </circle>

            {/* Active Tolerance/Risk Margin Radius Indicator (blushColor/blushRadius) */}
            <circle 
              cx="200" 
              cy="200" 
              r={90 + (blushRadius * 0.8)} 
              fill="none" 
              stroke={blushColor} 
              strokeWidth="1.5" 
              strokeDasharray="10 5 2 5" 
              opacity="0.35" 
              className="animate-pulse"
            />
            {/* Soft backdrop filling showing margin gap */}
            <circle 
              cx="200" 
              cy="200" 
              r={90 + (blushRadius * 0.8)} 
              fill={blushColor} 
              opacity="0.015" 
            />

            {/* Network Node Layers (Based on current state settings) */}
            {/* Input Gateway Layer */}
            <g id="ingress-layer">
              <circle cx="70" cy="150" r="10" fill={eyeColor} opacity="0.8" />
              <circle cx="70" cy="200" r="10" fill={eyeColor} opacity="0.8" />
              <circle cx="70" cy="250" r="10" fill={eyeColor} opacity="0.8" />
              
              <line x1="70" y1="150" x2="150" y2="130" stroke={eyeColor} strokeWidth="1" opacity="0.4" />
              <line x1="70" y1="200" x2="150" y2="200" stroke={eyeColor} strokeWidth="1" opacity="0.4" />
              <line x1="70" y1="250" x2="150" y2="270" stroke={eyeColor} strokeWidth="1" opacity="0.4" />
            </g>

            {/* Hidden Processing Core Layer */}
            <g id="processing-core" className="transition-all duration-500">
              {/* Central Core Processor Node */}
              <circle cx="200" cy="200" r="28" fill="#121212" stroke={hairColor} strokeWidth="4" />
              <circle cx="200" cy="200" r="18" fill={hairColor} opacity="0.2" />
              <circle cx="200" cy="200" r="8" fill={hairColor} />
              
              {/* Surrounding Neural Layers */}
              {/* Left Mid hidden nodes */}
              <circle cx="150" cy="130" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />
              <circle cx="150" cy="200" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />
              <circle cx="150" cy="270" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />

              {/* Right Mid hidden nodes */}
              <circle cx="250" cy="130" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />
              <circle cx="250" cy="200" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />
              <circle cx="250" cy="270" r="14" fill="#141414" stroke={shadowColor} strokeWidth="2" />

              {/* Network connection paths */}
              <line x1="150" y1="130" x2="200" y2="200" stroke={shadowColor} strokeWidth="1" opacity="0.5" />
              <line x1="150" y1="200" x2="200" y2="200" stroke={shadowColor} strokeWidth="1" opacity="0.5" />
              <line x1="150" y1="270" x2="200" y2="200" stroke={shadowColor} strokeWidth="1" opacity="0.5" />
              
              <line x1="200" y1="200" x2="250" y2="130" stroke={shadowColor} strokeWidth="1" opacity="0.5" />
              <line x1="200" y1="200" x2="250" y2="200" stroke={shadowColor} strokeWidth="1" opacity="0.5" />
              <line x1="200" y1="200" x2="250" y2="270" stroke={shadowColor} strokeWidth="1" opacity="0.5" />

              <line x1="150" y1="130" x2="250" y2="130" stroke={shadowColor} strokeWidth="0.5" opacity="0.3" strokeDasharray="3 3" />
              <line x1="150" y1="200" x2="250" y2="200" stroke={shadowColor} strokeWidth="0.5" opacity="0.3" strokeDasharray="3 3" />
              <line x1="150" y1="270" x2="250" y2="270" stroke={shadowColor} strokeWidth="0.5" opacity="0.3" strokeDasharray="3 3" />
            </g>

            {/* Actuator Guardrail Outlets Layer */}
            <g id="actuator-layer">
              <circle cx="330" cy="150" r="10" fill={hairColor} opacity="0.8" />
              <circle cx="330" cy="200" r="10" fill={hairColor} opacity="0.8" />
              <circle cx="330" cy="250" r="10" fill={hairColor} opacity="0.8" />

              <line x1="250" y1="130" x2="330" y2="150" stroke={hairColor} strokeWidth="1" opacity="0.4" />
              <line x1="250" y1="200" x2="330" y2="200" stroke={hairColor} strokeWidth="1" opacity="0.4" />
              <line x1="250" y1="270" x2="330" y2="250" stroke={hairColor} strokeWidth="1" opacity="0.4" />
            </g>

            {/* Safety Gating / Active Guardrail visual indicator (eyelinerStyle) */}
            {eyelinerStyle !== "Minimal" && (
              <g id="safety-guardrail-overlay">
                {eyelinerStyle === "Classic Wing" && (
                  <path d="M 330,135 Q 350,150 330,165" fill="none" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
                )}
                {eyelinerStyle === "Dramatic Cat" && (
                  <g>
                    <path d="M 330,132 L 360,150 L 330,168 Z" fill="#EF4444" opacity="0.6" />
                    <line x1="330" y1="120" x2="330" y2="280" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 4" />
                  </g>
                )}
                {eyelinerStyle === "Soft Smudged" && (
                  <g>
                    <circle cx="330" cy="150" r="18" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
                    <circle cx="330" cy="200" r="18" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
                    <circle cx="330" cy="250" r="18" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
                  </g>
                )}
              </g>
            )}

            {/* Interactive Data Ingress Pulses (lipGloss/lipColor) */}
            <g id="data-pulse-group">
              <circle cx="70" cy="200" r="5" fill={lipColor}>
                <animate attributeName="cx" from="70" to="200" dur={`${3 - (lipGloss * 2.5)}s`} repeatCount="indefinite" />
                <animate attributeName="cy" from="200" to="200" dur={`${3 - (lipGloss * 2.5)}s`} repeatCount="indefinite" />
              </circle>
              <circle cx="70" cy="150" r="5" fill={lipColor}>
                <animate attributeName="cx" from="70" to="150" dur={`${3 - (lipGloss * 2.5)}s`} repeatCount="indefinite" />
                <animate attributeName="cy" from="150" to="130" dur={`${3 - (lipGloss * 2.5)}s`} repeatCount="indefinite" />
              </circle>
              <circle cx="200" cy="200" r="6" fill={hairColor} opacity="0.9">
                <animate attributeName="cx" from="200" to="330" dur={`${2.5 - (lipGloss * 2)}s`} repeatCount="indefinite" />
                <animate attributeName="cy" from="200" to="200" dur={`${2.5 - (lipGloss * 2)}s`} repeatCount="indefinite" />
              </circle>
            </g>

            {/* Cryptographic Trace Elements / Audit Marks (facialFeature) */}
            {facialFeature === "freckles" && (
              <g fill="#EF4444" opacity="0.7" id="anomaly-traces">
                <rect x="145" y="112" width="4" height="4" rx="1" />
                <rect x="245" y="112" width="4" height="4" rx="1" />
                <rect x="198" y="245" width="4" height="4" rx="1" />
                <rect x="145" y="278" width="4" height="4" rx="1" />
                <rect x="245" y="278" width="4" height="4" rx="1" />
              </g>
            )}

            {facialFeature === "beauty-spot" && (
              <g fill="#D4AF37" id="crypto-signatures">
                <text x="180" y="255" fill="#D4AF37" fontSize="8" fontFamily="monospace" letterSpacing="1">SECURE_BLOCK_LOCK</text>
                <circle cx="200" cy="245" r="4" fill="none" stroke="#D4AF37" strokeWidth="1" />
                <path d="M 200,241 L 200,249 M 196,245 L 204,245" stroke="#D4AF37" strokeWidth="1" />
              </g>
            )}

            {facialFeature === "suborbital-glitter" && (
              <g fill="#3B82F6" id="mlops-keys">
                <polygon points="200,82 205,87 200,92 195,87" />
                <polygon points="100,182 105,187 100,192 95,187" />
                <polygon points="300,182 305,187 300,192 295,187" />
                <polygon points="200,312 205,317 200,322 195,317" />
              </g>
            )}

            {/* Display Readout HUD Overlays (Top and Bottom HUD details in JetBrains Mono style) */}
            <g id="stage-hud" fill="#FAF6FF" fontFamily="monospace" fontSize="8" opacity="0.65">
              <text x="12" y="20">AIMS ENGINE V1.22</text>
              <text x="12" y="32">STATUS: COMPLIANT</text>
              <text x="302" y="20" textAnchor="end">LATENCY: {(3.2 - (lipGloss * 2.8)).toFixed(1)}ms</text>
              <text x="302" y="32" textAnchor="end">THROUGHPUT: {(12 + (lipGloss * 174)).toFixed(0)} TFLOPS</text>
              
              <text x="12" y="375">SECURE_SHIELD: {Math.round(shadowOpacity * 100)}%</text>
              <text x="12" y="387">RISK_MARGIN_RADIUS: {blushRadius}M</text>
              <text x="388" y="375" textAnchor="end">DOMAIN: {clothingItem.toUpperCase()}</text>
              <text x="388" y="387" textAnchor="end">GATEWAY: {eyelinerStyle.toUpperCase()}</text>
            </g>
          </svg>
        </div>

        {/* Console Box showing selected configuration details */}
        <div className="mt-5 text-center w-full bg-[#121212] border border-white/5 p-4 rounded-2xl shadow-xl">
          <p className="text-[#D4AF37] font-serif text-lg font-medium tracking-tight">
            {activePreset ? MODEL_PRESETS.find(p => p.id === activePreset)?.name : characterName}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2">
            <span className="text-[9px] text-stone-300 capitalize bg-stone-900 border border-white/5 px-2 py-0.5 rounded font-mono">
              Arch: {SKIN_TONES.find(t => t.hex === skinColor)?.name || "Transformer LLM"}
            </span>
            <span className="text-[9px] text-stone-300 capitalize bg-stone-900 border border-white/5 px-2 py-0.5 rounded font-mono">
              Oversight: {HAIR_STYLES.find(h => h.id === hairStyle)?.name || "HIP Integrated"}
            </span>
            <span className="text-[9px] text-stone-300 capitalize bg-stone-900 border border-white/5 px-2 py-0.5 rounded font-mono">
              Compliance: {CLOTHING_ITEMS.find(c => c.id === clothingItem)?.name || "Credito Finanza"}
            </span>
          </div>
        </div>
      </div>

      {/* Controller Controls Studio - Col 7 */}
      <div className="xl:col-span-7 space-y-6" id="aims-customizer-dashboard">
        
        {/* Curated Presets Bar */}
        <div className="bg-[#121212] border border-white/5 rounded-3xl p-5 shadow-2xl" id="presets-panel">
          <h3 className="text-xs font-mono tracking-widest text-[#D4AF37] mb-3.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" /> RAPIDI MODELLI ARCHETIPO (ISO 42001 PRESETS)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MODEL_PRESETS.map((p) => (
              <button
                key={p.id}
                id={`btn-preset-${p.id}`}
                onClick={() => applyPreset(p)}
                className={`p-3.5 text-left rounded-2xl border text-xs transition-all relative ${
                  activePreset === p.id
                    ? "border-[#D4AF37] bg-[#D4AF37]/5 text-white"
                    : "border-white/5 bg-black text-stone-400 hover:text-white hover:border-white/20"
                }`}
              >
                <div className="font-semibold text-[#D4AF37] font-serif text-sm mb-1">{p.name}</div>
                <div className="text-stone-500 font-sans text-[11px] leading-relaxed line-clamp-2">{p.vibe}</div>
                {activePreset === p.id && (
                  <span className="absolute top-3.5 right-3.5 w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Studio CUSTOMIZATION PANEL */}
        <div className="bg-[#121212] border border-white/5 rounded-3xl p-6 space-y-6 shadow-2xl" id="custom-styling-system">
          
          <div className="border-b border-white/5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-sm font-mono tracking-widest text-[#D4AF37] flex items-center gap-2 uppercase">
              <Layers className="w-4 h-4 text-[#D4AF37]" /> CONFIGURATORE PARAMETRI SISTEMA IA
            </h3>
            
            {/* Save Custom configuration block */}
            <div className="flex items-center gap-2">
              <input 
                type="text"
                id="input-custom-name"
                value={characterName}
                onChange={(e) => setCharacterName(e.target.value)}
                placeholder="Codice Modello"
                className="bg-black border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#D4AF37] w-48 font-mono"
              />
              <button
                id="btn-save-character"
                onClick={handleSaveCharacter}
                className="bg-[#D4AF37] hover:bg-[#c9a633] text-black font-semibold text-xs py-1.5 px-3.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95 whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" /> Salva Formula
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Col: Core System Specifications */}
            <div className="space-y-4">
              
              {/* Architecture Base Choice */}
              <div>
                <label className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono flex items-center gap-1.5 mb-2">
                  <Cpu className="w-3.5 h-3.5 text-[#D4AF37]" /> Architettura Modello
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {SKIN_TONES.map((t) => (
                    <button
                      key={t.name}
                      onClick={() => {
                        setSkinColor(t.hex);
                        setActivePreset("");
                      }}
                      className={`text-left py-2 px-3 text-[11px] rounded-xl border transition-all flex items-center justify-between ${
                        skinColor === t.hex
                          ? "bg-white text-black font-bold border-transparent"
                          : "bg-black border-white/5 text-stone-400 hover:text-white"
                      }`}
                    >
                      <span>{t.name}</span>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Oversight Mechanisms */}
              <div>
                <label className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono flex items-center gap-1.5 mb-2">
                  <Shield className="w-3.5 h-3.5 text-[#D4AF37]" /> Supervisione Organizzativa
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {HAIR_STYLES.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => {
                        setHairStyle(h.id);
                        setActivePreset("");
                      }}
                      className={`text-left py-2 px-3 text-[11px] rounded-xl border transition-all ${
                        hairStyle === h.id
                          ? "bg-white text-black font-bold border-transparent"
                          : "bg-black border-white/5 text-stone-400 hover:text-white"
                      }`}
                    >
                      {h.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logging and Tracing details */}
              <div>
                <label className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono flex items-center gap-1.5 mb-2">
                  <Database className="w-3.5 h-3.5 text-[#D4AF37]" /> Tracciabilità Audit Logging (Log Trace)
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {FACIAL_FEATURES.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        setFacialFeature(f.id);
                        setActivePreset("");
                      }}
                      className={`text-left py-2 px-3 text-[11px] rounded-xl border transition-all ${
                        facialFeature === f.id
                          ? "bg-white text-black font-bold border-transparent"
                          : "bg-black border-white/5 text-stone-400 hover:text-white"
                      }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Col: Cyber Controls & Threshold Metrics */}
            <div className="space-y-4">
              
              {/* Compliance Domain Sector */}
              <div>
                <label className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono mb-2 block">
                  Confini di Ambito (Compliance Domain)
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {CLOTHING_ITEMS.map((cl) => (
                    <button
                      key={cl.id}
                      onClick={() => {
                        setClothingItem(cl.id);
                        setActivePreset("");
                      }}
                      className={`text-left py-2 px-3 text-[11px] rounded-xl border truncate transition-all ${
                        clothingItem === cl.id
                          ? "bg-white text-black font-bold border-transparent"
                          : "bg-black border-white/5 text-stone-400 hover:text-white"
                      }`}
                    >
                      {cl.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Ingress Sensitivity Selector */}
              <div>
                <span className="block text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono mb-2">Canale di Data Ingress (Data Sensitivity)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {EYE_COLORS.map((e) => (
                    <button
                      key={e.name}
                      onClick={() => {
                        setEyeColor(e.hex);
                        setLipColor(e.hex); // Keeps colors aligned
                        setActivePreset("");
                      }}
                      className={`py-1.5 px-2 text-[10px] rounded-xl border transition-all text-center flex items-center gap-1.5 ${
                        eyeColor === e.hex ? "border-[#D4AF37] bg-white/5 text-white font-bold" : "border-white/5 bg-black text-stone-400 hover:text-stone-200"
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: e.hex }} />
                      <span className="truncate">{e.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guardrails strictness selection */}
              <div>
                <span className="block text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono mb-2">Attenuazione Guardrails / Safety Gating</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["Minimal", "Classic Wing", "Dramatic Cat", "Soft Smudged"] as const).map((style) => (
                    <button
                      key={style}
                      onClick={() => {
                        setEyelinerStyle(style);
                        setActivePreset("");
                      }}
                      className={`py-1.5 px-2 text-[10px] rounded-xl border text-center transition-all ${
                        eyelinerStyle === style
                          ? "bg-gradient-to-tr from-[#D4AF37] to-[#f9e5a2] text-black font-semibold border-transparent"
                          : "bg-black border-white/5 text-stone-400 hover:text-white"
                      }`}
                    >
                      {style === "Minimal" ? "Bypass Core (Zero)" : style === "Classic Wing" ? "Filtro Statico Base" : style === "Dramatic Cat" ? "Firewall Rigido" : "Model RLHF Alignment"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cybersecurity Shield Ring Strength Selector */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono">Schermata Cyber-Security (A.9)</span>
                  <span className="text-[10px] font-mono text-[#D4AF37]">{shadowColor}</span>
                </div>
                <div className="flex items-center gap-2 bg-black border border-white/5 p-2 rounded-xl">
                  <input
                    type="color"
                    value={shadowColor}
                    onChange={(e) => {
                      setShadowColor(e.target.value);
                      setActivePreset("");
                    }}
                    className="w-7 h-7 border border-white/10 rounded cursor-pointer p-0 bg-transparent shrink-0"
                  />
                  <div className="flex-1">
                    <span className="block text-[9px] text-stone-500 font-mono">Spessore Cifratura Canale: {Math.round(shadowOpacity * 100)}%</span>
                    <input
                      type="range"
                      min="0.1"
                      max="1.0"
                      step="0.05"
                      value={shadowOpacity}
                      onChange={(e) => setShadowOpacity(parseFloat(e.target.value))}
                      className="w-full h-1 bg-stone-900 accent-[#D4AF37] rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Data pulse speed / load */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono">Frequenza di Ingestion Dati</span>
                  <span className="text-[10px] font-mono text-[#D4AF37]">{Math.round(lipGloss * 100)} GHz</span>
                </div>
                <div className="flex items-center gap-2 bg-black border border-white/5 p-2.5 rounded-xl">
                  <input
                    type="range"
                    min="0.05"
                    max="1.0"
                    step="0.05"
                    value={lipGloss}
                    onChange={(e) => setLipGloss(parseFloat(e.target.value))}
                    className="w-full h-1 bg-stone-900 accent-[#D4AF37] rounded-lg"
                  />
                </div>
              </div>

              {/* Tolerable risk distance / blush radius mapped */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest font-mono">Margine d'Errore Organizzativo</span>
                  <span className="text-[10px] font-mono text-[#EF4444]">{blushRadius} % Max Gap</span>
                </div>
                <div className="flex items-center gap-2 bg-black border border-white/5 p-2.5 rounded-xl">
                  <input
                    type="range"
                    min="15"
                    max="80"
                    step="1"
                    value={blushRadius}
                    onChange={(e) => setBlushRadius(parseInt(e.target.value))}
                    className="w-full h-1 bg-stone-900 accent-[#EF4444] rounded-lg"
                  />
                </div>
              </div>

            </div>

          </div>

          {/* Active Faculty Training Quests aligned */}
          {activeQuestCode && (
            <div className="border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-4 py-3 rounded-2xl flex items-start gap-2.5" id="quest-help-card">
              <Award className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF37] block font-bold">REQUISITI DI VERIFICA MODULO ATTIVO</span>
                {activeQuestCode === "cannes_red_carpet" && (
                  <p className="text-[11px] text-stone-300 leading-relaxed font-sans mt-0.5">
                    <strong>Modulo 1 ( Diana Vance ) richiede audit finanziario:</strong> Impostare l'Ambito su <strong>Compliance Credito & Finanza</strong>, abilitare il Guardrail del <strong>Filtro Statico Base (Classic Wing)</strong> o <strong>Firewall Rigido (Dramatic Cat)</strong>, e assegnare un flusso di Ingest <strong>standard o protetto</strong>. Fatto ciò, clicca "Salva Formula" per registrare il superamento dell'audit!
                  </p>
                )}
                {activeQuestCode === "ethereal_bridal" && (
                  <p className="text-[11px] text-stone-300 leading-relaxed font-sans mt-0.5">
                    <strong>Modulo 2 ( Elena Rose ) richiede conformità discorsiva:</strong> Impostare l'Ambito su <strong>Interfacce Conversazionali Pubbliche</strong>, abilitare l'allineamento <strong>Model RLHF (Soft Smudged)</strong> per il controllo dei bias, e salvare il report per certificare il superamento.
                  </p>
                )}
                {activeQuestCode === "chrome_runway" && (
                  <p className="text-[11px] text-stone-300 leading-relaxed font-sans mt-0.5">
                    <strong>Modulo 3 ( Sofia Viterbi ) richiede videosorveglianza edge:</strong> Scegliere l'Ambito <strong>Sistemi Industriali & Edge-compute</strong>, configurare una protezione di <strong>Firewall Rigido (Dramatic Cat)</strong>, applicare una cifratura ring superiore all'80%, e salvare la configurazione per completare la verifica.
                  </p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* VAULT DRAWER: SAVE & LOAD PORTRAITS CABINET */}
        <div className="bg-[#121212] border border-white/5 rounded-3xl p-5 shadow-inner" id="saved-portraits-vault">
          <h3 className="text-xs font-mono tracking-widest text-stone-400 mb-3.5 flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-[#D4AF37]" /> VAULT REGISTRO CONFIGURAZIONI ({savedCharacters.length} MODELLI SALVATI)
          </h3>

          {savedCharacters.length === 0 ? (
            <div className="text-center py-6 border border-dashed border-white/10 rounded-2xl bg-black text-stone-500 font-sans text-xs">
              Nessun modello configurato e salvato nel Vault d'Audit. Specifica e archivia un sistema sopra!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {savedCharacters.map((char) => (
                <div 
                  key={char.id}
                  className="bg-black border border-white/5 rounded-2xl p-4 flex flex-col justify-between hover:border-white/20 transition-all font-sans relative group"
                  id={`saved-card-${char.id}`}
                >
                  <div className="space-y-1">
                    <div className="flex gap-2 items-center justify-between">
                      <span className="text-stone-100 font-medium text-xs font-serif truncate max-w-[200px] block font-bold">{char.name}</span>
                      <button 
                        onClick={() => handleDeleteCharacter(char.id, char.name)}
                        className="text-stone-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 absolute top-4 right-4"
                        title="Rimuovi Modello"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {/* Visual summaries */}
                    <div className="flex flex-wrap gap-1 mt-1 text-[9px] text-[#D4AF37] pointer-events-none uppercase">
                      <span className="bg-stone-900 border border-white/5 px-2 py-0.5 rounded font-mono">
                        Arch: {SKIN_TONES.find(t => t.hex === char.skinColor)?.name || "Transformer LLM"}
                      </span>
                      <span className="bg-stone-900 border border-white/5 px-2 py-0.5 rounded font-mono">
                        {char.eyelinerStyle} Gate
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleLoadCharacter(char)}
                    className="w-full mt-3.5 bg-stone-900 hover:bg-[#D4AF37] text-stone-300 hover:text-black font-semibold text-[10px] uppercase font-mono py-2 rounded-xl border border-white/5 transition-all text-center"
                  >
                    Carica parametri nel Simulatore
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
