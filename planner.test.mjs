import test from "node:test";
import assert from "node:assert/strict";
import { makeTicket } from "./planner.mjs";

test("portable clothing gets a preparation ticket", () => {
  const ticket = makeTicket("clothing", true);
  assert.equal(ticket.title, "Prepare your visit");
  assert.match(ticket.steps[1], /clothing/);
  assert.match(ticket.steps[2], /stopped working/);
});
test("uncertain transport puts organiser contact first", () => {
  const ticket = makeTicket("appliance", false);
  assert.equal(ticket.title, "Contact the organiser first");
  assert.match(ticket.steps[1], /appliance/);
  assert.match(ticket.steps[2], /before moving/);
});
test("all six combinations retain local event and specialist checks", () => {
  for (const category of ["clothing", "appliance", "other"]) {
    for (const portable of [true, false]) {
      const ticket = makeTicket(category, portable);
      assert.equal(ticket.steps.length, 3);
      assert.match(ticket.steps[0], /local event/);
      assert.match(ticket.steps[1], /\?$/);
    }
  }
});
test("reject unsupported input and ambiguous transport values", () => {
  for (const id of ["", "constructor", "unknown"]) assert.throws(() => makeTicket(id, true), RangeError);
  assert.throws(() => makeTicket("other", "no"), TypeError);
});
