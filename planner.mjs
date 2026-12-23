const categories = {
  clothing: { label: "Clothing", question: "Will someone who works on clothing be there?" },
  appliance: { label: "Appliance", question: "Will someone familiar with this type of appliance be there?" },
  other: { label: "Another item", question: "Does this event cover my kind of item?" }
};

export function makeTicket(category, portable) {
  if (!Object.hasOwn(categories, category)) throw new RangeError("Choose a listed item type.");
  if (typeof portable !== "boolean") throw new TypeError("Choose whether you can carry the item.");
  const item = categories[category];
  const steps = ["Find the local event and check its date and venue.", item.question];
  if (!portable) steps.push("Describe the size to the organiser and ask about options before moving it.");
  else steps.push("Write down what stopped working so you can describe it at the event.");
  return { title: portable ? "Prepare your visit" : "Contact the organiser first", item: item.label, steps };
}
