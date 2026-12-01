/* Shared domain model. Plain scripts keep the application usable on file://. */
"use strict";
const Ulesh = (() => {
  const KEY = "ulesh.prototype.v1";
  const DONOR = "Juniper Kitchen";
  const CHARITY = "Common Table Collective";
  const categories = ["Bakery", "Produce", "Prepared meals", "Pantry"];
  const districts = ["Almaly", "Bostandyk", "Medeu", "Auezov"];
  const units = ["portions", "pieces", "loaves", "kg", "packs"];
  const statuses = ["Available", "Requested", "Approved", "Completed", "Cancelled", "Expired"];
  const HOUR = 3600000;
  const text = value => String(value ?? "").trim();
  const donors = {juniper: DONOR, fieldstone: "Fieldstone Bakery", orchard: "Orchard Café"};
  const active = d => d.requests.find(r => ["Pending", "Approved"].includes(r.status));
  const unknown = value => /\b(unknown|unspecified|unsure|unconfirmed|tbd|n\/?a|not known|not provided)\b/i.test(text(value));
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  function localTime(time) {
    return new Date(time + 5 * HOUR).toISOString().slice(0, 16);
  }
  function parseTime(value) {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return NaN;
    const time = Date.parse(value + ":00+05:00");
    return Number.isFinite(time) && localTime(time) === value ? time : NaN;
  }
  function seed(now = Date.now()) {
    const foods = [
      ["Country sourdough", "Bakery", 12, "loaves", "Almaly", "Wheat (gluten)", "Keep dry at room temperature", "Available", "A slow-fermented country loaf with a golden crust. Packed in individual paper bags."],
      ["Garden vegetable box", "Produce", 8, "kg", "Bostandyk", "None declared", "Keep chilled at 2–5 °C", "Available", "Mixed seasonal vegetables, sorted and packed into clean produce boxes."],
      ["Red lentil soup", "Prepared meals", 16, "portions", "Medeu", "Celery", "Keep refrigerated at 0–4 °C", "Available", "Cooked red lentils and root vegetables in sealed, labelled containers."],
      ["Morning bread rolls", "Bakery", 18, "pieces", "Almaly", "Unknown", "Store in a cool, dry place", "Requested", "Freshly baked rolls. The donor needs to check the ingredient sheet before handover."],
      ["Seasonal harvest box", "Produce", 6, "kg", "Auezov", "None declared", "Keep chilled at 2–5 °C", "Approved", "Sorted vegetables in stackable collection boxes."],
      ["Oat breakfast packs", "Pantry", 10, "packs", "Medeu", "Oats (gluten)", "Store sealed in a dry place", "Completed", "Individually sealed oat packs."],
      ["Lentil lunch bowls", "Prepared meals", 6, "portions", "Almaly", "Celery", "Keep refrigerated at 0–4 °C", "Expired", "An example of a listing whose collection window has closed."]
    ];
    return {version: 1, donations: foods.map(([name, category, quantity, unit, district, allergens, storage, status, description], i) => {
      const closed = status === "Completed" || status === "Expired";
      const start = now - (closed ? 25 : 1) * HOUR;
      const end = now + (closed ? -18 : 3 + i) * HOUR;
      const published = start - 2 * HOUR;
      const events = [{label: "Published", at: published}];
      const requests = [];
      if (["Requested", "Approved", "Completed"].includes(status)) {
        const requested = published + HOUR / 4;
        requests.push({id: uid(), charity: CHARITY, at: requested, status: status === "Requested" ? "Pending" : status});
        events.push({label: "Requested", at: requested});
        if (status !== "Requested") events.push({label: "Approved", at: requested + HOUR / 4});
      }
      let handover = null, receipt = null;
      if (status === "Completed") {
        handover = start + HOUR;
        receipt = handover + HOUR / 4;
        events.push({label: "Handed over", at: handover}, {label: "Receipt confirmed", at: receipt});
      }
      if (status === "Expired") events.push({label: "Collection expired", at: end});
      return {id: "demo-" + (i+1), name, category, quantity, unit, district, allergens, storage,
        status, description, donor: i === 0 ? "Fieldstone Bakery" : i === 1 ? "Orchard Café" : DONOR,
        pickup: ["Fieldstone counter", "Orchard collection room", "Juniper pickup counter"][Math.min(i, 2)],
        start, end, useBy: end + 6 * HOUR, requests, events, handover, receipt};
    })};
  }

  // Storage access itself can throw on a restricted file origin.
  let persistent = true;
  let data = seed();
  function decode(raw) {
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 1 || !Array.isArray(parsed.donations)) return null;
    const valid = parsed.donations.every(d => d && typeof d.id === "string" && typeof d.name === "string" &&
      categories.includes(d.category) && statuses.includes(d.status) &&
      [d.start, d.end, d.useBy].every(v => Number.isFinite(v) && Math.abs(v) < 8.64e15) &&
      Array.isArray(d.requests) && d.requests.every(r => r && typeof r.status === "string" && Number.isFinite(r.at)) &&
      Array.isArray(d.events) && d.events.every(e => e && typeof e.label === "string" && Number.isFinite(e.at)));
    return valid ? parsed : null;
  }
  function save() {
    if (persistent) {
      try { localStorage.setItem(KEY, JSON.stringify(data)); }
      catch { persistent = false; }
    }
  }
  function sync() {
    if (!persistent) return;
    let raw;
    try { raw = localStorage.getItem(KEY); } catch { persistent = false; return; }
    if (raw) {
      try { const loaded = decode(raw); if (loaded) { data = loaded; return; } } catch { /* Restore unreadable demo data. */ }
    }
    save();
  }
  sync();
  function refresh(now = Date.now()) {
    sync();
    let changed = false;
    for (const d of data.donations) {
      if (["Available", "Requested", "Approved"].includes(d.status) && !d.handover && now >= Math.min(d.end, d.useBy)) {
        const r = active(d);
        if (r) r.status = "Expired";
        d.status = "Expired";
        d.events.push({label:"Collection expired", at: Math.min(d.end, d.useBy)});
        changed = true;
      }
    }
    if (changed) save();
    return changed;
  }
  function validate(input, now = Date.now()) {
    const errors = {};
    const required = {name: "Enter a food name.", pickup: "Enter a fictional collection point.",
      allergens: "List allergens or choose Unknown.", storage: "Describe the required storage conditions."};
    for (const [key, message] of Object.entries(required)) if (!text(input[key])) errors[key] = message;
    for (const [key, max] of Object.entries({name:80,pickup:140,allergens:180,storage:180,description:800})) {
      if (text(input[key]).length > max) errors[key] = "Use " + max + " characters or fewer.";
    }
    if (!categories.includes(input.category)) errors.category = "Choose a food category.";
    if (!districts.includes(input.district)) errors.district = "Choose a district.";
    if (!units.includes(input.unit)) errors.unit = "Choose a unit.";
    if (!Number.isFinite(Number(input.quantity)) || Number(input.quantity) <= 0) errors.quantity = "Enter a quantity greater than zero.";
    const start = parseTime(input.start), end = parseTime(input.end), useBy = parseTime(input.useBy);
    if (!Number.isFinite(start)) errors.start = "Enter a valid pickup start.";
    if (!Number.isFinite(end) || end <= now) errors.end = "Pickup must end in the future.";
    if (start >= end) errors.end = "Pickup must end after it starts.";
    if (!Number.isFinite(useBy) || useBy <= now) errors.useBy = "Use-by time must be in the future.";
    if (end > useBy) errors.end = "Pickup must end by the use-by time.";
    return errors;
  }
  function publish(input, actor, now = Date.now()) {
    refresh(now);
    if (actor.role !== "donor" || !Object.values(donors).includes(actor.org)) throw Error("Switch to the donor workspace to publish.");
    const errors = validate(input, now);
    if (Object.keys(errors).length) throw Object.assign(Error("Check the highlighted fields."), {fields: errors});
    const d = {id: uid(), donor: actor.org, status:"Available", requests:[], events:[{label:"Published", at:now}],
      handover:null, receipt:null, quantity:Number(input.quantity)};
    for (const key of ["name","category","unit","district","pickup","allergens","storage","description"]) d[key] = text(input[key]);
    for (const key of ["start","end","useBy"]) d[key] = parseTime(input[key]);
    data.donations.unshift(d);
    save();
    return d.id;
  }
  function actions(d, actor, now = Date.now()) {
    const r = active(d);
    if (actor.role === "charity" && actor.org === CHARITY) {
      if (d.status === "Available" && !r && now < Math.min(d.end, d.useBy)) return ["request"];
      if (r?.charity !== CHARITY) return [];
      if (d.status === "Requested") return ["withdraw"];
      if (d.status === "Approved" && d.handover && !unknown(d.allergens)) return ["receive"];
      return [];
    }
    if (actor.role !== "donor" || !Object.values(donors).includes(actor.org) || d.donor !== actor.org || d.handover || !["Available","Requested","Approved"].includes(d.status)) return [];
    const allowed = [];
    if (unknown(d.allergens)) allowed.push("clarify");
    if (d.status === "Requested" && r) allowed.push("approve", "reject");
    if (d.status === "Approved" && r && !unknown(d.allergens) && now >= d.start && now < Math.min(d.end,d.useBy)) allowed.push("handover");
    return [...allowed, "cancel"];
  }
  function transition(id, action, actor, detail = "", now = Date.now()) {
    refresh(now);
    const d = data.donations.find(item => item.id === id);
    if (!d || !actions(d, actor, now).includes(action)) throw Error("This action is unavailable. Check the current status and role.");
    const r = active(d);
    let label;
    switch (action) {
      case "request":
        d.requests.push({id:uid(), charity:CHARITY, status:"Pending", at:now});
        d.status = "Requested"; label = "Requested"; break;
      case "approve":
        r.status = "Approved"; d.status = "Approved"; label = "Approved"; break;
      case "withdraw": case "reject":
        r.status = action === "withdraw" ? "Withdrawn" : "Rejected";
        d.status = "Available"; label = "Request " + r.status.toLowerCase(); break;
      case "cancel":
        if (r) r.status = "Cancelled";
        d.status = "Cancelled"; label = "Listing cancelled"; break;
      case "clarify":
        if (!text(detail) || unknown(detail) || text(detail).length > 180) throw Error("Enter clarified allergen information, up to 180 characters.");
        d.allergens = text(detail); label = "Allergens clarified"; break;
      case "handover":
        d.handover = now; label = "Handed over"; break;
      case "receive":
        d.receipt = now; r.status = "Completed"; d.status = "Completed"; label = "Receipt confirmed"; break;
    }
    d.events.push({label, at:now});
    save();
    return d;
  }
  function reset() { data = seed(); save(); }
  return {KEY, DONOR, CHARITY, donors, categories, districts, units, statuses, localTime, parseTime, unknown,
    active, validate, actions, publish, transition, reset, refresh,
    get donations() {return data.donations;}, get persistent() {return persistent;}};
})();
