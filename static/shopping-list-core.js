(() => {
  const maxCustomItems = 50;

  const createDefaults = () => ({
    people: 1,
    days: 3,
    rates: {
      water: { amount: 1.5, unit: "liters" },
      food: { amount: 3, unit: "servings" },
    },
    customItems: [],
  });

  const validPositiveInteger = (value) =>
    Number.isSafeInteger(value) && value >= 1;

  const validRate = (rate) =>
    rate &&
    typeof rate.amount === "number" &&
    Number.isFinite(rate.amount) &&
    rate.amount >= 0 &&
    typeof rate.unit === "string" &&
    rate.unit.trim().length > 0 &&
    rate.unit.length <= 24;

  const isValidSavedState = (saved) =>
    saved &&
    typeof saved === "object" &&
    validPositiveInteger(saved.people) &&
    validPositiveInteger(saved.days) &&
    saved.rates &&
    validRate(saved.rates.water) &&
    validRate(saved.rates.food) &&
    Array.isArray(saved.customItems) &&
    saved.customItems.length <= maxCustomItems &&
    saved.customItems.every(
      (item) =>
        item &&
        typeof item.name === "string" &&
        item.name.trim().length > 0 &&
        item.name.length <= 80 &&
        validRate(item),
    );

  const calculateTotal = (amount, people, days) => {
    const total = amount * people * days;
    return Number.isFinite(total) ? total : null;
  };

  const formatCalculation = (rate, days, people, formatNumber) =>
    `${days} ${days === 1 ? "day" : "days"} × ${formatNumber(rate.amount)} ${
      rate.unit
    } / person / day × ${people} ${people === 1 ? "person" : "people"}`;

  const api = Object.freeze({
    maxCustomItems,
    createDefaults,
    validPositiveInteger,
    validRate,
    isValidSavedState,
    calculateTotal,
    formatCalculation,
  });

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    globalThis.ShoppingListCore = api;
  }
})();
