/*
 * mcz-maestro-card — Lovelace card for the MCZ Maestro (legacy app) integration.
 * Vanilla web component, no external dependency. Served by the integration.
 */
const CARD_VERSION = "0.2.1";
const DOMAIN = "mcz_maestro";
const SCALE_MIN = 10;
const SCALE_MAX = 30;
const SETPOINT_DEBOUNCE_MS = 1000;
const BUSY_TIMEOUT_MS = 10000;

const I18N = {
  fr: {
    setpoint: "Consigne",
    manual_setpoint: "Inactive en Manuel",
    power: "Puissance",
    power_auto: "Réglée par le poêle",
    fan: "Ventilation",
    auto: "Auto",
    dynamic: "Dynamic",
    manual: "Manuel",
    eco: "Éco Stop",
    chrono: "Chrono",
    silent: "Silence",
    info: "Infos",
    fumes: "Fumées",
    auger: "Vis sans fin",
    fumes_fan: "Extracteur",
    active: "Active",
    board: "Carte mère",
    service: "Avant entretien",
    total: "Fonctionnement",
    ignitions: "Allumages",
    reset: "Réinitialiser",
    unavailable: "Poêle injoignable",
    cloud_down: "Cloud MCZ déconnecté",
    turn_on: "Allumer le poêle",
    turn_off: "Éteindre le poêle",
    lower: "Baisser la consigne",
    raise: "Monter la consigne",
    pick_entity: "Choisis l'entité climate du poêle MCZ Maestro.",
    missing: "Entité introuvable",
    stove: "Poêle",
    editor_entity: "Poêle (entité climate)",
    editor_name: "Nom affiché",
    card_description: "Poêle à granulés MCZ Maestro (cloud, ancienne appli)",
    confirm_manual: "Passer en Manuel ? Le poêle chauffera sans suivre la température.",
    confirm_eco_off: "Couper Eco Stop ? Le poêle ne s'arrêtera plus une fois la consigne atteinte.",
    confirm: "Confirmer",
    cancel: "Annuler",
    revert_dynamic: "Retour en Dynamic à {time}",
    revert_eco: "Eco Stop réactivé à {time}",
  },
  en: {
    setpoint: "Setpoint",
    manual_setpoint: "Unused in Manual",
    power: "Power",
    power_auto: "Set by the stove",
    fan: "Fan",
    auto: "Auto",
    dynamic: "Dynamic",
    manual: "Manual",
    eco: "Eco Stop",
    chrono: "Chrono",
    silent: "Silent",
    info: "Details",
    fumes: "Flue gas",
    auger: "Auger",
    fumes_fan: "Flue fan",
    active: "Active",
    board: "Board",
    service: "Before service",
    total: "Operating time",
    ignitions: "Ignitions",
    reset: "Reset",
    unavailable: "Stove unreachable",
    cloud_down: "MCZ cloud disconnected",
    turn_on: "Turn the stove on",
    turn_off: "Turn the stove off",
    lower: "Lower setpoint",
    raise: "Raise setpoint",
    pick_entity: "Pick the MCZ Maestro stove climate entity.",
    missing: "Entity not found",
    stove: "Stove",
    editor_entity: "Stove (climate entity)",
    editor_name: "Display name",
    card_description: "MCZ Maestro pellet stove (cloud, legacy app)",
    confirm_manual: "Switch to Manual? The stove will heat without following the temperature.",
    confirm_eco_off: "Turn Eco Stop off? The stove will no longer stop once the setpoint is reached.",
    confirm: "Confirm",
    cancel: "Cancel",
    revert_dynamic: "Back to Dynamic at {time}",
    revert_eco: "Eco Stop back on at {time}",
  },
  it: {
    setpoint: "Temperatura",
    manual_setpoint: "Inattiva in Manuale",
    power: "Potenza",
    power_auto: "Gestita dalla stufa",
    fan: "Ventilazione",
    auto: "Auto",
    dynamic: "Dynamic",
    manual: "Manuale",
    eco: "Eco Stop",
    chrono: "Chrono",
    silent: "Silenzioso",
    info: "Dettagli",
    fumes: "Fumi",
    auger: "Coclea",
    fumes_fan: "Estrattore",
    active: "Active",
    board: "Scheda",
    service: "Alla manutenzione",
    total: "Funzionamento",
    ignitions: "Accensioni",
    reset: "Reset",
    unavailable: "Stufa non raggiungibile",
    cloud_down: "Cloud MCZ disconnesso",
    turn_on: "Accendi la stufa",
    turn_off: "Spegni la stufa",
    lower: "Abbassa la temperatura",
    raise: "Alza la temperatura",
    pick_entity: "Scegli l'entità climate della stufa MCZ Maestro.",
    missing: "Entità non trovata",
    stove: "Stufa",
    editor_entity: "Stufa (entità climate)",
    editor_name: "Nome visualizzato",
    card_description: "Stufa a pellet MCZ Maestro (cloud, vecchia app)",
    confirm_manual: "Passare a Manuale? La stufa scalderà senza seguire la temperatura.",
    confirm_eco_off: "Disattivare Eco Stop? La stufa non si fermerà più al raggiungimento della temperatura.",
    confirm: "Conferma",
    cancel: "Annulla",
    revert_dynamic: "Ritorno a Dynamic alle {time}",
    revert_eco: "Eco Stop riattivato alle {time}",
  },
  de: {
    setpoint: "Soll",
    manual_setpoint: "Inaktiv (Manuell)",
    power: "Leistung",
    power_auto: "Vom Ofen geregelt",
    fan: "Gebläse",
    auto: "Auto",
    dynamic: "Dynamic",
    manual: "Manuell",
    eco: "Eco Stop",
    chrono: "Chrono",
    silent: "Leise",
    info: "Details",
    fumes: "Abgas",
    auger: "Förderschnecke",
    fumes_fan: "Abgasgebläse",
    active: "Active",
    board: "Platine",
    service: "Bis zur Wartung",
    total: "Betriebszeit",
    ignitions: "Zündungen",
    reset: "Zurücksetzen",
    unavailable: "Ofen nicht erreichbar",
    cloud_down: "MCZ-Cloud getrennt",
    turn_on: "Ofen einschalten",
    turn_off: "Ofen ausschalten",
    lower: "Solltemperatur senken",
    raise: "Solltemperatur erhöhen",
    pick_entity: "Wähle die Climate-Entität des MCZ-Maestro-Ofens.",
    missing: "Entität nicht gefunden",
    stove: "Ofen",
    editor_entity: "Ofen (Climate-Entität)",
    editor_name: "Anzeigename",
    card_description: "MCZ-Maestro-Pelletofen (Cloud, alte App)",
    confirm_manual: "Auf Manuell umschalten? Der Ofen heizt dann ohne Temperaturregelung.",
    confirm_eco_off: "Eco Stop ausschalten? Der Ofen schaltet bei erreichter Solltemperatur nicht mehr ab.",
    confirm: "Bestätigen",
    cancel: "Abbrechen",
    revert_dynamic: "Zurück zu Dynamic um {time}",
    revert_eco: "Eco Stop wieder an um {time}",
  },
};

