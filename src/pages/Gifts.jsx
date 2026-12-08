import { useState } from "react";
import { useNavigate } from "react-router-dom";

import reloj from "../reloj.png";
import sapito from "../sapito.png";
import entradas from "../entradas.png";

// ====================================================
// 🔊 PON AQUÍ LA RUTA DEL AUDIO DEL BESITO (OPCIONAL):
const AUDIO_BESITO = "/audio-besito.mp3";
// ====================================================

function Gifts() {
  const navigate = useNavigate();
  const [relojPos, setRelojPos] = useState({ x: 0, y: 0 });
  const [entradasPos, setEntradasPos] = useState({ x: 0, y: 0 });
  const [sapitoGanado, setSapitoGanado] = useState(false);

  function escapar(setter) {
    const x = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 140) + 70);
    const y = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 110) + 50);
    setter({ x, y });
  }

  function handleSapitoClick() {
    const audio = new Audio(AUDIO_BESITO);
    audio.play().catch(console.error);
    setSapitoGanado(true);
  }

  return (
    <main className="min-h-dvh bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden text-white">
      <h1 className="text-3xl sm:text-5xl font-black text-sky-300">
        ¡Elige tu regalo de 27 años!
      </h1>
      <p className="text-sky-200 mt-2 mb-10 text-sm sm:text-base">
        Solo uno se deja presionar...
      </p>

      {/* Solo las 3 imágenes: Reloj | Sapito | Entradas */}
      <section className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 min-h-[220px] w-full max-w-4xl">
        {/* 1. Reloj (se escapa) */}
        <div
          onMouseEnter={() => escapar(setRelojPos)}
          onClick={() => escapar(setRelojPos)}
          onTouchStart={() => escapar(setRelojPos)}
          style={{ transform: `translate(${relojPos.x}px, ${relojPos.y}px)` }}
          className="transition-transform duration-200 ease-out bg-slate-900 border-2 border-sky-400 rounded-2xl p-5 w-44 shadow-xl cursor-not-allowed select-none"
        >
          <img
            src={reloj}
            alt="Reloj"
            className="w-28 h-28 mx-auto object-contain"
          />
          <span className="mt-2 inline-block text-xs text-sky-300 font-semibold">
            Presiona aquí
          </span>
        </div>

        {/* 2. Sapito AL MEDIO (único que se deja presionar) */}
        <button
          type="button"
          onClick={handleSapitoClick}
          className="bg-gradient-to-b from-sky-500 to-blue-700 hover:from-sky-400 hover:to-blue-600 active:scale-95 border-4 border-sky-300 rounded-2xl p-5 w-48 shadow-2xl shadow-sky-400/25 scale-105 transition cursor-pointer"
        >
          <img
            src={sapito}
            alt="Sapito"
            className="w-32 h-32 mx-auto object-contain"
          />
          <span className="mt-2 inline-block text-xs text-white font-bold">
            Presiona aquí
          </span>
        </button>

        {/* 3. Entradas (se escapa) */}
        <div
          onMouseEnter={() => escapar(setEntradasPos)}
          onClick={() => escapar(setEntradasPos)}
          onTouchStart={() => escapar(setEntradasPos)}
          style={{ transform: `translate(${entradasPos.x}px, ${entradasPos.y}px)` }}
          className="transition-transform duration-200 ease-out bg-slate-900 border-2 border-sky-400 rounded-2xl p-5 w-44 shadow-xl cursor-not-allowed select-none"
        >
          <img
            src={entradas}
            alt="Entradas"
            className="w-28 h-28 mx-auto object-contain"
          />
          <span className="mt-2 inline-block text-xs text-sky-300 font-semibold">
            Presiona aquí
          </span>
        </div>
      </section>

      {/* Botones para retroceder a la torta o a la vela */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => navigate("/birthday")}
          className="border border-sky-400 text-sky-300 hover:bg-sky-400/10 px-5 py-2 rounded-full text-sm transition cursor-pointer"
        >
          ← Volver a la torta
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="border border-sky-300/60 bg-slate-900/80 text-sky-200 hover:bg-sky-800/70 px-5 py-2 rounded-full text-sm transition cursor-pointer"
        >
          🕯️ Ir a la vela
        </button>
      </div>

      {/* Modal al presionar el sapito */}
      {sapitoGanado && (
        <div
          onClick={() => setSapitoGanado(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border-2 border-sky-300 rounded-3xl p-7 max-w-md w-full text-center shadow-2xl"
          >
            <img
              src={sapito}
              alt="Sapito"
              className="w-32 h-32 mx-auto object-contain rounded-2xl"
            />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-300 mt-3">
              ¡Sabía que elegirías el besito!
            </h2>
            <p className="mt-4 text-sky-100 leading-relaxed">
              ¡Feliz cumpleaños!
            </p>
            <button
              type="button"
              onClick={() => setSapitoGanado(false)}
              className="mt-6 bg-sky-300 hover:bg-sky-200 text-slate-950 font-extrabold px-6 py-2.5 rounded-full transition cursor-pointer"
            >
              ¡Reclamar mi besito! 😘
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gifts;