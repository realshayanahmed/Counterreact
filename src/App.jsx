import { useState } from "react";
import CounterButtons from "./components/CountButtons";
import Counter from "./components/Counter";
import Reset from "./components/Reset";
import Title from "./components/Title";

export default function APP() {
  const [count, setCount] = useState(0);
  return (
<>
<main>
  <div className="card">
    <Title/>
   <Counter count={count} />
   <Reset setCount={setCount} />
   <CounterButtons setCount={setCount} />
  </div>
</main>
</>
  );
}