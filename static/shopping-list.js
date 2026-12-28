(() => {
  const storageKey = "prepping-shopping-list-v1";
  const { maxCustomItems, createDefaults, isValidSavedState, calculateTotal, formatCalculation } =
    window.ShoppingListCore;

  const peopleInput = document.querySelector("#shopping-people");
  const daysInput = document.querySelector("#shopping-days");
  const ratesBody = document.querySelector("#shopping-rates");
  const resultsBody = document.querySelector("#shopping-results");
  const summary = document.querySelector("#shopping-summary");
  const storageStatus = document.querySelector("#shopping-storage-status");
  const addItemButton = document.querySelector("#shopping-add-item");
  const resetButton = document.querySelector("#shopping-reset");
  const printButton = document.querySelector("#shopping-print");

  if (
    !peopleInput ||
    !daysInput ||
    !ratesBody ||
    !resultsBody ||
    !summary ||
    !storageStatus ||
    !addItemButton ||
    !resetButton ||
    !printButton
  ) {
    return;
  }

  let state = createDefaults();
  let storageAvailable = true;

  const setStatus = (message, isError = false) => {
    storageStatus.textContent = message;
    storageStatus.dataset.error = String(isError);
  };

  const loadSavedState = () => {
    let saved;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch {
      storageAvailable = false;
      setStatus("Could not read saved inputs; using defaults for this visit.", true);
      return;
    }

    if (saved === null) return;

    try {
      const parsed = JSON.parse(saved);
      if (!isValidSavedState(parsed)) {
        setStatus("Saved inputs were invalid; using the default values.", true);
        return;
      }
      state = parsed;
    } catch {
      setStatus("Saved inputs could not be read; using the default values.", true);
    }
  };

  const saveState = () => {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
      setStatus("Inputs saved in this browser profile.");
    } catch {
      storageAvailable = false;
      setStatus("Could not save inputs in this browser.", true);
    }
  };

  const formatNumber = (value) =>
    new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value);

  const makeCell = (text, tagName = "td") => {
    const cell = document.createElement(tagName);
    cell.textContent = text;
    return cell;
  };

  const appendCustomRow = (item, index) => {
    const row = document.createElement("tr");
    row.dataset.customIndex = String(index);

    const nameCell = document.createElement("th");
    nameCell.scope = "row";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.maxLength = 80;
    nameInput.required = true;
    nameInput.value = item.name;
    nameInput.dataset.customField = "name";
    nameInput.setAttribute("aria-label", `Supply ${index + 1} name`);
    nameCell.append(nameInput);

    const amountCell = document.createElement("td");
    const amountInput = document.createElement("input");
    amountInput.type = "number";
    amountInput.min = "0";
    amountInput.step = "any";
    amountInput.required = true;
    amountInput.value = String(item.amount);
    amountInput.dataset.customField = "amount";
    amountInput.setAttribute("aria-label", `Supply ${index + 1} daily amount`);
    amountCell.append(amountInput);

    const unitCell = document.createElement("td");
    const unitInput = document.createElement("input");
    unitInput.type = "text";
    unitInput.maxLength = 24;
    unitInput.required = true;
    unitInput.value = item.unit;
    unitInput.dataset.customField = "unit";
    unitInput.setAttribute("aria-label", `Supply ${index + 1} unit`);
    unitCell.append(unitInput);

    const actionCell = document.createElement("td");
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.dataset.removeIndex = String(index);
    removeButton.setAttribute(
      "aria-label",
      `Remove ${item.name || `supply ${index + 1}`}`,
    );
    actionCell.append(removeButton);

    row.append(nameCell, amountCell, unitCell, actionCell);
    ratesBody.append(row);
  };

  const renderCustomRows = () => {
    ratesBody.querySelectorAll("[data-custom-index]").forEach((row) => row.remove());
    state.customItems.forEach(appendCustomRow);
    addItemButton.disabled = state.customItems.length >= maxCustomItems;
  };

  const renderInputs = () => {
    peopleInput.value = String(state.people);
    daysInput.value = String(state.days);
    document.querySelector("#shopping-water-amount").value = String(
      state.rates.water.amount,
    );
    document.querySelector("#shopping-water-unit").value = state.rates.water.unit;
    document.querySelector("#shopping-food-amount").value = String(
      state.rates.food.amount,
    );
    document.querySelector("#shopping-food-unit").value = state.rates.food.unit;
    renderCustomRows();
  };

  const renderResults = () => {
    summary.textContent = `Calculated for ${state.people} ${
      state.people === 1 ? "person" : "people"
    } over ${state.days} ${state.days === 1 ? "day" : "days"}.`;
    resultsBody.replaceChildren();

    const supplies = [
      { name: "Potable water", ...state.rates.water },
      { name: "Food", ...state.rates.food },
      ...state.customItems,
    ];

    for (const supply of supplies) {
      const row = document.createElement("tr");
      const total = calculateTotal(supply.amount, state.people, state.days);
      const formula = formatCalculation(
        supply,
        state.days,
        state.people,
        formatNumber,
      );
      const calculationCell = makeCell(formula);
      calculationCell.className = "shopping-calculator__formula";
      row.append(
        makeCell(supply.name, "th"),
        makeCell(`${formatNumber(supply.amount)} ${supply.unit} / person / day`),
        makeCell(total === null ? "Amount too large" : `${formatNumber(total)} ${supply.unit}`),
        calculationCell,
      );
      row.firstElementChild.scope = "row";
      resultsBody.append(row);
    }
  };

  const readNumber = (input, { integer = false } = {}) => {
    const value = input.valueAsNumber;
    const valid =
      Number.isFinite(value) &&
      value >= (integer ? 1 : 0) &&
      (!integer || Number.isSafeInteger(value));
    input.setAttribute("aria-invalid", String(!valid));
    return valid ? value : null;
  };

  const readInputs = () => {
    const people = readNumber(peopleInput, { integer: true });
    const days = readNumber(daysInput, { integer: true });
    const rates = {};
    let valid = people !== null && days !== null;

    for (const id of ["water", "food"]) {
      const amountInput = document.querySelector(`#shopping-${id}-amount`);
      const unitInput = document.querySelector(`#shopping-${id}-unit`);
      const amount = readNumber(amountInput);
      const unit = unitInput.value.trim();
      const unitValid = unit.length > 0 && unit.length <= 24;
      unitInput.setAttribute("aria-invalid", String(!unitValid));
      if (amount === null || !unitValid) {
        valid = false;
      } else {
        rates[id] = { amount, unit };
      }
    }

    const customItems = [];
    for (const row of ratesBody.querySelectorAll("[data-custom-index]")) {
      const nameInput = row.querySelector('[data-custom-field="name"]');
      const amountInput = row.querySelector('[data-custom-field="amount"]');
      const unitInput = row.querySelector('[data-custom-field="unit"]');
      const name = nameInput.value.trim();
      const amount = readNumber(amountInput);
      const unit = unitInput.value.trim();
      const nameValid = name.length > 0 && name.length <= 80;
      const unitValid = unit.length > 0 && unit.length <= 24;
      nameInput.setAttribute("aria-invalid", String(!nameValid));
      unitInput.setAttribute("aria-invalid", String(!unitValid));
      if (amount === null || !nameValid || !unitValid) {
        valid = false;
      } else {
        customItems.push({ name, amount, unit });
      }
    }

    if (
      !valid ||
      !window.ShoppingListCore.validPositiveInteger(people) ||
      !window.ShoppingListCore.validPositiveInteger(days) ||
      [...Object.values(rates), ...customItems].some(
        (rate) => calculateTotal(rate.amount, people, days) === null,
      )
    ) {
      setStatus(
        "Complete the highlighted fields with valid values and totals to update the list.",
        true,
      );
      return null;
    }

    return { people, days, rates, customItems };
  };

  const updateFromInputs = () => {
    const nextState = readInputs();
    if (!nextState) return;
    state = nextState;
    renderResults();
    saveState();
  };

  loadSavedState();
  renderInputs();
  renderResults();
  if (storageAvailable && storageStatus.dataset.error !== "true") {
    setStatus("Inputs saved in this browser profile.");
  }

  document
    .querySelector(".shopping-calculator__controls")
    .addEventListener("input", (event) => {
      if (event.target.matches("input")) updateFromInputs();
    });

  addItemButton.addEventListener("click", () => {
    if (state.customItems.length >= maxCustomItems) return;
    state.customItems.push({ name: "", amount: 1, unit: "items" });
    renderCustomRows();
    updateFromInputs();
    ratesBody
      .querySelector(`[data-custom-index="${state.customItems.length - 1}"] [data-custom-field="name"]`)
      .focus();
  });

  ratesBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-index]");
    if (!button) return;
    state.customItems.splice(Number(button.dataset.removeIndex), 1);
    renderCustomRows();
    updateFromInputs();
  });

  resetButton.addEventListener("click", () => {
    state = createDefaults();
    renderInputs();
    renderResults();
    try {
      window.localStorage.removeItem(storageKey);
      storageAvailable = true;
      setStatus("Inputs reset; defaults are not saved.");
    } catch {
      storageAvailable = false;
      setStatus("Inputs reset for this visit, but saved data could not be cleared.", true);
    }
  });

  printButton.addEventListener("click", () => window.print());
  window.addEventListener("beforeprint", () =>
    document.body.classList.add("shopping-list-printing"),
  );
  window.addEventListener("afterprint", () =>
    document.body.classList.remove("shopping-list-printing"),
  );
})();
