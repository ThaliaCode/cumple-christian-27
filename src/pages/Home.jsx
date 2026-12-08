import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="min-h-dvh bg-black flex items-center justify-center overflow-hidden">

      <button
        type="button"
        onClick={() => navigate("/birthday")}
        aria-label="Apagar la llama"
        className="cursor-pointer animate-pulse p-6"
      >
        <div className="
          w-5 h-9
          sm:w-6 sm:h-11
          md:w-7 md:h-12
          lg:w-8 lg:h-14
          bg-linear-to-t
          from-orange-600
          via-amber-400
          to-yellow-100
          rounded-t-full
          rounded-b-2xl
          shadow-[0_0_35px_#ff9500]
        ">
        </div>
      </button>

    </main>
  );
}

export default Home;