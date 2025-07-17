import { AnimatedBackground } from "@/components";
import { Home } from "./Home";

const getUsdPriceExternal = async () => {
  const res = await fetch("https://dolarapi.com/v1/dolares/blue");
  const data = await res.json();
  return data.compra;
};

export default async function App() {
  const usdPriceExternal = await getUsdPriceExternal();
  console.log(usdPriceExternal);
  return (
    <AnimatedBackground>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] items-center row-start-2 justify-center sm:items-start">
          <Home usdPriceExternal={usdPriceExternal} />
        </main>
      </div>
    </AnimatedBackground>
  );
}
