---
author: Lektion 6 - Formulär
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 6

```javascript
<input value={name} onChange={handleChange} />
```

## Dagens agenda

1. Frågor och repetition
2. Controlled components
3. Formulär — text, select, checkbox
4. onSubmit och preventDefault
5. Validering
6. Övning med handledning

---

# Fråga

Kan du förklara lite mer hur vi ska jobba i våra css filer under projektet så att det blir tydligt och minskar krockar? Hur gör vi till exempel om vi vill ha en css med grundstruktur? Hur och vart hämtar vi den?

# Svar

Jag rekommenderar att skapa en CSS fil per komponent med prefix, e.g:

- `button-primary`
- `input-label`
- `nav-link`

För global styling, lägg allt i `index.css`. Här kan ni definiera CSS variabler, generisk styling och vissa media queries.

---

# Problemet

Formulär är överallt — inloggning, sökfält, inställningar.

I vanlig HTML hanterar webbläsaren formulärets state. Men i React vill vi att **React äger all data**.

Det kallas **controlled components**.

---

# Controlled vs uncontrolled

```jsx
// Uncontrolled — webbläsaren styr
<input onChange={(e) => setName(e.target.value)} />

// Controlled — React styr
<input value={name} onChange={(e) => setName(e.target.value)} />
```

Med `value={name}` bestämmer React vad som visas. `onChange` uppdaterar state.

---

# Text-input

```jsx
function NameForm() {
  const [name, setName] = useState("");

  return (
    <div>
      <label htmlFor="name">Namn:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hej {name || "..."}!</p>
    </div>
  );
}
```

Notera: `htmlFor` istället för `for`, precis som `className` istället för `class`.

---

# Textarea

I React använder vi `value` precis som med input:

```jsx
function CommentForm() {
  const [comment, setComment] = useState("");

  return (
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      placeholder="Skriv en kommentar..."
    />
  );
}
```

---

# Select

Samma mönster — `value` på select-elementet:

```jsx
const [category, setCategory] = useState("all");

<select value={category} onChange={(e) => setCategory(e.target.value)}>
  <option value="all">Alla kategorier</option>
  <option value="electronics">Elektronik</option>
  <option value="books">Böcker</option>
</select>
```

---

# Checkbox

Checkboxar använder `checked` istället för `value`:

```jsx
const [agreed, setAgreed] = useState(false);

<label>
  <input
    type="checkbox"
    checked={agreed}
    onChange={(e) => setAgreed(e.target.checked)}
  />
  Jag godkänner villkoren
</label>
```

---

# onSubmit och preventDefault

```jsx
function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Loggar in med:", email, password);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email}
        onChange={(e) => setEmail(e.target.value)} />
      <input type="password" value={password}
        onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Logga in</button>
    </form>
  );
}
```

`preventDefault()` stoppar sidan från att ladda om.

---

# Flera inputs med en handler

```jsx
const [formData, setFormData] = useState({
  name: "",
  email: "",
  age: "",
});

function handleChange(e) {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
}

<input name="name" value={formData.name} onChange={handleChange} />
<input name="email" value={formData.email} onChange={handleChange} />
```

`[name]: value` — computed property names.

---

# Enkel validering

```jsx
function handleSubmit(e) {
  e.preventDefault();

  if (email.trim() === "") {
    setError("E-post krävs");
    return;
  }

  if (message.trim() === "") {
    setError("Meddelande krävs");
    return;
  }

  setError("");
  console.log("Skickar:", { email, message });
}
```

---

# Visa felmeddelanden

```jsx
<form onSubmit={handleSubmit}>
  {error && <p className="error">{error}</p>}
  <input ... />
  <button type="submit">Skicka</button>
</form>
```

---

# Nollställa formuläret

```jsx
function handleSubmit(e) {
  e.preventDefault();
  console.log("Skickar:", { name, email });

  // Nollställ
  setName("");
  setEmail("");
}
```

---

# Snabbfråga

Vad händer om vi glömmer `preventDefault()`?

Skriv i chatten!

---

# Svar

**Sidan laddas om** — standardbeteendet i HTML.

All state försvinner och appen "börjar om".

---

# Vanliga misstag

```jsx
// Fel — warning "uncontrolled to controlled"
const [name, setName] = useState();

// Rätt — alltid ett startvärde
const [name, setName] = useState("");
```

Om initialt state är `undefined` betraktar React inputen som uncontrolled.

---

# Sammanfattning

- Controlled components: `value` + `onChange` — React styr formuläret
- Alla input-typer följer samma mönster
- `onSubmit` + `preventDefault()` hanterar formulärinlämning
- Validera i handleSubmit, visa felmeddelanden med `&&`
- Nollställ genom att sätta state till startvärden
