+++
title = "Shopping list"
description = "Items to acquire, maintain, replenish, and rotate."
+++

This is a starter inventory, not a prescribed quantity list. Tailor it to
household needs, local conditions, available storage, and official guidance.
For each item, record its quantity, storage location, related process, and
purchase, inspection, expiry, or replacement date. Keep sensitive household
inventory and storage details private. Plan supplies to support the household
for at least 72 hours if essential services are disrupted, following local
guidance. See the [digital disruption checklist source](@/bibliography.md#digital-disruption-checklist).
Use the [kit-building process](@/guides/processes/before-collapse/building-emergency-kits.md)
to pack and maintain kits using the items below.

## Durable equipment

Buy once when suitable, then inspect, maintain, and replace when needed.

- [ ] **Tools and repair supplies:** suitable hand tools, work gloves, and
  common repair materials. Quantity / location / next check: ___.
- [ ] **Cooking equipment:** suitable cookware and utensils; any stove or
  other appliance must be appropriate for its intended setting and safely
  operated. Equipment / instructions / next check: ___.
- [ ] **Communications:** a portable radio with FM reception and a way to
  power it; consider other locally useful reception options. Model / power
  needs / next test: ___.
- [ ] **Energy:** compatible solar charging or power equipment and any
  required storage. Model / instructions / next check: ___.
- [ ] **Illumination:** suitable lights such as flashlights, headlamps, or
  lanterns. Quantity / compatible power / next test: ___.
- [ ] **Storage and organization:** appropriate containers and labels for
  supplies. Quantity / location / next check: ___.
- [ ] **Offline records:** printed contacts, local maps, medical details,
  insurance and financial records, utility, and service-provider information
  in a secure, accessible folder. Review date: ___.
- [ ] **Offline backup storage:** an external drive suitable for an encrypted
  backup of important files. Test restoration and keep the drive offline when
  not in use. Next test: ___.
- [ ] **Account-management tool:** a password manager and a recovery plan for
  important household accounts. Setup / review date: ___.

## Consumables and scheduled replacements

Replenish as used and rotate or replace according to labels, professional
advice, and local guidance.

- [ ] **Food:** familiar, shelf-stable foods suited to household dietary needs.
  Quantity / use-by dates / rotation date: ___.
- [ ] **Water and storage:** potable water and containers appropriate to local
  recommendations. [Catalan Civil Protection](@/bibliography.md#catalan-emergency-kit)
  specifies at least 1.5 litres per person per day; calculate and review the
  household quantity against local guidance. Storage check: ___.
- [ ] **Cooking materials:** compatible fuel and other consumables where
  appropriate and legal. Storage instructions / quantity / review date: ___.
- [ ] **Batteries and charging accessories:** sizes and types compatible with
  radios, lights, and other equipment. Quantity / test or replacement date: ___.
- [ ] **First aid and health supplies:** a suitable first-aid kit, replacement
  components, prescribed medicines, and household-specific support items.
  Review medication needs with qualified professionals; track expiry dates
  and assistive-device batteries: ___.
- [ ] **Pet supplies:** suitable carrier or restraint, food and water bowls,
  medicines, identification and veterinary records, and hygiene supplies.
  Check after use and when the pet's needs change: ___.
- [ ] **Vehicle kit items:** locally required warning equipment, high-visibility
  clothing, and seasonal equipment appropriate for expected routes. Check
  current legal requirements and inspect with the vehicle kit: ___.
- [ ] **Daily sanitation:** hygiene, cleaning, menstrual-care, and waste
  supplies suited to household needs. Quantity / replenishment date: ___.
- [ ] **Money and trade goods:** maintain more than one payment option and a
  small amount of emergency cash in small bills. Consider lawful, practical
  goods if barter is relevant locally. Keep holdings and storage details
  private; review date: ___.
- [ ] **Other household-specific supplies:** ___.

## Emergency-kit contents

Select and size these items for home, evacuation, vehicle, pet, and individual
kits as appropriate. The calculator below can help estimate food and water
quantities; follow local guidance and household-specific advice. For each
selected item, record quantity / kit / storage location / next review: ___.

### Household kit

- [ ] Drinking water and long-lasting food that can be eaten without cooking.
- [ ] First-aid supplies and essential medicines; agree any reserve and
  storage plan with a healthcare professional, and track expiry dates.
- [ ] Flashlight or headlamp, spare batteries, and a battery-powered or
  hand-crank radio.
- [ ] Identity, health, and insurance documents in a waterproof pouch.
- [ ] Cash and a payment card.
- [ ] Mobile phone charger and, if suitable, a charged external battery.
- [ ] Personal support items such as glasses, mobility aids, hearing aids and
  batteries, respiratory equipment, or dentures.

### Evacuation kit

- [ ] Spare clothing and footwear appropriate to the season.
- [ ] Rain protection and personal hygiene supplies.
- [ ] House and vehicle keys.

### Vehicle kit

- [ ] Drinking water and non-perishable, energy-dense food.
- [ ] Blanket or warm clothing.
- [ ] Flashlight, spare batteries, and a multipurpose tool kit.
- [ ] First-aid supplies.
- [ ] Seasonal equipment such as tire chains and a snow shovel or brush when
  appropriate for the route.
- [ ] High-visibility clothing and the emergency warning device required by
  current local law. Check current requirements before travel.

### Pets and individual needs

- [ ] Pet food, water, bowls, required medicines, veterinary records, proof of
  identification or ownership, a current photo, carrier, leash or restraint,
  and comfort and hygiene items.
- [ ] Current pet microchip and contact details, a backup evacuation helper,
  pet-friendly places to stay, and a veterinary contact at the destination.
- [ ] Child-specific supplies such as nappies or infant food; consider an
  identification bracelet for children who could become separated.
- [ ] Assistive devices and personal essentials for older adults or people
  with disabilities. Check whether separate home and vehicle kits are useful.

<section class="shopping-calculator" aria-labelledby="shopping-calculator-title">
  <h2 id="shopping-calculator-title">Calculate household quantities</h2>
  <p>
    Set the household size and planning duration, then adjust the daily rates to
    suit your household. The calculator runs in this browser; saved inputs are
    stored only in this browser profile.
  </p>
  <div class="shopping-calculator__controls">
    <div class="shopping-calculator__household">
      <label>
        People in household
        <input id="shopping-people" type="number" min="1" step="1" value="1" required>
      </label>
      <label>
        Days of supplies
        <input id="shopping-days" type="number" min="1" step="1" value="3" required>
      </label>
    </div>
    <h3>Daily quantity per person</h3>
    <div class="shopping-calculator__table-wrap">
      <table class="shopping-calculator__rates">
        <thead>
          <tr>
            <th scope="col">Supply</th>
            <th scope="col">Amount</th>
            <th scope="col">Unit</th>
            <th scope="col"><span class="visually-hidden">Remove</span></th>
          </tr>
        </thead>
        <tbody id="shopping-rates">
          <tr>
            <th scope="row"><label for="shopping-water-amount">Potable water</label></th>
            <td><input id="shopping-water-amount" data-rate="water" type="number" min="0" step="any" value="1.5" required></td>
            <td><input id="shopping-water-unit" data-unit="water" type="text" maxlength="24" value="liters" required></td>
            <td></td>
          </tr>
          <tr>
            <th scope="row"><label for="shopping-food-amount">Food</label></th>
            <td><input id="shopping-food-amount" data-rate="food" type="number" min="0" step="any" value="3" required></td>
            <td><input id="shopping-food-unit" data-unit="food" type="text" maxlength="24" value="servings" required></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="shopping-calculator__actions">
      <button id="shopping-add-item" type="button">Add a supply</button>
      <button id="shopping-reset" type="button">Reset inputs</button>
    </div>
    <p class="shopping-calculator__note">
      Water starts at 1.5 liters per person per day, as noted in the guidance
      above. Food starts at three servings per person per day. These are editable
      planning rates, not a complete nutrition or medical recommendation. Set
      personal health and medication needs with qualified professionals.
    </p>
    <p id="shopping-storage-status" class="shopping-calculator__status" role="status">
      Saving inputs in this browser.
    </p>
  </div>
  <div class="shopping-calculator__results" aria-live="polite">
    <p id="shopping-summary"></p>
    <div class="shopping-calculator__table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Supply</th>
            <th scope="col">Daily rate per person</th>
            <th scope="col">Household total</th>
            <th scope="col">Calculation</th>
          </tr>
        </thead>
        <tbody id="shopping-results"></tbody>
      </table>
    </div>
    <p class="shopping-calculator__note">
      Totals use the displayed daily rate multiplied by the number of people
      and days. Review rates for household needs, local recommendations,
      existing supplies, storage limits, and product packaging. Avoid entering
      sensitive medical or household information.
    </p>
    <div class="shopping-calculator__actions">
      <button id="shopping-print" type="button">Print shopping list</button>
    </div>
  </div>
</section>

## Link items to processes

Record which process uses each item. For example, communications and
illumination equipment should be included in the before-collapse
[dress rehearsal](@/guides/processes/before-collapse/dress-rehearsal.md) and
[kit-building process](@/guides/processes/before-collapse/building-emergency-kits.md),
and recurring checks belong on the [calendar](@/guides/calendar-and-maintenance.md).

Never use cooking or heating equipment outside its approved setting. Follow
manufacturer instructions and local fire-safety guidance.
