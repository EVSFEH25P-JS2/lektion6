import { useState } from "react";

// SubmitForm — ett klassiskt kontaktformulär som validerar vid submit.
// Alla fält har sin egen state, och vi kollar att allt ser bra ut
// när användaren klickar "Submit".
function SubmitForm() {
  // Varje input-fält får sin egen useState. Det här är det enklaste
  // sättet att hantera formulär i React — en state per fält.
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // success håller koll på tre lägen:
  //   false  = formuläret har inte skickats (eller validering misslyckades)
  //   undefined = vi "skickar" just nu (loading-läge)
  //   true   = inskickat och klart!
  const [success, setSuccess] = useState(false);

  // errors är ett objekt där varje nyckel är ett fältnamn.
  // Om nyckeln finns = det fältet har ett valideringsfel.
  const [errors, setErrors] = useState({
    email: undefined,
    message: undefined,
  });

  const handleSubmit = (event) => {
    // preventDefault() stoppar webbläsarens default-beteende (att ladda om sidan).
    // Utan denna rad skulle hela React-appen "nollställas" vid submit.
    event.preventDefault();

    // Vi sätter success till undefined för att trigga loading-läget
    setSuccess(undefined);

    // Vi bygger upp ett nytt errors-objekt. Om det fortfarande är tomt
    // efter alla checkar = inga fel = vi kan skicka!
    let newErrors = {};

    // trim() tar bort mellanslag i början och slutet av strängen
    let trimmedEmail = email.trim();
    let trimmedMessage = message.trim();

    // Enkel validering — vi kollar @ för email och att fält inte är tomma.
    // OBS: ordningen spelar roll! Om email är tom OCH saknar @ så vinner
    // det sista felet ("must be provided") eftersom det skriver över.
    if (!trimmedEmail.includes("@")) {
      newErrors.email = "Email is invalid.";
    }

    if (trimmedEmail.length === 0) {
      newErrors.email = "Email must be provided.";
    }

    if (trimmedMessage.length === 0) {
      newErrors.message = "Message must be provided.";
    }

    // Om vi har några fel: visa dem och avbryt (return = kör inte resten)
    if (Object.keys(newErrors).length !== 0) {
      setErrors(newErrors);
      setSuccess(false);
      return;
    }

    // setTimeout simulerar att vi skickar data till en server.
    // I verkligheten skulle vi använda fetch() eller liknande här.
    // Timeout på 5000ms = 5 sekunder, bara för att vi ska hinna se "Skickar..."
    setTimeout(() => {
      setErrors({});
      setSuccess(true);
      // TODO: Send form
      console.log(trimmedEmail, phone, trimmedMessage);
      // Nollställ alla fält efter lyckat inskick
      setEmail("");
      setPhone("");
      setMessage("");
    }, 5000);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="contact-email">Email *</label>
        {/* value + onChange gör detta till en "controlled component".
            React äger värdet — inte webbläsarens DOM. Det är därför vi
            kan nollställa fältet med setEmail("") efter submit. */}
        <input
          id="contact-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {/* Villkorlig rendering med && : om errors.email är truthy (har ett värde),
            så renderas <p>-taggen. Om den är undefined/falsy renderas ingenting. */}
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contact-phone">Phone</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-message">Message *</label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        {errors.message && <p className="form-error">{errors.message}</p>}
      </div>

      {/* Visar success-meddelande bara om success === true */}
      {success && (
        <p className="form-success">Tack för inskicket! Vi återkommer snart.</p>
      )}
      {/* disabled={success === undefined} gör att knappen blir grå
          under loading, så användaren inte kan dubbelklicka.
          Texten ändras också till "Skickar..." under loading. */}
      <button type="submit" disabled={success === undefined}>
        {success === undefined ? "Skickar..." : "Submit"}
      </button>
    </form>
  );
}

export default SubmitForm;
