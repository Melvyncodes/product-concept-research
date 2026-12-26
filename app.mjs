import { makeTicket } from "./planner.mjs";

const form = document.querySelector("form");
const result = document.querySelector("#ticket");
function showTicket(event) {
  event.preventDefault();
  const fields = new FormData(form);
  const ticket = makeTicket(fields.get("category"), fields.get("carry") === "yes");
  result.hidden = false;
  result.querySelector("h2").textContent = ticket.title;
  result.querySelector(".item").textContent = ticket.item;
  const rows = ticket.steps.map(step => {
    const row = document.createElement("li");
    row.textContent = step;
    return row;
  });
  result.querySelector("ol").replaceChildren(...rows);
  result.focus();
}
form.addEventListener("submit", showTicket);
form.addEventListener("input", () => { result.hidden = true; });

const printTicket=document.createElement('button');
printTicket.type='button';
printTicket.textContent='Print ticket / Save PDF';
printTicket.onclick=()=>window.print();
result.append(printTicket);
