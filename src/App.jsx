import "./App.css";
import Heading from "./components/Naming";
import Card from "./components/PriceCard";

function App() {
  return (
    <div
      className="app flex flex-col gap-10 px-6 items-center justify-center min-h-screen bg-slate-100 -z-2 before:content-[''] 
    before:absolute before:inset-x-0 before:top-0 before:bottom-auto before:h-70 before:bg-slate-200  before:z-0 sm:gap-20"
    >
      <Heading />
      <Card />
    </div>
  );
}

export default App;
