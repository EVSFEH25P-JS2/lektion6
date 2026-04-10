import { useState } from "react";
import "./App.css";
import LiveForm from "./components/LiveForm";
import MultiSelect from "./components/MultiSelect";
import SubmitForm from "./components/SubmitForm";

function App() {
  // Vi håller koll på vilka alternativ som är valda i MultiSelect.
  // Startar som en tom array [] eftersom inget är valt från början.
  const [selected, setSelected] = useState([]);

  return (
    // <> är ett "Fragment" — en osynlig wrapper så vi kan returnera
    // flera element utan att lägga till en extra <div> i DOM:en.
    <>
      <div className="card">
        {/* SubmitForm hanterar sin egen state internt, så vi behöver
            inte skicka in några props här */}
        <SubmitForm />
      </div>

      <div className="card">
        {/* LiveForm validerar i realtid medan användaren skriver */}
        <LiveForm />
      </div>

      <div className="card">
        {/* MultiSelect är ett bra exempel på "lyft upp state".
            Vi äger state (selected) här i App, och skickar ner den
            + en onChange-funktion som props. På så sätt kan App
            reagera på ändringar om vi skulle vilja. */}
        <MultiSelect
          selected={selected}
          onChange={setSelected}
          options={[
            { label: "Glass", value: "icecream" },
            { label: "Pannkakor", value: "pancakes" },
            { label: "Godis", value: "candy" },
          ]}
        />
      </div>
    </>
  );
}

export default App;
