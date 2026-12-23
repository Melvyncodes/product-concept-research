# Mend Ticket

A product concept for someone deciding whether to carry a broken item to a community repair event. Pick an item type and whether you can carry it. The prototype produces three things to check, plus a link to a public event directory. [Open the planner](https://melvyncodes.github.io/product-concept-research/).

## Desk research and decision

| Public evidence | Implication for the prototype | Open question |
| --- | --- | --- |
| The Repair Café Foundation describes many item types, gives portability guidance and directs visitors to local organisers for specialist availability. [Visitor FAQ](https://www.repaircafe.org/en/faq/) | Ask about carrying the item and tailor the question about expertise. | Do people recognise the item categories? |
| The Foundation already provides a searchable location directory. [Visit overview](https://www.repaircafe.org/en/visit/) | Link to that directory after generating the checklist. Maintaining a second event database would duplicate effort. | Can a first-time visitor find a local contact from the handoff? |

Both documents come from one organisation. They describe service conditions. There were no interviews, participant counts or measured outcomes. The product hypothesis is that collecting two answers before showing the directory helps a first-time visitor identify what to confirm. A printable generic checklist would be cheaper to maintain and is a sensible comparison.

**Proposed test, still pending.** Give consenting visitors a bulky-appliance scenario. Ask them to plan their next step using either the checklist or this prototype, then switch to a different scenario. Record whether each person identifies an organiser to contact before moving the item and whether they mistake the ticket for a reservation. Revisit the wording if anyone expects a booking. Gather consent before recording observations.

## Run and inspect

From this folder run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. Run `node --test` with Node 22 or newer. No package install, account or API key is needed.

Read `index.html` for the questions, `planner.mjs` for the six possible decisions and `app.mjs` for the form-to-ticket flow. Selecting Appliance and No or unsure yields **Contact the organiser first** with an appliance-specific question. Changing an answer hides the previous result. Reload clears the page state. The prototype does not check dates, reserve a place, diagnose faults or contact anyone.

## Visual references

The US Web Design System publishes stepped palettes. We used its exact gold-5 canvas (#f5f0e6), gold-10v ticket (#ffe396), gold-20v header rule (#ffbe2e), gold-60 border (#6b5947) and gold-90 ink (#191714). A text heading carries each decision, so colour never has to encode the outcome. [USWDS system colours](https://designsystem.digital.gov/design-tokens/color/system-tokens/).

The GOV.UK Design System separates readable text, links, borders and focus from decorative colour. It uses GDS Transport in its own services and directs other sites toward an alternative. We used readily available Arial for instructions, white input surfaces, #0f385c links and #1a65a6 focus outlines. Consolas or system monospace labels the ticket. The single-column form and tear-off result are original to this project. [GOV.UK colour roles](https://design-system.service.gov.uk/styles/colour/) · [GOV.UK typeface guidance](https://design-system.service.gov.uk/styles/typeface/).
