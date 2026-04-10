import { useState } from "react";

// Standardvärden för formuläret — vi återställer till dessa efter submit
const defaultForm = {
  email: "",
  password: "",
};

// Regex (regular expression) för att kolla om en email ser korrekt ut.
// Ni behöver inte kunna regex utantill — det viktigaste är att förstå
// att det är ett mönster vi matchar emot.
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// VALIDATORS — här definierar vi alla valideringsregler.
// Varje fält (email, password) har en array med regler.
// Varje regel har:
//   requirement: ett unikt ID (används som nyckel i state)
//   message: texten vi visar för användaren
//   validate: en funktion som returnerar true/false
const VALIDATORS = {
  email: [
    {
      requirement: "emailFilled",
      message: "Email provided",
      validate: (value) => value.trim().length !== 0,
    },
    {
      requirement: "emailValid",
      message: "Email valid format",
      validate: (value) => EMAIL_REGEX.test(value),
    },
  ],
  password: [
    {
      requirement: "passwordAtleast5Characters",
      message: "At least 5 characters",
      validate: (value) => value.trim().length >= 5,
    },
    {
      requirement: "passwordAtleast1Number",
      message: "At least one number",
      validate: (value) => /\d/.test(value),
    },
  ],
};

// Den här funktionen bygger ett objekt där varje requirement-ID
// startar som false. Resultatet blir typ:
// { emailFilled: false, emailValid: false, passwordAtleast5Characters: false, ... }
function generateRequirementsState() {
  let requirements = {};

  for (const requirement in VALIDATORS) {
    for (const validator of VALIDATORS[requirement]) {
      requirements[validator.requirement] = false;
    }
  }

  return requirements;
}

// LiveForm — skillnaden mot SubmitForm är att vi validerar MEDAN
// användaren skriver (onChange), inte bara vid submit.
function LiveForm() {
  // formData håller koll på vad användaren har skrivit i fälten
  const [formData, setFormData] = useState(defaultForm);
  // requirements håller koll på vilka valideringsregler som är uppfyllda
  const [requirements, setRequirements] = useState(generateRequirementsState());

  // Kolla om formuläret är "invalid" — alltså om NÅGON regel inte är uppfylld.
  // "validator:" är en label (etikett) på den yttre loopen.
  // "break validator" hoppar ut ur BÅDA looparna direkt — vi behöver inte
  // kolla fler regler om vi redan hittat en som inte är uppfylld.
  let invalid = false;
  validator: for (const requirement in VALIDATORS) {
    for (const validator of VALIDATORS[requirement]) {
      if (!requirements[validator.requirement]) {
        invalid = true;
        break validator;
      }
    }
  }

  // handleChange körs varje gång användaren skriver ett tecken.
  // Vi destructurar name och value från input-elementet.
  // name matchar nyckeln i VALIDATORS (t.ex. "email" eller "password").
  const handleChange = (event) => {
    const { name, value } = event.target;

    // Hämta alla valideringsregler för just det fältet
    const validators = VALIDATORS[name];

    // Kör varje valideringsregel och uppdatera requirements-state.
    // Vi använder funktionsformen av setState (prev => ...) för att
    // alltid utgå från senaste state — viktigt när vi gör flera
    // setState-anrop i rad.
    for (const validator of validators) {
      setRequirements((prev) => ({
        ...prev,
        [validator.requirement]: validator.validate(value),
      }));
    }

    // Uppdatera formData med det nya värdet.
    // [name] är en "computed property" — den använder variabelns värde
    // som nyckel, t.ex. { email: "hej@test.se" }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Om formuläret är ogiltigt — avbryt direkt
    if (invalid) return;

    // TODO: Send form
    // Nollställ formuläret och alla requirements
    setFormData(defaultForm);
    setRequirements(generateRequirementsState());
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="contact-email">Email *</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />

        {/* Vi loopar igenom alla email-validators och visar dem som en lista.
            Om kravet är uppfyllt lägger vi till CSS-klassen "valid-requirement"
            så vi kan styla det (t.ex. grön text eller en bock). */}
        <ul className="form-requirements">
          {VALIDATORS.email.map((validator) => (
            <li
              key={validator.requirement}
              className={
                requirements[validator.requirement] ? "valid-requirement" : ""
              }
            >
              {validator.message}
            </li>
          ))}
        </ul>
      </div>

      <div className="form-group">
        <label htmlFor="contact-password">Password *</label>
        <input
          id="contact-password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        {/* Samma mönster som ovan, fast för password-reglerna */}
        <ul className="form-requirements">
          {VALIDATORS.password.map((validator) => (
            <li
              key={validator.requirement}
              className={
                requirements[validator.requirement] ? "valid-requirement" : ""
              }
            >
              {validator.message}
            </li>
          ))}
        </ul>
      </div>

      {/* Knappen är disabled så länge invalid === true,
          så användaren kan inte skicka ett ofullständigt formulär */}
      <button type="submit" disabled={invalid}>
        Submit
      </button>
    </form>
  );
}

export default LiveForm;
