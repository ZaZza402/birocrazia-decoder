import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateRicevuta,
  parseEuroCents,
} from "./ricevuta-utils.ts";

test("parses amounts exactly and rejects malformed or over-precise values", () => {
  assert.equal(parseEuroCents("77,47"), 7747);
  assert.equal(parseEuroCents("1.2"), 120);
  assert.equal(parseEuroCents("0"), 0);
  for (const value of ["", "-1", "1.234", "1,2,3", "1000000000"]) {
    assert.equal(parseEuroCents(value), null);
  }
});

test("calculates withholding, stamp duty and the annual threshold boundaries", () => {
  assert.deepEqual(calculateRicevuta(7747, 0, true), {
    withholdingCents: 1549,
    netCents: 6198,
    bolloRequired: false,
    exceedsThreshold: false,
  });
  assert.deepEqual(calculateRicevuta(7748, 492252, false), {
    withholdingCents: 0,
    netCents: 7748,
    bolloRequired: true,
    exceedsThreshold: false,
  });
  assert.equal(calculateRicevuta(7748, 492253, true).exceedsThreshold, true);
});