/* Small original line icons (24×24, stroke = currentColor). */
const ICONS = {
  power:
    '<path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/>',
  flame:
    '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.2-5.2 3.6-7.4.5 1.8 1.6 2.9 2.6 3.3-.2-2.8 1-5.6 3.3-7.7.1 3.1 1.6 5 3 6.9 1 1.4 1.5 3 1.5 4.9C19.5 18.4 16 21 12 21Z"/><path d="M12 21c-1.7 0-3-1.2-3-2.9 0-1.6 1.2-2.6 2-3.8.8 1.5 3.9 2.3 3.9 4 0 1.6-1.2 2.7-2.9 2.7Z"/>',
  auto:
    '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.2-5.2 3.6-7.4.5 1.8 1.6 2.9 2.6 3.3-.2-2.8 1-5.6 3.3-7.7.1 3.1 1.6 5 3 6.9 1 1.4 1.5 3 1.5 4.9C19.5 18.4 16 21 12 21Z"/><path d="m9.6 18.2 2.4-6 2.4 6"/><path d="M10.4 16.2h3.2"/>',
  hand:
    '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5v-6a1.5 1.5 0 0 1 3 0v6"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v7.5"/><path d="M8 11.5 6.6 10a1.6 1.6 0 0 0-2.4 2.1L8 17.2c1.3 1.9 3 3.3 5.6 3.3 3.4 0 5.4-2.6 5.4-6V9.8a1.5 1.5 0 0 0-3 0"/>',
  fan:
    '<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.6-3.1.6-6.4 3.2-6.4 2 0 2.6 2.3 1.2 3.9-1.2 1.4-2.8 2-4.4 2.5"/><path d="M13.4 12.8c2.4 2 3.6 5.3 1.4 6.6-1.7 1-3.4-.7-3-2.8.3-1.8 1.4-3.1 1.6-3.8"/><path d="M10.6 12.8c-3 1.1-6.4.5-6.4-2.1 0-2 2.3-2.5 3.8-1.3 1.4 1.2 2.1 2.8 2.6 3.4"/>',
  leaf:
    '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-12 14"/><path d="M5 19c3-4 6-6.5 9-8"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mute:
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 4.5 5"/><path d="m20.5 9.5-4.5 5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
  alert:
    '<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.2"/><path d="M12 17.1v.1"/>',
  cloud_off:
    '<path d="M7.5 18.5H17a3.5 3.5 0 0 0 .9-6.9A5.5 5.5 0 0 0 7.6 10 4.3 4.3 0 0 0 7.5 18.5Z"/><path d="m4 4 16 16"/>',
  minus: '<path d="M6 12h12"/>',
  plus: '<path d="M6 12h12"/><path d="M12 6v12"/>',
};

