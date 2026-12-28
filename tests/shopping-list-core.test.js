const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateTotal,
  createDefaults,
  formatCalculation,
  isValidSavedState,
  maxCustomItems,
  validPositiveInteger,
} = require("../static/shopping-list-core.js");

test("defaults include household size, duration, water, and food rates", () => {
  assert.deepEqual(createDefaults(), {
    people: 1,
    days: 3,
    rates: {
      water: { amount: 1.5, unit: "liters" },
      food: { amount: 3, unit: "servings" },
    },
    customItems: [],
  });
});

test("calculates quantities by rate, days, and household size", () => {
  assert.equal(calculateTotal(1.5, 2, 5), 15);
  assert.equal(calculateTotal(3, 2, 5), 30);
});

test("rejects totals that overflow finite numeric range", () => {
  assert.equal(calculateTotal(Number.MAX_VALUE, 2, 5), null);
});

test("accepts only positive safe integer household counts and durations", () => {
  assert.equal(validPositiveInteger(1), true);
  assert.equal(validPositiveInteger(0), false);
  assert.equal(validPositiveInteger(1.5), false);
  assert.equal(validPositiveInteger(Number.MAX_SAFE_INTEGER + 1), false);
});

test("formats the calculation with singular and plural household units", () => {
  const formatNumber = String;
  assert.equal(
    formatCalculation({ amount: 1.5, unit: "liters" }, 5, 2, formatNumber),
    "5 days × 1.5 liters / person / day × 2 people",
  );
  assert.equal(
    formatCalculation({ amount: 1, unit: "item" }, 1, 1, formatNumber),
    "1 day × 1 item / person / day × 1 person",
  );
});

test("accepts valid saved inputs including custom items", () => {
  const saved = createDefaults();
  saved.people = 2;
  saved.days = 5;
  saved.customItems.push({ name: "Batteries", amount: 2, unit: "pieces" });
  assert.equal(isValidSavedState(saved), true);
});

test("rejects invalid household counts, rates, units, and custom items", () => {
  const valid = createDefaults();

  assert.equal(isValidSavedState({ ...valid, people: 0 }), false);
  assert.equal(isValidSavedState({ ...valid, days: 1.5 }), false);
  assert.equal(
    isValidSavedState({
      ...valid,
      rates: { ...valid.rates, water: { amount: Infinity, unit: "liters" } },
    }),
    false,
  );
  assert.equal(
    isValidSavedState({
      ...valid,
      rates: { ...valid.rates, food: { amount: 1, unit: " ".repeat(1) } },
    }),
    false,
  );
  assert.equal(
    isValidSavedState({
      ...valid,
      customItems: [{ name: " ", amount: 1, unit: "items" }],
    }),
    false,
  );
});

test("rejects more custom items than the calculator allows", () => {
  const saved = createDefaults();
  saved.customItems = Array.from({ length: maxCustomItems + 1 }, (_, index) => ({
    name: `Supply ${index}`,
    amount: 1,
    unit: "items",
  }));
  assert.equal(isValidSavedState(saved), false);
});
