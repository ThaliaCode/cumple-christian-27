
import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";

import torta from "../torta.png";
import cristiano from "../images (1).png";
import gordito from "../gordito.png";
import flores from "../flores.png";
import regalo from "../regalo.png";

const AUDIO_CRISTIANO = "/cr7.mp3";
const AUDIO_GORDITO = "/Cartman.mp3";

function Birthday() {
  const navigate = useNavigate();
  const charAudioRef = useRef(null);

  const [personajeActivo, setPersonajeActivo] = useState(null);

  useEffect(() => {
    return () => {
      charAudioRef.current?.pause();
    };
  }, []);

  function reproducirAudio(src) {
    if (charAudioRef.current) {
      charAudioRef.current.pause();
      charAudioRef.current.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.volume = 1;
    charAudioRef.current = audio;

    audio.play().catch((error) => {
      console.error("Error de audio:", src, error);
    });
  }

  function handlePersonajeClick(datos) {
    reproducirAudio(datos.audioSrc);
    setPersonajeActivo(datos);
  }

  function cerrarModalPersonaje() {
    charAudioRef.current?.pause();
    setPersonajeActivo(null);
  }

  const mensajesPersonajes = {
    cristiano: {
      nombre: "Cristiano Ronaldo",
      audioSrc: AUDIO_CRISTIANO,
      texto:
        "¡SIUUUUU! Feliz cumpleaños 27, Christian. ¡Que este nuevo año venga lleno de goles!",
    },

    gordito: {
      nombre: "Eric Cartman",
      audioSrc: AUDIO_GORDITO,
      texto:
        "¡Feliz cumpleaños, Christian! Vendimos a Kenny para comprarte una maldita torta, así que más te vale disfrutarla.",
    },
  };

  return (
    <main className="relative min-h-dvh overflow-hidden bg-linear-to-b from-slate-950 via-blue-950 to-slate-950 flex flex-col items-center justify-center text-white px-3 sm:px-6 lg:px-10 pt-24 pb-16">

      {/* Regresar a la vela */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute top-4 left-4 z-30 rounded-full border border-sky-300/60 bg-slate-900/85 px-4 py-2 text-xs md:text-sm text-sky-200 hover:bg-sky-800 transition cursor-pointer"
      >
        Volver a la vela
      </button>

      {/* Estrellas */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="absolute text-blue-200/70 animate-pulse"
            style={{
              top: `${(i * 17) % 100}%`,
              left: `${(i * 37) % 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* Flores decorativas */}
      <img
        src={flores}
        alt=""
        className="pointer-events-none absolute top-0 left-0 w-16 sm:w-24 md:w-32 lg:w-44 object-contain opacity-80"
      />

      <img
        src={flores}
        alt=""
        className="pointer-events-none absolute top-0 right-0 w-16 sm:w-24 md:w-32 lg:w-44 object-contain opacity-80 -scale-x-100"
      />

      <img
        src={flores}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 w-16 sm:w-24 md:w-32 lg:w-44 object-contain opacity-80"
      />

      <img
        src={flores}
        alt=""
        className="pointer-events-none absolute bottom-0 right-0 w-16 sm:w-24 md:w-32 lg:w-44 object-contain opacity-80 -scale-x-100"
      />

      {/* Título */}
      <section className="relative z-20 text-center mb-8 md:mb-12">

        <p className="text-blue-300 tracking-[0.3em] text-xs sm:text-sm md:text-base">
          HAPPY BIRTHDAY
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic text-blue-100 mt-3 drop-shadow-[0_0_15px_#60a5fa]">
          ¡Felices 27 años!
        </h1>

      </section>

      {/* Cristiano, torta y Cartman */}
      <section className="relative z-20 grid grid-cols-[1fr_1.5fr_1fr] items-end gap-2 sm:gap-5 md:gap-8 w-full max-w-6xl">

        {/* Cristiano */}
        <button
          type="button"
          onClick={() =>
            handlePersonajeClick(mensajesPersonajes.cristiano)
          }
          className="min-w-0 flex flex-col items-center cursor-pointer group"
        >
          <img
            src={cristiano}
            alt="Cristiano Ronaldo"
            className="w-full h-28 sm:h-48 md:h-64 lg:h-80 object-contain object-bottom drop-shadow-[0_0_15px_#60a5fa] transition-transform group-hover:scale-105"
          />

          <span className="mt-3 rounded-full bg-sky-300 px-2 sm:px-4 py-2 text-[10px] sm:text-xs md:text-sm font-semibold text-slate-950">
            Presiona aquí
          </span>
        </button>

        {/* Torta */}
        <img
          src={torta}
          alt="Torta de cumpleaños"
          className="w-full min-w-0 h-40 sm:h-64 md:h-80 lg:h-96 object-contain object-bottom drop-shadow-[0_0_30px_#2563eb]"
        />

        {/* Cartman */}
        <button
          type="button"
          onClick={() =>
            handlePersonajeClick(mensajesPersonajes.gordito)
          }
          className="min-w-0 flex flex-col items-center cursor-pointer group"
        >
          <img
            src={gordito}
            alt="Eric Cartman"
            className="w-full h-28 sm:h-48 md:h-64 lg:h-80 object-contain object-bottom transition-transform group-hover:scale-105"
          />

          <span className="mt-3 rounded-full bg-sky-300 px-2 sm:px-4 py-2 text-[10px] sm:text-xs md:text-sm font-semibold text-slate-950">
            Presiona aquí
          </span>
        </button>

      </section>

      {/* Regalo */}
      <button
        type="button"
        onClick={() => navigate("/gifts")}
        className="relative z-30 flex flex-col items-center mt-12 md:mt-16 cursor-pointer group"
      >
        <img
          src={regalo}
          alt="Caja de regalo"
          className="w-28 sm:w-36 md:w-44 lg:w-52 object-contain animate-bounce drop-shadow-[0_0_20px_#60a5fa]"
        />

        <span className="mt-3 text-xs sm:text-sm md:text-base text-sky-200">
          Tengo un regalo para ti...
        </span>
      </button>

      {/* Modal de los personajes */}
      {personajeActivo && (
        <div
          onClick={cerrarModalPersonaje}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-blue-400 rounded-2xl p-5 sm:p-8 max-w-md w-full max-h-[85dvh] overflow-y-auto text-center shadow-2xl"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-sky-300">
              {personajeActivo.nombre}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed">
              {personajeActivo.texto}
            </p>

            <button
              type="button"
              onClick={cerrarModalPersonaje}
              className="mt-6 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-semibold px-6 py-2 transition cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

    </main>
  );
}

export default Birthday;
