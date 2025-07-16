import { AnimatedBackground } from "@/components";
import { Home } from "./Home";

export default function App() {
  return (
    <AnimatedBackground>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] items-center row-start-2 justify-center sm:items-start">
          <Home />
          {/* Traer info de cuenta de Wise de prismic ->
          1- Tener solo el email o el wisetag de la cuenta de Wise
          2- Tener un link de pago de la cuenta 
          */}
          {/* Traer info de precio dolar: Ambito */}
        </main>
      </div>
    </AnimatedBackground>
  );
}