/* Integration icon (flame + cloud), embedded so the card needs no extra file.
   Colour when the stove runs, greyed when it is off. */
const EMBLEM = `<img class="emblem" alt="" src="data:image/png;base64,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">`;

/* Text in Home Assistant's language (user profile), English when not translated. */
const languageOf = (hass) =>
  (hass?.locale?.language || hass?.language || document.documentElement.lang || navigator.language || "en")
    .slice(0, 2)
    .toLowerCase();
const translate = (lang, key) => (I18N[lang] || I18N.en)[key] ?? I18N.en[key] ?? key;

const icon = (name, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* Keys are `${domain}.${translation_key}` of the stove's entities. */
const SIBLINGS = [
  "sensor.state",
  "sensor.alarm",
  "sensor.fumes_temp",
  "sensor.auger_rpm",
  "sensor.fumes_fan_rpm",
  "sensor.active_live",
  "sensor.board_temp",
  "sensor.hours_to_service",
  "sensor.total_hours",
  "sensor.ignitions",
  "sensor.power",
  "binary_sensor.alarm",
  "binary_sensor.heating",
  "binary_sensor.cloud",
  "select.power_level",
  "fan.room_fan",
  "switch.eco",
  "switch.chrono",
  "switch.silent",
  "button.reset_alarm",
];

const INFO_TILES = [
  ["sensor.fumes_temp", "fumes"],
  ["sensor.auger_rpm", "auger"],
  ["sensor.fumes_fan_rpm", "fumes_fan"],
  ["sensor.active_live", "active"],
  ["sensor.board_temp", "board"],
  ["sensor.hours_to_service", "service"],
  ["sensor.total_hours", "total"],
  ["sensor.ignitions", "ignitions"],
];

const STYLE = `
:host { display: block; }
ha-card, .card {
  --_heat-1: var(--mcz-heat-start, #ffb547);
  --_heat-2: var(--mcz-heat-end, #ef4d2f);
  --_accent: var(--mcz-accent, var(--primary-color, #c9396d));
  --_text: var(--primary-text-color, #e7edf3);
  --_muted: var(--secondary-text-color, #8a9bb0);
  --_surface: color-mix(in srgb, var(--_text) 6%, transparent);
  --_surface-2: color-mix(in srgb, var(--_text) 10%, transparent);
  --_line: color-mix(in srgb, var(--_text) 12%, transparent);
  --_danger: var(--error-color, #e5484d);
  --_radius: var(--ha-card-border-radius, 18px);
  display: block;
  container-type: inline-size;
  padding: 18px;
  color: var(--_text);
  font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif));
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
button:focus-visible { outline: 2px solid var(--_accent); outline-offset: 2px; }
button[disabled] { cursor: default; }
.ic { width: 20px; height: 20px; flex: none; display: block; }

.head { display: flex; align-items: center; gap: 12px; }
.badge { width: 42px; height: 42px; flex: none; }
.emblem { width: 100%; height: 100%; display: block; transition: filter .3s, opacity .3s; filter: grayscale(1); opacity: .55; }
.on .emblem { filter: none; opacity: 1; }
.heating .badge { animation: glow 2.4s ease-in-out infinite; }
.titles { min-width: 0; flex: 1; }
.name { font-size: 16px; font-weight: 600; letter-spacing: .01em; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sub { font-size: 13px; color: var(--_muted); line-height: 1.3; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pwr { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: var(--_surface); color: var(--_muted); transition: background .25s, color .25s, transform .15s; flex: none; }
.pwr .ic { width: 22px; height: 22px; }
.pwr:active { transform: scale(.94); }
.on .pwr { background: var(--_accent); color: #fff; box-shadow: 0 6px 18px -8px var(--_accent); }

.banner { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 10px 10px 10px 12px; border-radius: 14px; font-size: 13.5px; line-height: 1.35; }
.banner.alarm { background: color-mix(in srgb, var(--_danger) 16%, transparent); color: var(--_danger); }
.banner.warn { background: var(--_surface); color: var(--_muted); }
.banner .txt { flex: 1; min-width: 0; font-weight: 500; }
.banner button { padding: 8px 12px; border-radius: 10px; background: var(--_danger); color: #fff; font-weight: 600; font-size: 13px; }

.body { display: grid; gap: 16px; margin-top: 8px; }
.dial { position: relative; width: min(100%, 264px); aspect-ratio: 1; margin: 0 auto -22px; }
.dial svg { width: 100%; height: 100%; display: block; overflow: visible; }
.track { stroke: var(--_surface-2); }
.value { transition: stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1); }
.knob { fill: var(--_text); stroke: var(--ha-card-background, var(--card-background-color, #1e2d3d)); stroke-width: 4; transition: cx .4s, cy .4s; }
.heating .value { filter: drop-shadow(0 0 6px color-mix(in srgb, var(--_heat-2) 55%, transparent)); }
.center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding-top: 6px; }
.label { font-size: 12px; text-transform: uppercase; letter-spacing: .12em; color: var(--_muted); }
.temp { font-size: 60px; font-weight: 300; line-height: 1; letter-spacing: -.03em; margin: 6px 0 10px; font-variant-numeric: tabular-nums; }
.temp small { font-size: 26px; font-weight: 400; letter-spacing: 0; vertical-align: top; margin-left: 2px; }
.sp { display: flex; align-items: center; gap: 6px; }
.sp button { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--_surface); }
.sp button:active { background: var(--_surface-2); }
.sp .v { min-width: 72px; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
.sp .v span { display: block; font-size: 11px; font-weight: 500; color: var(--_muted); letter-spacing: .04em; }
.sp.off { opacity: .55; }
.sp.off button { visibility: hidden; }
.pending .v { color: var(--_accent); }
.offline .dial, .offline .ctl { opacity: .35; pointer-events: none; filter: grayscale(1); }

.ctl { display: grid; gap: 14px; align-content: start; }
.seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; border-radius: 14px; background: var(--_surface); }
.seg button { display: flex; align-items: center; justify-content: center; gap: 8px; height: 40px; border-radius: 11px; font-size: 14px; font-weight: 500; color: var(--_muted); transition: background .2s, color .2s; }
.seg button[aria-pressed="true"] { background: var(--ha-card-background, var(--card-background-color, #1e2d3d)); color: var(--_text); box-shadow: 0 1px 2px rgba(0,0,0,.18), 0 2px 10px -4px rgba(0,0,0,.25); }
.row-h { display: flex; align-items: baseline; justify-content: space-between; margin: 0 2px 8px; }
.row-h b { font-size: 13px; font-weight: 600; }
.row-h span { font-size: 12px; color: var(--_muted); }
.bars { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; align-items: end; height: 46px; }
.bars button { border-radius: 8px; background: var(--_surface-2); transition: background .25s; height: 100%; }
.bars button:nth-child(1) { height: 36%; } .bars button:nth-child(2) { height: 52%; } .bars button:nth-child(3) { height: 68%; } .bars button:nth-child(4) { height: 84%; }
.bars button.lit { background: linear-gradient(180deg, var(--_heat-1), var(--_heat-2)); }
.bars.ro button { cursor: default; }
.bars.ro button.lit { opacity: .8; }
.fan button { height: 38px; font-variant-numeric: tabular-nums; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px 0 11px; border-radius: 999px; background: var(--_surface); color: var(--_muted); font-size: 13.5px; font-weight: 500; transition: background .2s, color .2s; }
.chip .ic { width: 18px; height: 18px; }
.chip[aria-pressed="true"] { background: color-mix(in srgb, var(--_accent) 18%, transparent); color: var(--_text); }
.chip[aria-pressed="true"] .ic { color: var(--_accent); }
.busy { animation: pulse 1.1s ease-in-out infinite; }
.hint { display: flex; align-items: center; gap: 6px; margin: 8px 2px 0; font-size: 12.5px; color: var(--_muted); }
.hint .ic { width: 16px; height: 16px; color: var(--_accent); }
.confirm { margin-top: 10px; padding: 12px; border-radius: 14px; background: color-mix(in srgb, var(--_accent) 14%, transparent); font-size: 13.5px; line-height: 1.4; }
.confirm .row { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }
.confirm button { height: 38px; padding: 0 16px; border-radius: 10px; font-weight: 600; font-size: 13.5px; }
.confirm .yes { background: var(--_accent); color: #fff; }
.confirm .no { background: var(--_surface-2); }

details { border-top: 1px solid var(--_line); margin-top: 4px; }
summary { list-style: none; display: flex; align-items: center; justify-content: space-between; cursor: pointer; padding: 14px 2px 2px; font-size: 13px; font-weight: 600; color: var(--_muted); }
summary::-webkit-details-marker { display: none; }
summary .ic { width: 18px; height: 18px; transition: transform .2s; }
details[open] summary .ic { transform: rotate(180deg); }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 12px; }
.tile { padding: 10px 12px; border-radius: 12px; background: var(--_surface); min-width: 0; }
.tile span { display: block; font-size: 11.5px; color: var(--_muted); }
.tile b { display: block; font-size: 15px; font-weight: 600; margin-top: 2px; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.msg { padding: 8px 0; color: var(--_muted); font-size: 14px; }

@container (min-width: 560px) {
  .body { grid-template-columns: minmax(220px, 280px) 1fr; align-items: center; gap: 24px; }
  .dial { margin-bottom: 0; }
  .grid { grid-template-columns: repeat(4, 1fr); }
}
@keyframes glow { 0%,100% { filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--_heat-2) 35%, transparent)); } 50% { filter: drop-shadow(0 6px 16px color-mix(in srgb, var(--_heat-2) 60%, transparent)); } }
@keyframes pulse { 50% { opacity: .45; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

class McZMaestroCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._sig = "";
    this._busy = new Map();
    this._pendingSetpoint = null;
    this._timer = null;
    this._infoOpen = false;
    this._confirm = null;
    this._confirmTimer = null;
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("toggle", (ev) => {
      if (ev.target.tagName === "DETAILS") this._infoOpen = ev.target.open;
    }, true);
  }

  static getConfigElement() {
    return document.createElement("mcz-maestro-card-editor");
  }

  static getStubConfig(hass) {
    const entry = Object.values(hass?.entities || {}).find(
      (e) => e.platform === DOMAIN && e.entity_id.startsWith("climate.")
    );
    return { entity: entry ? entry.entity_id : "" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("entity: climate entity of the MCZ Maestro stove");
    this._config = { ...config };
    this._sig = "";
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    this._resolve();
    const sig = this._signature();
    if (sig === this._sig) return;
    if (this._sig) this._busy.clear();
    this._sig = sig;
    this._render();
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  /* ------------------------------------------------------------- helpers */
  _t(key) {
    return translate(languageOf(this._hass), key);
  }

  _resolve() {
    const climateId = this._config.entity;
    const entities = this._hass.entities || {};
    if (this._ids && this._idsFor === climateId && this._entitiesRef === entities) return;
    this._entitiesRef = entities;
    const deviceId = entities[climateId]?.device_id;
    const ids = {};
    if (deviceId) {
      for (const e of Object.values(entities)) {
        if (e.device_id !== deviceId || e.platform !== DOMAIN || !e.translation_key) continue;
        ids[`${e.entity_id.split(".")[0]}.${e.translation_key}`] = e.entity_id;
      }
    }
    this._ids = ids;
    this._idsFor = deviceId ? climateId : null;
  }

  _st(key) {
    const id = key === "climate" ? this._config.entity : this._ids?.[key];
    return id ? this._hass.states[id] : undefined;
  }

  _signature() {
    const parts = [this._config.entity, this._hass.locale?.language];
    for (const key of ["climate", ...SIBLINGS]) {
      const s = this._st(key);
      parts.push(s ? `${s.state}|${s.last_updated}` : "-");
    }
    return parts.join(";");
  }

  _fmt(stateObj) {
    if (!stateObj) return "—";
    if (["unavailable", "unknown"].includes(stateObj.state)) return "—";
    if (typeof this._hass.formatEntityState === "function") return this._hass.formatEntityState(stateObj);
    const unit = stateObj.attributes?.unit_of_measurement;
    return unit ? `${stateObj.state} ${unit}` : stateObj.state;
  }

  _num(value, digits = 1) {
    const lang = this._hass?.locale?.language || this._hass?.language || "en";
    return new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  }

  _call(domain, service, data, busyKey) {
    if (busyKey) {
      this._busy.set(busyKey, Date.now());
      setTimeout(() => {
        if (this._busy.get(busyKey) && Date.now() - this._busy.get(busyKey) >= BUSY_TIMEOUT_MS) {
          this._busy.delete(busyKey);
          this._render();
        }
      }, BUSY_TIMEOUT_MS);
      this._render();
    }
    return this._hass.callService(domain, service, data);
  }

  _ask(kind) {
    this._confirm = kind;
    clearTimeout(this._confirmTimer);
    this._confirmTimer = setTimeout(() => {
      this._confirm = null;
      this._render();
    }, 10000);
    this._render();
  }

  _time(iso) {
    if (!iso) return "";
    const lang = this._hass?.locale?.language || this._hass?.language || "en";
    return new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  }

  _confirmBlock(kind) {
    if (this._confirm !== kind) return "";
    const text = this._t(kind === "manual" ? "confirm_manual" : "confirm_eco_off");
    return `<div class="confirm" role="alertdialog" aria-label="${esc(text)}">${esc(text)}
      <div class="row"><button class="no" data-a="confirm-no">${esc(this._t("cancel"))}</button>
      <button class="yes" data-a="confirm-yes">${esc(this._t("confirm"))}</button></div></div>`;
  }

  _hint(key, iso) {
    if (!iso) return "";
    return `<div class="hint">${icon("shield")}<span>${esc(this._t(key).replace("{time}", this._time(iso)))}</span></div>`;
  }

  _isBusy(key) {
    return this._busy.has(key) ? " busy" : "";
  }

  /* ------------------------------------------------------------- actions */
  _onClick(ev) {
    const el = ev.target.closest("[data-a]");
    if (!el || el.disabled) return;
    const a = el.dataset.a;
    const v = el.dataset.v;
    const climate = this._config.entity;
    switch (a) {
      case "power": {
        const on = this._st("climate")?.state !== "off";
        this._call("climate", on ? "turn_off" : "turn_on", { entity_id: climate }, "power");
        break;
      }
      case "sp": {
        const st = this._st("climate");
        const step = st?.attributes?.target_temp_step || 0.5;
        const min = st?.attributes?.min_temp ?? 5;
        const max = st?.attributes?.max_temp ?? 35;
        const base = this._pendingSetpoint ?? st?.attributes?.temperature ?? 20;
        this._pendingSetpoint = Math.min(max, Math.max(min, Math.round((base + Number(v) * step) * 2) / 2));
        clearTimeout(this._timer);
        this._timer = setTimeout(() => {
          const value = this._pendingSetpoint;
          this._pendingSetpoint = null;
          this._sentSetpoint = { value, at: Date.now() };
          this._call("climate", "set_temperature", { entity_id: climate, temperature: value }, "sp");
        }, SETPOINT_DEBOUNCE_MS);
        this._render();
        break;
      }
      case "mode":
        if (v === "manual" && this._st("climate")?.attributes?.preset_mode !== "manual") {
          this._ask("manual");
          break;
        }
        this._call("climate", "set_preset_mode", { entity_id: climate, preset_mode: v }, "mode");
        break;
      case "level":
        this._call("select", "select_option", { entity_id: this._ids["select.power_level"], option: v }, "level");
        break;
      case "fan": {
        const fan = this._ids["fan.room_fan"];
        if (v === "auto") this._call("fan", "set_preset_mode", { entity_id: fan, preset_mode: "auto" }, "fan");
        else this._call("fan", "set_percentage", { entity_id: fan, percentage: Number(v) * 20 }, "fan");
        break;
      }
      case "toggle":
        if (v === "switch.eco") {
          if (this._st("switch.eco")?.state === "on") this._ask("eco_off");
          else this._call("switch", "turn_on", { entity_id: this._ids[v] }, v);
          break;
        }
        this._call("switch", "toggle", { entity_id: this._ids[v] }, v);
        break;
      case "confirm-yes": {
        const kind = this._confirm;
        this._confirm = null;
        clearTimeout(this._confirmTimer);
        if (kind === "manual") {
          this._call("climate", "set_preset_mode", { entity_id: climate, preset_mode: "manual" }, "mode");
        } else if (kind === "eco_off") {
          this._call("switch", "turn_off", { entity_id: this._ids["switch.eco"] }, "switch.eco");
        }
        break;
      }
      case "confirm-no":
        this._confirm = null;
        clearTimeout(this._confirmTimer);
        this._render();
        break;
      case "reset":
        this._call("button", "press", { entity_id: this._ids["button.reset_alarm"] }, "reset");
        break;
      default:
    }
  }

  /* ------------------------------------------------------------- render */
  _dial(ambient, setpoint, heating) {
    const R = 84;
    const C = 100;
    const START = 135;
    const SWEEP = 270;
    const frac = (t) => Math.min(1, Math.max(0, (t - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)));
    const pt = (deg) => {
      const r = (deg * Math.PI) / 180;
      return [C + R * Math.cos(r), C + R * Math.sin(r)];
    };
    const [x0, y0] = pt(START);
    const [x1, y1] = pt(START + SWEEP);
    const arc = `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 1 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
    const length = (2 * Math.PI * R * SWEEP) / 360;
    const shown = ambient == null ? 0 : frac(ambient);
    const knob = setpoint == null ? "" : (() => {
      const [kx, ky] = pt(START + SWEEP * frac(setpoint));
      return `<circle class="knob" cx="${kx.toFixed(2)}" cy="${ky.toFixed(2)}" r="7"/>`;
    })();
    const stroke = heating ? "url(#mczHeat)" : "var(--_muted)";
    return `
      <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="mczHeat" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="var(--_heat-1)"/>
            <stop offset="1" stop-color="var(--_heat-2)"/>
          </linearGradient>
        </defs>
        <path class="track" d="${arc}" fill="none" stroke-width="12" stroke-linecap="round"/>
        <path class="value" d="${arc}" fill="none" stroke="${stroke}" stroke-width="12" stroke-linecap="round"
          stroke-dasharray="${length.toFixed(2)}" stroke-dashoffset="${(length * (1 - shown)).toFixed(2)}"/>
        ${knob}
      </svg>`;
  }

  _render() {
    if (!this._hass || !this._config) return;
    const climate = this._st("climate");
    const name = this._config.name || climate?.attributes?.friendly_name || this._t("stove");
    if (!climate) {
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card class="card"><div class="msg">${esc(this._t("missing"))} : ${esc(this._config.entity)}</div></ha-card>`;
      return;
    }
    const a = climate.attributes || {};
    const unavailable = climate.state === "unavailable";
    const on = climate.state !== "off" && !unavailable;
    const heating = on && a.hvac_action === "heating";
    const dynamic = a.preset_mode !== "manual";
    const stateObj = this._st("sensor.state");
    const subtitle = unavailable ? this._t("unavailable") : this._fmt(stateObj);
    const alarmOn = this._st("binary_sensor.alarm")?.state === "on";
    const cloud = this._st("binary_sensor.cloud");
    const sent = this._sentSetpoint;
    if (sent && (a.temperature === sent.value || Date.now() - sent.at > BUSY_TIMEOUT_MS)) this._sentSetpoint = null;
    const pending = this._pendingSetpoint != null;
    const setpoint = pending ? this._pendingSetpoint : this._sentSetpoint ? this._sentSetpoint.value : a.temperature;
    const ambient = typeof a.current_temperature === "number" ? a.current_temperature : null;
    const [whole, frac] = ambient == null ? ["—", ""] : this._num(ambient).split(/[.,]/);
    const sep = ambient == null ? "" : this._num(0.5).replace(/[0-9]/g, "");
    const power = Number(this._st("select.power_level")?.state) || Number(this._st("sensor.power")?.state) || 0;
    const fanSt = this._st("fan.room_fan");
    const fanAuto = fanSt?.attributes?.preset_mode === "auto";
    const fanLevel = fanSt?.attributes?.percentage ? Math.round(fanSt.attributes.percentage / 20) : 0;

    let banner = "";
    if (alarmOn) {
      banner = `<div class="banner alarm" role="alert">${icon("alert")}<div class="txt">${esc(this._fmt(this._st("sensor.alarm")))}</div>
        ${this._ids["button.reset_alarm"] ? `<button data-a="reset" class="${this._isBusy("reset")}">${esc(this._t("reset"))}</button>` : ""}</div>`;
    } else if (cloud && cloud.state === "off") {
      banner = `<div class="banner warn">${icon("cloud_off")}<div class="txt">${esc(this._t("cloud_down"))}</div></div>`;
    }

    const chip = (key, ic, label) => {
      const s = this._st(key);
      if (!s) return "";
      return `<button class="chip${this._isBusy(key)}" data-a="toggle" data-v="${key}" aria-pressed="${s.state === "on"}">${icon(ic)}${esc(this._t(label))}</button>`;
    };

    const bars = [1, 2, 3, 4, 5]
      .map((n) => `<button data-a="level" data-v="${n}" class="${on && n <= power ? "lit" : ""}" ${dynamic ? "disabled" : ""}
          aria-label="${esc(this._t("power"))} ${n}" aria-pressed="${n === power}"></button>`)
      .join("");

    const fanButtons = fanSt
      ? `<div><div class="row-h"><b>${esc(this._t("fan"))}</b></div>
          <div class="seg fan${this._isBusy("fan")}">
            <button data-a="fan" data-v="auto" aria-pressed="${fanAuto}">${esc(this._t("auto"))}</button>
            ${[1, 2, 3, 4, 5].map((n) => `<button data-a="fan" data-v="${n}" aria-pressed="${!fanAuto && fanLevel === n}">${n}</button>`).join("")}
          </div></div>`
      : "";

    const tiles = INFO_TILES.map(([key, label]) => {
      const s = this._st(key);
      return s ? `<div class="tile"><span>${esc(this._t(label))}</span><b>${esc(this._fmt(s))}</b></div>` : "";
    }).join("");

    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
      <ha-card class="card ${on ? "on" : ""} ${heating ? "heating" : ""} ${unavailable ? "offline" : ""} ${pending ? "pending" : ""}">
        <div class="head">
          <div class="badge">${EMBLEM}</div>
          <div class="titles"><div class="name">${esc(name)}</div><div class="sub">${esc(subtitle)}</div></div>
          <button class="pwr${this._isBusy("power")}" data-a="power" ${unavailable ? "disabled" : ""}
            aria-label="${esc(this._t(on ? "turn_off" : "turn_on"))}" aria-pressed="${on}">${icon("power")}</button>
        </div>
        ${banner}
        <div class="body">
          <div class="dial">
            ${this._dial(ambient, setpoint, heating)}
            <div class="center">
              <div class="label">${esc(dynamic ? this._t("dynamic") : this._t("manual"))}</div>
              <div class="temp">${esc(whole)}<small>${frac ? esc(sep + frac) : ""}°</small></div>
              <div class="sp ${dynamic ? "" : "off"}${this._isBusy("sp")}">
                <button data-a="sp" data-v="-1" aria-label="${esc(this._t("lower"))}" ${dynamic ? "" : "disabled"}>${icon("minus")}</button>
                <div class="v">${setpoint == null ? "—" : `${esc(this._num(setpoint))}°`}<span>${esc(dynamic ? this._t("setpoint") : this._t("manual_setpoint"))}</span></div>
                <button data-a="sp" data-v="1" aria-label="${esc(this._t("raise"))}" ${dynamic ? "" : "disabled"}>${icon("plus")}</button>
              </div>
            </div>
          </div>
          <div class="ctl">
            <div class="seg${this._isBusy("mode")}">
              <button data-a="mode" data-v="dynamic" aria-pressed="${dynamic}">${icon("auto")}${esc(this._t("dynamic"))}</button>
              <button data-a="mode" data-v="manual" aria-pressed="${!dynamic}">${icon("hand")}${esc(this._t("manual"))}</button>
            </div>
            ${this._confirmBlock("manual")}${this._hint("revert_dynamic", a.dynamic_restore_at)}
            <div>
              <div class="row-h"><b>${esc(this._t("power"))}</b><span>${esc(dynamic ? this._t("power_auto") : power ? `${power} / 5` : "")}</span></div>
              <div class="bars ${dynamic ? "ro" : ""}${this._isBusy("level")}">${bars}</div>
            </div>
            ${fanButtons}
            <div class="chips">
              ${chip("switch.eco", "leaf", "eco")}
              ${chip("switch.chrono", "clock", "chrono")}
              ${chip("switch.silent", "mute", "silent")}
            </div>
            ${this._confirmBlock("eco_off")}${this._hint("revert_eco", a.eco_stop_restore_at)}
          </div>
        </div>
        ${tiles ? `<details ${this._infoOpen ? "open" : ""}><summary>${esc(this._t("info"))}${icon("chevron")}</summary><div class="grid">${tiles}</div></details>` : ""}
      </ha-card>`;
  }
}

class McZMaestroCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) =>
        translate(languageOf(this._hass), { entity: "editor_entity", name: "editor_name" }[s.name]) || s.name;
      this._form.addEventListener("value-changed", (ev) => {
        this._config = { ...this._config, ...ev.detail.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._config;
    this._form.schema = [
      { name: "entity", required: true, selector: { entity: { domain: "climate", integration: DOMAIN } } },
      { name: "name", selector: { text: {} } },
    ];
  }
}

if (!customElements.get("mcz-maestro-card")) {
  customElements.define("mcz-maestro-card", McZMaestroCard);
  customElements.define("mcz-maestro-card-editor", McZMaestroCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "mcz-maestro-card",
    name: "MCZ Maestro",
    description: translate(languageOf(null), "card_description"),
    preview: true,
    documentationURL: "https://github.com/Alardware/mcz-maestro",
  });
  console.info(`%c MCZ-MAESTRO-CARD %c ${CARD_VERSION} `, "background:#ef4d2f;color:#fff;border-radius:3px 0 0 3px", "background:#1e2d3d;color:#fff;border-radius:0 3px 3px 0");
}
