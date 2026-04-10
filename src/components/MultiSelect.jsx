/*
  MultiSelect — en komponent där användaren kan välja flera alternativ
  genom att klicka på dem (toggle on/off).

  Props:
    options  — arrayen med valbara alternativ, t.ex. [{ label: "Glass", value: "icecream" }]
    selected — en array med de value:s som är valda just nu, t.ex. ["icecream", "candy"]
    onChange — funktion vi anropar med den nya selected-arrayen när något ändras

  Den här komponenten äger INTE sin egen state — den får selected utifrån
  och rapporterar ändringar uppåt via onChange. Det här mönstret kallas
  "controlled component" och är samma princip som vi använder med
  value + onChange på input-fält.
*/
function MultiSelect({ options, selected, onChange }) {
  const handleSelect = (value) => {
    if (selected.includes(value)) {
      // Redan vald? Filtrera bort den — alltså avmarkera.
      // filter() skapar en NY array utan det borttagna värdet.
      onChange(selected.filter((all) => all !== value));
    } else {
      // Inte vald? Lägg till den. Vi sprider (...) den gamla arrayen
      // och lägger till det nya värdet sist.
      onChange([...selected, value]);
    }
  };

  return (
    <div className="multiselect-container">
      {/* Vi loopar igenom alla options och skapar ett klickbart kort för varje.
          Om alternativet finns i selected-arrayen lägger vi till CSS-klassen
          "selected" så vi kan visa det visuellt (t.ex. annan bakgrundsfärg). */}
      {options.map((option) => (
        <article
          key={option.value}
          className={
            "multiselect-option" +
            (selected.includes(option.value) ? " selected" : "")
          }
          onClick={() => handleSelect(option.value)}
        >
          {option.label}
        </article>
      ))}
    </div>
  );
}

export default MultiSelect;
