const levels = [
  {
    id: "NET-01",
    title: "First Packet",
    difficulty: "STARTER",
    description: "Use the guided route from the source through Relay A to the packet at Relay C. Continue through Relay D to the delivery zone.",
    objective: "Deliver packet DC-0452",
    challenge: "Click a connected relay or use arrow/WASD controls. Gold links show the suggested route.",
    packetNode: "relay-c",
    guidedPath: ["source", "relay-a", "relay-c", "relay-d", "destination"],
    checkpointNodes: ["relay-a", "relay-d"],
    nodes: [
      { id: "source", name: "SOURCE", x: 90, y: 260, type: "source" },
      { id: "relay-a", name: "RELAY A", x: 300, y: 150 },
      { id: "relay-b", name: "RELAY B", x: 300, y: 370 },
      { id: "relay-c", name: "RELAY C", x: 530, y: 260 },
      { id: "relay-d", name: "RELAY D", x: 730, y: 150 },
      { id: "relay-e", name: "RELAY E", x: 730, y: 370 },
      { id: "destination", name: "DROP POINT", x: 890, y: 260, type: "destination" }
    ],
    edges: [
      { a: "source", b: "relay-a" }, { a: "source", b: "relay-b" },
      { a: "relay-a", b: "relay-c" }, { a: "relay-b", b: "relay-c" },
      { a: "relay-c", b: "relay-d" }, { a: "relay-c", b: "relay-e" },
      { a: "relay-d", b: "destination" }, { a: "relay-e", b: "destination" }
    ]
  },
  {
    id: "NET-02",
    title: "Firewall Alley",
    difficulty: "FIREWALLS",
    description: "Three quarantined relays divide this subnet into upper and lower corridors. Reach Relay C to secure the packet, then find a safe route to the drop point.",
    objective: "Secure the packet and cross the firewall net",
    challenge: "Route through Relay A to Relay D, then switch NORTH ROUTE to PACKET RAMP to reach the packet at Relay C. Follow Relay F to the lower exit, or use the SOUTH ROUTE cross-link.",
    packetNode: "relay-c",
    checkpointNodes: ["relay-a", "relay-i"],
    blockedNodes: ["relay-b", "relay-e", "relay-h"],
    switches: [
      {
        id: "north",
        label: "NORTH ROUTE",
        initialState: "bypass",
        states: [
          { value: "bypass", label: "UPPER BYPASS" },
          { value: "packet-ramp", label: "PACKET RAMP" }
        ]
      },
      {
        id: "south",
        label: "SOUTH ROUTE",
        initialState: "lower",
        states: [
          { value: "lower", label: "LOWER EXIT" },
          { value: "cross-link", label: "CROSS-LINK" }
        ]
      }
    ],
    nodes: [
      { id: "source", name: "SOURCE", x: 80, y: 260, type: "source" },
      { id: "relay-a", name: "RELAY A", x: 250, y: 110 },
      { id: "relay-b", name: "QUARANTINE", x: 250, y: 260 },
      { id: "relay-c", name: "RELAY C", x: 250, y: 410 },
      { id: "relay-d", name: "RELAY D", x: 470, y: 110 },
      { id: "relay-e", name: "QUARANTINE", x: 470, y: 260 },
      { id: "relay-f", name: "RELAY F", x: 470, y: 410 },
      { id: "relay-g", name: "RELAY G", x: 690, y: 110 },
      { id: "relay-h", name: "QUARANTINE", x: 690, y: 260 },
      { id: "relay-i", name: "RELAY I", x: 690, y: 410 },
      { id: "destination", name: "DROP POINT", x: 890, y: 260, type: "destination" }
    ],
    edges: [
      { a: "source", b: "relay-a" }, { a: "source", b: "relay-b" },
      { a: "relay-a", b: "relay-d" }, { a: "relay-b", b: "relay-e" }, { a: "relay-c", b: "relay-f" },
      { a: "relay-d", b: "relay-e" }, { a: "relay-e", b: "relay-f" },
      { a: "relay-d", b: "relay-g", switchId: "north", switchState: "bypass" },
      { a: "relay-d", b: "relay-c", switchId: "north", switchState: "packet-ramp" },
      { a: "relay-e", b: "relay-h" }, { a: "relay-f", b: "relay-i", switchId: "south", switchState: "lower" },
      { a: "relay-f", b: "relay-d", switchId: "south", switchState: "cross-link" },
      { a: "relay-g", b: "relay-h" }, { a: "relay-h", b: "relay-i" },
      { a: "relay-g", b: "destination" }, { a: "relay-h", b: "destination" },
      { a: "relay-i", b: "destination" }
    ]
  },
  {
    id: "NET-03",
    title: "Bandwidth Squeeze",
    difficulty: "CAPACITY",
    description: "This packet is too large for every connection. Check each link before sending.",
    objective: "Deliver the 4-unit data crate",
    challenge: "Only links rated 4 or higher have enough capacity. Their bandwidth is shown on the map.",
    packetNode: "relay-c",
    checkpointNodes: ["relay-a", "relay-f"],
    minBandwidth: 4,
    nodes: [
      { id: "source", name: "SOURCE", x: 85, y: 265, type: "source" },
      { id: "relay-a", name: "RELAY A", x: 265, y: 110 },
      { id: "relay-b", name: "RELAY B", x: 265, y: 420 },
      { id: "relay-c", name: "RELAY C", x: 475, y: 265 },
      { id: "relay-d", name: "RELAY D", x: 680, y: 110 },
      { id: "relay-e", name: "RELAY E", x: 680, y: 420 },
      { id: "relay-f", name: "RELAY F", x: 820, y: 265 },
      { id: "destination", name: "DROP POINT", x: 925, y: 265, type: "destination" }
    ],
    edges: [
      { a: "source", b: "relay-a", bandwidth: 5 }, { a: "source", b: "relay-b", bandwidth: 3 },
      { a: "relay-a", b: "relay-c", bandwidth: 5 }, { a: "relay-a", b: "relay-d", bandwidth: 2 },
      { a: "relay-b", b: "relay-c", bandwidth: 4 }, { a: "relay-c", b: "relay-d", bandwidth: 3 },
      { a: "relay-c", b: "relay-e", bandwidth: 4 }, { a: "relay-d", b: "relay-f", bandwidth: 5 },
      { a: "relay-e", b: "relay-f", bandwidth: 4 }, { a: "relay-f", b: "destination", bandwidth: 5 }
    ]
  },
  {
    id: "NET-04",
    title: "Short-Hop Run",
    difficulty: "HOP LIMIT",
    description: "The relay is about to go dark. Plot a short route and avoid wasting hops.",
    objective: "Deliver in 4 hops or fewer",
    challenge: "The packet times out after 4 hops. You can still backtrack, but the hop budget is tight.",
    packetNode: "relay-c",
    checkpointNodes: ["relay-c", "relay-f"],
    maxHops: 4,
    nodes: [
      { id: "source", name: "SOURCE", x: 80, y: 265, type: "source" },
      { id: "relay-a", name: "RELAY A", x: 235, y: 105 },
      { id: "relay-b", name: "RELAY B", x: 235, y: 425 },
      { id: "relay-c", name: "RELAY C", x: 430, y: 265 },
      { id: "relay-d", name: "RELAY D", x: 610, y: 105 },
      { id: "relay-e", name: "RELAY E", x: 610, y: 425 },
      { id: "relay-f", name: "RELAY F", x: 790, y: 265 },
      { id: "relay-g", name: "RELAY G", x: 790, y: 435 },
      { id: "destination", name: "DROP POINT", x: 920, y: 265, type: "destination" }
    ],
    edges: [
      { a: "source", b: "relay-a" }, { a: "source", b: "relay-b" }, { a: "source", b: "relay-c" },
      { a: "relay-a", b: "relay-c" }, { a: "relay-a", b: "relay-d" },
      { a: "relay-b", b: "relay-c" }, { a: "relay-b", b: "relay-e" },
      { a: "relay-c", b: "relay-d" }, { a: "relay-c", b: "relay-e" }, { a: "relay-c", b: "relay-f" },
      { a: "relay-d", b: "relay-f" }, { a: "relay-e", b: "relay-f" }, { a: "relay-e", b: "relay-g" },
      { a: "relay-f", b: "destination" }, { a: "relay-g", b: "destination" }
    ]
  },
  {
    id: "NET-05",
    title: "Cipher Run",
    difficulty: "ENCRYPTED",
    description: "The final packet contains classified data. Reach the destination without exposing it.",
    objective: "Route through the cipher relay",
    challenge: "Use only green encrypted links and pass through the cipher relay. Unsecured links are unsafe.",
    packetNode: "cipher",
    checkpointNodes: ["relay-a", "relay-f"],
    secureOnly: true,
    requiredNodes: ["cipher"],
    nodes: [
      { id: "source", name: "SOURCE", x: 75, y: 265, type: "source" },
      { id: "relay-a", name: "RELAY A", x: 250, y: 105 },
      { id: "relay-b", name: "RELAY B", x: 250, y: 265 },
      { id: "relay-c", name: "RELAY C", x: 250, y: 425 },
      { id: "cipher", name: "CIPHER", x: 485, y: 265, type: "required" },
      { id: "relay-d", name: "RELAY D", x: 710, y: 105 },
      { id: "relay-e", name: "RELAY E", x: 710, y: 425 },
      { id: "relay-f", name: "RELAY F", x: 710, y: 265 },
      { id: "destination", name: "DROP POINT", x: 910, y: 265, type: "destination" }
    ],
    edges: [
      { a: "source", b: "relay-a", secure: true }, { a: "source", b: "relay-b", secure: false },
      { a: "source", b: "relay-c", secure: false }, { a: "relay-a", b: "relay-b", secure: false },
      { a: "relay-a", b: "cipher", secure: true }, { a: "relay-b", b: "cipher", secure: true },
      { a: "relay-c", b: "cipher", secure: true }, { a: "relay-a", b: "relay-d", secure: true },
      { a: "cipher", b: "relay-d", secure: true }, { a: "cipher", b: "relay-e", secure: true },
      { a: "cipher", b: "relay-f", secure: true }, { a: "relay-d", b: "relay-f", secure: false },
      { a: "relay-e", b: "relay-f", secure: false }, { a: "relay-d", b: "destination", secure: true },
      { a: "relay-e", b: "destination", secure: false }, { a: "relay-f", b: "destination", secure: true }
    ]
  }
];

const svgNamespace = "http://www.w3.org/2000/svg";
const levelList = document.querySelector("#level-list");
const edgeLayer = document.querySelector("#edge-layer");
const nodeLayer = document.querySelector("#node-layer");
const networkCanvas = document.querySelector("#network-canvas");
const canvasContext = networkCanvas.getContext("2d");
const mapLegend = document.querySelector("#map-legend");
const gameMessage = document.querySelector("#game-message");
const deliveryBanner = document.querySelector("#delivery-banner");
const deliveryCheck = document.querySelector("#delivery-check");
const nextButton = document.querySelector("#next-button");
const restartLevelButton = document.querySelector("#restart-level-button");
const nodeById = new Map();
const deliveryZoneRadius = 36;
let activeLevel = 0;
let highestUnlocked = 0;
let route = [];
let delivered = false;
let missionFailed = false;
let packetCollected = false;
let courierTransition = null;
let collisionNodeId = null;
let collisionStartedAt = 0;
const reachedCheckpoints = new Set();
const checkpointAnimations = new Map();
const switchStates = new Map();
const scoreAwards = new Set();
let campaignScore = 0;
let missionStartedAt = performance.now();
let missionStoppedAt = null;

function missionIsEnded() {
  return delivered || missionFailed;
}

if (!canvasContext) throw new Error("This browser does not support the Data Courier canvas map.");

function svgElement(name, attributes) {
  const element = document.createElementNS(svgNamespace, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function makeText(className, text) {
  const element = svgElement("text", { class: className });
  element.textContent = text;
  return element;
}

function getEdgeBetween(a, b) {
  return levels[activeLevel].edges.find(edge =>
    (edge.a === a && edge.b === b) || (edge.a === b && edge.b === a)
  );
}

function edgeIsUsable(edge, states = switchStates) {
  const level = levels[activeLevel];
  if (level.minBandwidth && edge.bandwidth < level.minBandwidth) return false;
  if (level.secureOnly && !edge.secure) return false;
  if (edge.switchId && states.get(edge.switchId) !== edge.switchState) return false;
  return true;
}

function nodeIsBlocked(id) {
  return (levels[activeLevel].blockedNodes || []).includes(id);
}

function adjacentNodes(id) {
  return levels[activeLevel].edges
    .filter(edge => edge.a === id || edge.b === id)
    .map(edge => edge.a === id ? edge.b : edge.a);
}

function createLevelTabs() {
  levelList.replaceChildren();
  levels.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-tab";
    button.disabled = index > highestUnlocked;
    button.setAttribute("aria-label", `Level ${index + 1}: ${level.title}${button.disabled ? ", locked" : ""}`);
    if (index === activeLevel) button.setAttribute("aria-current", "step");
    if (index < highestUnlocked || (delivered && index === activeLevel)) button.classList.add("is-complete");

    const number = document.createElement("span");
    number.className = "level-index";
    number.textContent = index < highestUnlocked || (delivered && index === activeLevel)
      ? "✓" : String(index + 1).padStart(2, "0");
    const info = document.createElement("span");
    info.className = "level-info";
    const title = document.createElement("strong");
    title.textContent = level.title;
    const subtitle = document.createElement("small");
    subtitle.textContent = index > highestUnlocked ? "LOCKED" : level.difficulty;
    info.append(title, subtitle);
    button.append(number, info);
    button.addEventListener("click", () => loadLevel(index));
    levelList.append(button);
  });
}

function updateCampaignProgress() {
  document.querySelector("#progress-count").textContent =
    `${String(highestUnlocked + 1).padStart(2, "0")} / 05`;
  document.querySelector("#progress-fill").style.width =
    `${((highestUnlocked + 1) / levels.length) * 100}%`;
}

function updateScore() {
  const scoreDisplay = document.querySelector("#score-count");
  const score = campaignScore.toLocaleString();
  if (scoreDisplay.textContent === score) return;
  scoreDisplay.textContent = score;
  scoreDisplay.classList.remove("is-awarding");
  void scoreDisplay.offsetWidth;
  scoreDisplay.classList.add("is-awarding");
}

function updateMissionTimer() {
  const endTime = missionStoppedAt === null ? performance.now() : missionStoppedAt;
  const elapsedSeconds = Math.floor((endTime - missionStartedAt) / 1000);
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");
  document.querySelector("#mission-time").textContent = `${minutes}:${seconds}`;
}

function updateMissionDetails() {
  const level = levels[activeLevel];
  document.querySelector("#mission-number").textContent = `MISSION ${String(activeLevel + 1).padStart(2, "0")}`;
  document.querySelector("#mission-title").textContent = level.title;
  document.querySelector("#mission-description").textContent = level.description;
  document.querySelector("#difficulty").textContent = level.difficulty;
  document.querySelector("#objective-text").textContent = level.objective;
  const packetNode = level.nodes.find(node => node.id === level.packetNode);
  const guidedRoute = level.guidedPath && level.guidedPath
    .map(id => id === "destination" ? "DELIVERY ZONE" : level.nodes.find(node => node.id === id).name)
    .join(" > ");
  document.querySelector("#challenge-text").textContent =
    `${level.challenge} Pick up the glowing data packet at ${packetNode.name} before delivery.` +
    (guidedRoute ? ` Guided route: ${guidedRoute}.` : "");
  document.querySelector("#map-id").textContent = level.id;
  document.querySelector("#packet-id").textContent = `DC-${String(452 + activeLevel).padStart(4, "0")}`;
  document.querySelector("#hop-limit").textContent = level.maxHops ? `MAX ${level.maxHops} HOPS` : "NO HOP LIMIT";
  updateCheckpointProgress();
}

function renderLegend() {
  const items = [
    ["", "Relay"],
    ["source", "Source"],
    ["delivery-zone", "Delivery zone"],
    ["packet", "Data packet"]
  ];
  const level = levels[activeLevel];
  if (level.checkpointNodes) items.push(["checkpoint", "Delivery checkpoint"]);
  if (level.guidedPath) items.push(["guide", "Guided path"]);
  if (level.blockedNodes) items.push(["blocked", "Firewall"]);
  if (level.requiredNodes) items.push(["required", "Required relay"]);

  mapLegend.replaceChildren();
  items.forEach(([kind, label]) => {
    const item = document.createElement("span");
    item.className = "legend-item";
    const swatch = document.createElement("span");
    swatch.className = `legend-swatch ${kind}`.trim();
    item.append(swatch, document.createTextNode(label));
    mapLegend.append(item);
  });
  if (level.minBandwidth) {
    const bandwidthKey = document.createElement("span");
    bandwidthKey.className = "legend-item";
    bandwidthKey.textContent = `LINK CAPACITY: ${level.minBandwidth}+ REQUIRED`;
    mapLegend.append(bandwidthKey);
  }
  if (level.secureOnly) {
    const secureKey = document.createElement("span");
    secureKey.className = "legend-item";
    secureKey.innerHTML = '<span class="footer-dot"></span> ENCRYPTED ONLY';
    mapLegend.append(secureKey);
  }
}

function renderNetworkSwitches() {
  const panel = document.querySelector("#network-switches");
  const controls = document.querySelector("#switch-controls");
  const levelSwitches = levels[activeLevel].switches || [];
  controls.replaceChildren();
  panel.hidden = levelSwitches.length === 0;

  levelSwitches.forEach(networkSwitch => {
    const activeValue = switchStates.get(networkSwitch.id);
    const activeState = networkSwitch.states.find(state => state.value === activeValue);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button-muted network-switch";
    button.setAttribute("aria-label", `${networkSwitch.label}: ${activeState.label}. Toggle path.`);
    button.setAttribute("aria-pressed", String(activeValue !== networkSwitch.initialState));
    button.disabled = missionIsEnded();

    const label = document.createElement("span");
    label.textContent = networkSwitch.label;
    const state = document.createElement("strong");
    state.textContent = activeState.label;
    button.append(label, state);
    button.addEventListener("click", () => toggleNetworkSwitch(networkSwitch.id));
    controls.append(button);
  });
}

function resetNetworkSwitches() {
  switchStates.clear();
  (levels[activeLevel].switches || []).forEach(networkSwitch => {
    switchStates.set(networkSwitch.id, networkSwitch.initialState);
  });
  renderNetworkSwitches();
}

function getCourierPosition(timestamp) {
  if (!courierTransition) return nodeById.get(route[route.length - 1]);

  const progress = Math.min(1, (timestamp - courierTransition.startedAt) / courierTransition.duration);
  if (progress >= 1) {
    const destination = courierTransition.to;
    courierTransition = null;
    return destination;
  }

  const eased = progress * progress * (3 - 2 * progress);
  const lift = Math.sin(progress * Math.PI) * 9;
  return {
    x: courierTransition.from.x + (courierTransition.to.x - courierTransition.from.x) * eased,
    y: courierTransition.from.y + (courierTransition.to.y - courierTransition.from.y) * eased - lift
  };
}

function beginCourierTravel(fromId, toId) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    courierTransition = null;
    return;
  }

  const now = performance.now();
  const from = getCourierPosition(now) || nodeById.get(fromId);
  const to = nodeById.get(toId);
  courierTransition = {
    from: { x: from.x, y: from.y },
    to,
    startedAt: now,
    duration: 360
  };
}

function drawDataPacket(context, x, y, timestamp, tetherFrom) {
  const packetX = Math.max(11, Math.min(networkCanvas.width - 11, x));
  const packetY = Math.max(11, Math.min(networkCanvas.height - 11, y + Math.sin(timestamp / 290 + 1.4) * 1.5));
  const pulse = (Math.sin(timestamp / 240) + 1) / 2;
  const pulseRadius = Math.min(
    13 + pulse * 4,
    packetX - 2,
    networkCanvas.width - packetX - 2,
    packetY - 2,
    networkCanvas.height - packetY - 2
  );
  const glowRadius = Math.min(
    17 + pulse * 5,
    packetX,
    networkCanvas.width - packetX,
    packetY,
    networkCanvas.height - packetY
  );

  context.save();
  if (tetherFrom) {
    context.beginPath();
    context.moveTo(tetherFrom.x, tetherFrom.y);
    context.lineTo(packetX - 8, packetY);
    context.strokeStyle = "rgba(69, 239, 255, .75)";
    context.lineWidth = 1;
    context.shadowColor = "#45efff";
    context.shadowBlur = 7;
    context.stroke();
  }

  const packetGlow = context.createRadialGradient(packetX, packetY, 1, packetX, packetY, glowRadius);
  packetGlow.addColorStop(0, `rgba(69, 239, 255, ${0.22 + pulse * 0.25})`);
  packetGlow.addColorStop(1, "rgba(69, 239, 255, 0)");
  context.fillStyle = packetGlow;
  context.fillRect(packetX - glowRadius, packetY - glowRadius, glowRadius * 2, glowRadius * 2);

  context.beginPath();
  context.arc(packetX, packetY, pulseRadius, 0, Math.PI * 2);
  context.strokeStyle = `rgba(105, 247, 255, ${0.25 + pulse * 0.65})`;
  context.lineWidth = 0.8 + pulse * 0.7;
  context.shadowColor = "#45efff";
  context.shadowBlur = 5 + pulse * 11;
  context.stroke();

  context.beginPath();
  context.moveTo(packetX - 9, packetY - 6);
  context.lineTo(packetX + 4, packetY - 6);
  context.lineTo(packetX + 9, packetY - 2);
  context.lineTo(packetX + 9, packetY + 5);
  context.lineTo(packetX + 5, packetY + 9);
  context.lineTo(packetX - 7, packetY + 8);
  context.lineTo(packetX - 10, packetY + 4);
  context.closePath();
  context.fillStyle = "#0a2638";
  context.strokeStyle = "#6af5ff";
  context.lineWidth = 1.3 + pulse * 0.6;
  context.shadowColor = "#45efff";
  context.shadowBlur = 8 + pulse * 12;
  context.fill();
  context.stroke();

  context.beginPath();
  context.moveTo(packetX - 9, packetY - 6);
  context.lineTo(packetX - 2, packetY - 2);
  context.lineTo(packetX + 9, packetY - 2);
  context.strokeStyle = "rgba(160, 255, 255, .9)";
  context.lineWidth = 1;
  context.stroke();
  context.beginPath();
  context.moveTo(packetX - 2, packetY - 2);
  context.lineTo(packetX - 2, packetY + 8);
  context.stroke();

  context.shadowBlur = 5;
  context.fillStyle = "#9effff";
  context.fillRect(packetX - 7, packetY + 1, 1.5, 4);
  context.fillRect(packetX - 4, packetY - 1, 1.5, 6);
  context.fillRect(packetX - 1, packetY + 1, 1.5, 4);
  context.fillStyle = "#ffc96f";
  context.shadowColor = "#ffc96f";
  context.beginPath();
  context.arc(packetX + 5, packetY + 4, 1.5, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawCourierCharacter(context, x, nodeY, timestamp, isTraveling, hasPacket) {
  const bob = isTraveling ? 0 : Math.sin(timestamp / 430) * 1.7;
  const centerY = nodeY - 42 + bob;
  const headY = centerY - 11;
  const glowStrength = 0.17 + (Math.sin(timestamp / 500) + 1) * 0.06;
  const orbitAngle = timestamp / 520;

  context.save();

  const aura = context.createRadialGradient(x, centerY, 2, x, centerY, 27);
  aura.addColorStop(0, `rgba(69, 239, 255, ${glowStrength})`);
  aura.addColorStop(1, "rgba(69, 239, 255, 0)");
  context.fillStyle = aura;
  context.fillRect(x - 28, centerY - 28, 56, 56);

  context.beginPath();
  context.ellipse(x, centerY, 21, 9, -0.12, 0, Math.PI * 2);
  context.strokeStyle = "rgba(69, 239, 255, .28)";
  context.lineWidth = 1;
  context.shadowColor = "#45efff";
  context.shadowBlur = 8;
  context.stroke();
  context.beginPath();
  context.arc(x + Math.cos(orbitAngle) * 21, centerY + Math.sin(orbitAngle) * 9, 2, 0, Math.PI * 2);
  context.fillStyle = "#b5fbff";
  context.shadowBlur = 11;
  context.fill();
  context.beginPath();
  context.arc(x + Math.cos(orbitAngle + Math.PI) * 21, centerY + Math.sin(orbitAngle + Math.PI) * 9, 1.5, 0, Math.PI * 2);
  context.fillStyle = "#ffc96f";
  context.fill();
  context.shadowBlur = 0;

  if (!isTraveling) {
    context.beginPath();
    context.setLineDash([2, 3]);
    context.moveTo(x, centerY + 22);
    context.lineTo(x, nodeY - 18);
    context.strokeStyle = "rgba(69, 239, 255, .62)";
    context.lineWidth = 1.5;
    context.shadowColor = "#45efff";
    context.shadowBlur = 8;
    context.stroke();
    context.setLineDash([]);
  }

  context.beginPath();
  context.moveTo(x - 9, headY + 2);
  context.quadraticCurveTo(x - 10, headY - 8, x, headY - 9);
  context.quadraticCurveTo(x + 10, headY - 8, x + 9, headY + 2);
  context.lineTo(x + 7, headY + 6);
  context.lineTo(x - 7, headY + 6);
  context.closePath();
  context.fillStyle = "#0b2433";
  context.strokeStyle = "#65f4ff";
  context.lineWidth = 1.5;
  context.shadowColor = "#45efff";
  context.shadowBlur = 12;
  context.fill();
  context.stroke();

  context.beginPath();
  context.moveTo(x + 5, headY - 6);
  context.lineTo(x + 9, headY - 12);
  context.strokeStyle = "#6effc5";
  context.lineWidth = 1;
  context.globalAlpha = 0.6 + (Math.sin(timestamp / 150) + 1) * 0.2;
  context.stroke();
  context.beginPath();
  context.arc(x + 9, headY - 13, 1.8, 0, Math.PI * 2);
  context.fillStyle = "#a0ffd4";
  context.fill();
  context.globalAlpha = 1;

  const visor = context.createLinearGradient(x - 6, headY, x + 6, headY);
  visor.addColorStop(0, "#35cde4");
  visor.addColorStop(0.5, "#a9ffff");
  visor.addColorStop(1, "#35cde4");
  context.fillStyle = visor;
  context.shadowColor = "#45efff";
  context.shadowBlur = 12;
  context.fillRect(x - 6, headY - 1, 12, 3);
  context.fillStyle = "rgba(215, 255, 255, .9)";
  context.fillRect(x - 4, headY, 3, 1);
  const scanPhase = (timestamp % 1200) / 1200;
  const scanOffset = scanPhase < 0.5 ? scanPhase * 22 : (1 - scanPhase) * 22;
  context.fillStyle = "rgba(255, 255, 255, .95)";
  context.fillRect(x - 5.5 + scanOffset, headY - 1, 1, 3);
  context.shadowBlur = 0;

  context.beginPath();
  context.moveTo(x - 7, headY + 5);
  context.lineTo(x + 7, headY + 5);
  context.lineTo(x + 10, centerY + 13);
  context.lineTo(x + 7, centerY + 17);
  context.lineTo(x - 7, centerY + 17);
  context.lineTo(x - 10, centerY + 13);
  context.closePath();
  context.fillStyle = "#123548";
  context.strokeStyle = "#42cfe2";
  context.lineWidth = 1.4;
  context.shadowColor = "#38dff3";
  context.shadowBlur = 8;
  context.fill();
  context.stroke();

  context.fillStyle = "#0b2433";
  context.strokeStyle = "#4be7f3";
  context.lineWidth = 1;
  context.fillRect(x - 14, centerY - 3, 6, 14);
  context.strokeRect(x - 14, centerY - 3, 6, 14);
  context.fillStyle = "#70f7ff";
  context.shadowColor = "#45efff";
  context.shadowBlur = 6;
  context.fillRect(x - 13, centerY + 1, 4, 1.5);
  context.fillRect(x - 13, centerY + 5, 4, 1.5);

  context.fillStyle = "#ffc96f";
  context.shadowColor = "#ffc96f";
  context.shadowBlur = 9;
  context.fillRect(x + 2, centerY + 3, 5, 5);
  context.strokeStyle = "rgba(255, 232, 175, .9)";
  context.lineWidth = 1;
  context.strokeRect(x + 2, centerY + 3, 5, 5);

  context.shadowColor = "#5feeff";
  context.shadowBlur = 6;
  context.fillStyle = "#9cefff";
  context.font = "5px 'DM Mono', Consolas, monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("DC", x - 2.5, centerY + 12);

  context.beginPath();
  context.moveTo(x - 5, centerY + 17);
  context.lineTo(x - 6, centerY + 22);
  context.lineTo(x - 1, centerY + 22);
  context.moveTo(x + 5, centerY + 17);
  context.lineTo(x + 6, centerY + 22);
  context.lineTo(x + 1, centerY + 22);
  context.strokeStyle = "#83f6ff";
  context.lineWidth = 2.8;
  context.lineCap = "round";
  context.stroke();

  if (hasPacket) drawDataPacket(context, x + 19, centerY + 2, timestamp, { x: x + 8, y: centerY + 3 });

  context.shadowBlur = 0;
  context.fillStyle = "#9cefff";
  context.font = "7px 'DM Mono', Consolas, monospace";
  context.textAlign = "center";
  context.textBaseline = "bottom";
  context.fillText("COURIER", x, centerY - 23);
  context.restore();
}

function drawDeliveryZone(context, x, y, timestamp) {
  const pulse = (Math.sin(timestamp / 320) + 1) / 2;
  context.save();
  context.beginPath();
  context.arc(x, y, deliveryZoneRadius - 2 + pulse * 3, 0, Math.PI * 2);
  context.fillStyle = `rgba(103, 255, 177, ${0.035 + pulse * 0.035})`;
  context.strokeStyle = `rgba(103, 255, 177, ${0.55 + pulse * 0.35})`;
  context.lineWidth = 2;
  context.shadowColor = "#67ffb1";
  context.shadowBlur = 12 + pulse * 8;
  context.fill();
  context.stroke();
  context.shadowBlur = 0;
  context.fillStyle = "#9dffc8";
  context.font = "7px 'DM Mono', Consolas, monospace";
  context.textAlign = "center";
  context.textBaseline = "bottom";
  context.fillText("DELIVERY ZONE", x, y + deliveryZoneRadius + 14);
  context.restore();
}

function drawNetworkCanvas(timestamp = performance.now()) {
  const context = canvasContext;
  const level = levels[activeLevel];
  const scaleX = networkCanvas.width / 960;
  const scaleY = networkCanvas.height / 520;
  const routeEdges = new Set(route.slice(1).map((id, index) =>
    [route[index], id].sort().join("|")
  ));
  const guidedEdges = new Set((level.guidedPath || []).slice(1).map((id, index) =>
    [level.guidedPath[index], id].sort().join("|")
  ));
  const current = route[route.length - 1];
  const visited = new Set(route);
  const usableNext = new Set(adjacentNodes(current).filter(id =>
    !nodeIsBlocked(id) && edgeIsUsable(getEdgeBetween(current, id)) && !visited.has(id)
  ));

  context.clearRect(0, 0, networkCanvas.width, networkCanvas.height);
  context.fillStyle = "#071521";
  context.fillRect(0, 0, networkCanvas.width, networkCanvas.height);

  const glow = context.createRadialGradient(400, 250, 30, 400, 250, 520);
  glow.addColorStop(0, "rgba(10, 87, 108, 0.18)");
  glow.addColorStop(1, "rgba(5, 12, 22, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, networkCanvas.width, networkCanvas.height);

  context.beginPath();
  context.strokeStyle = "rgba(79, 181, 207, 0.09)";
  context.lineWidth = 1;
  for (let x = 0; x <= networkCanvas.width; x += 32) {
    context.moveTo(x, 0);
    context.lineTo(x, networkCanvas.height);
  }
  for (let y = 0; y <= networkCanvas.height; y += 32) {
    context.moveTo(0, y);
    context.lineTo(networkCanvas.width, y);
  }
  context.stroke();

  level.edges.forEach((edge, edgeIndex) => {
    const from = nodeById.get(edge.a);
    const to = nodeById.get(edge.b);
    const fromX = from.x * scaleX;
    const fromY = from.y * scaleY;
    const toX = to.x * scaleX;
    const toY = to.y * scaleY;
    const key = [edge.a, edge.b].sort().join("|");
    const switchClosed = Boolean(edge.switchId && switchStates.get(edge.switchId) !== edge.switchState);
    const blocked = !edgeIsUsable(edge) || nodeIsBlocked(edge.a) || nodeIsBlocked(edge.b);
    const switchClosedOnly = switchClosed && !nodeIsBlocked(edge.a) && !nodeIsBlocked(edge.b) &&
      (!level.minBandwidth || edge.bandwidth >= level.minBandwidth) &&
      (!level.secureOnly || edge.secure);
    const onRoute = routeEdges.has(key);
    const onGuide = guidedEdges.has(key);
    const glowPhase = (timestamp / 640 + edgeIndex * 0.23) % 1;
    const glowPulse = (Math.sin(glowPhase * Math.PI * 2) + 1) / 2;

    context.save();
    context.beginPath();
    context.moveTo(fromX, fromY);
    context.lineTo(toX, toY);
    context.lineWidth = onRoute ? 3 : onGuide ? 2.5 : 2;
    context.strokeStyle = onRoute ? "#67ffb1" :
      switchClosedOnly ? "#6d527f" : blocked ? "#754b55" : onGuide ? "#ffc96f" : "#38bdca";
    context.globalAlpha = onRoute ? 0.9 : switchClosedOnly ? 0.58 : blocked ? 0.48 :
      onGuide ? 0.9 : 0.62 + glowPulse * 0.2;
    context.shadowColor = onRoute ? "#67ffb1" :
      switchClosedOnly ? "#c78cff" : blocked ? "#ff657e" : onGuide ? "#ffc96f" : "#45efff";
    context.shadowBlur = onRoute ? 15 : switchClosedOnly ? 5 : blocked ? 3 : onGuide ? 10 : 5 + glowPulse * 6;
    if (switchClosedOnly) context.setLineDash([3, 5]);
    else if (blocked) context.setLineDash([5, 6]);
    else if (onGuide && !onRoute) context.setLineDash([6, 4]);
    context.stroke();
    context.restore();

    const carriesSignal = !blocked;
    if (carriesSignal) {
      let pulseFromX = fromX;
      let pulseFromY = fromY;
      let pulseToX = toX;
      let pulseToY = toY;
      const pathIndex = route.findIndex((id, index) =>
        index > 0 && [route[index - 1], id].sort().join("|") === key
      );
      if (pathIndex > 0) {
        const pathStart = nodeById.get(route[pathIndex - 1]);
        const pathEnd = nodeById.get(route[pathIndex]);
        pulseFromX = pathStart.x * scaleX;
        pulseFromY = pathStart.y * scaleY;
        pulseToX = pathEnd.x * scaleX;
        pulseToY = pathEnd.y * scaleY;
      } else if (edge.b === current) {
        pulseFromX = toX;
        pulseFromY = toY;
        pulseToX = fromX;
        pulseToY = fromY;
      }

      const progress = (timestamp / (onRoute ? 900 : 1350) + edgeIndex * 0.27) % 1;
      const pulseX = pulseFromX + (pulseToX - pulseFromX) * progress;
      const pulseY = pulseFromY + (pulseToY - pulseFromY) * progress;
      context.save();
      context.beginPath();
      context.arc(pulseX, pulseY, onRoute ? 3 : 2.3, 0, Math.PI * 2);
      context.fillStyle = onRoute ? "#c8ffe0" : edge.secure ? "#9dffc8" : "#b9fbff";
      context.shadowColor = onRoute ? "#67ffb1" : "#45efff";
      context.shadowBlur = 12;
      context.fill();
      context.restore();
    }

    const label = level.minBandwidth ? `${edge.bandwidth}u` :
      level.secureOnly && edge.secure ? "◆" : "";
    if (label) {
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      context.fillStyle = "#081925";
      context.strokeStyle = edge.secure ? "rgba(103, 255, 177, .55)" : "rgba(69, 239, 255, .35)";
      context.lineWidth = 1;
      context.fillRect(midX - 16, midY - 9, 32, 18);
      context.strokeRect(midX - 16, midY - 9, 32, 18);
      context.fillStyle = edge.secure ? "#67ffb1" : "#9cb2bd";
      context.font = "10px 'DM Mono', Consolas, monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(label, midX, midY);
    }
  });

  const deliveryNode = nodeById.get("destination");
  const deliveryX = deliveryNode.x * scaleX;
  const deliveryY = deliveryNode.y * scaleY;
  drawDeliveryZone(context, deliveryX, deliveryY, timestamp);

  level.nodes.forEach(node => {
    const x = node.x * scaleX;
    const y = node.y * scaleY;
    const blocked = nodeIsBlocked(node.id);
    const isCheckpoint = (level.checkpointNodes || []).includes(node.id);
    const checkpointReached = reachedCheckpoints.has(node.id);
    const isCurrent = node.id === current;
    const isVisited = visited.has(node.id) && !isCurrent && node.id !== "destination";
    const isDestination = node.type === "destination";
    const isRequired = node.type === "required";
    const isNext = usableNext.has(node.id);
    const haloColor = blocked ? "rgba(255, 101, 126, .42)" :
      isDestination ? "rgba(168, 151, 231, .48)" :
      checkpointReached ? "rgba(103, 255, 177, .58)" :
      isCheckpoint ? "rgba(199, 140, 255, .52)" :
      isVisited ? "rgba(103, 255, 177, .55)" :
      isRequired ? "rgba(255, 201, 111, .55)" : "rgba(69, 239, 255, .42)";
    const coreColor = blocked ? "#442d33" :
      isDestination ? "#302b48" : isCurrent ? "#22515a" :
      checkpointReached ? "#174437" :
      isCheckpoint ? "#30243d" :
      isVisited ? "#174437" : "#142a36";
    const strokeColor = blocked ? "#ff657e" :
      isDestination ? "#a897e7" : isCurrent ? "#75e9ea" :
      checkpointReached ? "#67ffb1" :
      isCheckpoint ? "#c78cff" :
      isVisited ? "#67ffb1" : isRequired ? "#ffc96f" :
      isNext ? "#45efff" : "#54707d";
    const glyphColor = blocked ? "#ff657e" :
      isDestination ? "#c4b8ff" : isCurrent ? "#d6ffff" :
      checkpointReached ? "#9dffc8" :
      isCheckpoint ? "#e5c7ff" :
      isVisited ? "#67ffb1" : "#a6bac2";

    context.save();
    context.beginPath();
    context.arc(x, y, isCurrent ? 28 : 25, 0, Math.PI * 2);
    context.fillStyle = blocked ? "rgba(255, 101, 126, .08)" : "rgba(69, 239, 255, .07)";
    context.strokeStyle = haloColor;
    context.lineWidth = isCurrent ? 2 : 1;
    context.shadowColor = strokeColor;
    context.shadowBlur = isCurrent || isNext || isRequired || isCheckpoint ? 16 : 8;
    context.fill();
    context.stroke();

    context.beginPath();
    context.arc(x, y, 17, 0, Math.PI * 2);
    context.fillStyle = coreColor;
    context.strokeStyle = strokeColor;
    context.lineWidth = 2;
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = glyphColor;
    context.font = "16px 'DM Mono', Consolas, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    const glyph = node.type === "source" ? "↑" : isDestination ? "⌖" :
      blocked ? "×" : isRequired ? "◇" : checkpointReached ? "✓" : isCheckpoint ? "◆" : "·";
    context.fillText(glyph, x, y);

    context.fillStyle = "#a9bac1";
    context.font = "9px 'DM Mono', Consolas, monospace";
    context.textBaseline = "top";
    context.fillText(node.name, x, y + 29);
    if (blocked || isRequired || isCheckpoint) {
      context.fillStyle = blocked ? "#ff8b99" :
        checkpointReached ? "#9dffc8" : isCheckpoint ? "#d6aaff" : "#ffc96f";
      context.font = "8px 'DM Mono', Consolas, monospace";
      context.fillText(blocked ? "FIREWALL" : isRequired ? "REQUIRED" :
        checkpointReached ? "COMPLETE" : "CHECKPOINT", x, y + 41);
    }
    const checkpointStartedAt = checkpointAnimations.get(node.id);
    if (checkpointStartedAt !== undefined) {
      const progress = (timestamp - checkpointStartedAt) / 700;
      if (progress >= 1) {
        checkpointAnimations.delete(node.id);
      } else {
        context.save();
        context.beginPath();
        context.arc(x, y, 28 + progress * 22, 0, Math.PI * 2);
        context.strokeStyle = `rgba(103, 255, 177, ${1 - progress})`;
        context.lineWidth = 2;
        context.shadowColor = "#67ffb1";
        context.shadowBlur = 18 * (1 - progress);
        context.stroke();
        context.restore();
      }
    }
    context.restore();

    if (collisionNodeId === node.id) {
      const progress = (timestamp - collisionStartedAt) / 480;
      if (progress >= 1) {
        collisionNodeId = null;
      } else {
        context.save();
        context.beginPath();
        context.arc(x, y, 29 + progress * 9, 0, Math.PI * 2);
        context.strokeStyle = `rgba(255, 101, 126, ${1 - progress})`;
        context.lineWidth = 2;
        context.shadowColor = "#ff657e";
        context.shadowBlur = 18 * (1 - progress);
        context.stroke();
        context.restore();
      }
    }
  });

  const courierPosition = getCourierPosition(timestamp);
  const courierX = Math.max(30, Math.min(networkCanvas.width - 30, courierPosition.x * scaleX));
  const courierY = Math.max(74, Math.min(networkCanvas.height - 20, courierPosition.y * scaleY));
  if (!missionIsEnded()) {
    (level.checkpointNodes || []).forEach(id => {
      const checkpoint = nodeById.get(id);
      if (!reachedCheckpoints.has(id) &&
          Math.hypot(courierX - checkpoint.x * scaleX, courierY - checkpoint.y * scaleY) <= 28) {
        registerCheckpoint(checkpoint);
      }
    });
  }
  if (!missionIsEnded() && !packetCollected) {
    const pickupNode = nodeById.get(level.packetNode);
    const pickupX = pickupNode.x * scaleX + 20;
    const pickupY = pickupNode.y * scaleY - 5;
    if (Math.hypot(courierX - pickupX, courierY - pickupY) <= 28) collectDataPacket();
    if (!packetCollected) {
      drawDataPacket(context, pickupX, pickupY, timestamp);
      context.save();
      context.fillStyle = "#8ff7ff";
      context.shadowColor = "#45efff";
      context.shadowBlur = 7;
      context.font = "7px 'DM Mono', Consolas, monospace";
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.fillText("PICKUP", pickupX, pickupY - 13);
      context.restore();
    }
  }
  drawCourierCharacter(
    context,
    courierX,
    courierY,
    timestamp,
    Boolean(courierTransition),
    packetCollected
  );
  if (!missionIsEnded() && route[route.length - 1] === "destination" &&
      Math.hypot(courierX - deliveryX, courierY - deliveryY) <= deliveryZoneRadius) {
    finishDelivery();
  }

  const scanY = (timestamp / 18) % (networkCanvas.height + 36) - 18;
  const scanline = context.createLinearGradient(0, scanY - 18, 0, scanY + 18);
  scanline.addColorStop(0, "rgba(69, 239, 255, 0)");
  scanline.addColorStop(0.5, "rgba(69, 239, 255, 0.07)");
  scanline.addColorStop(1, "rgba(69, 239, 255, 0)");
  context.save();
  context.globalCompositeOperation = "screen";
  context.fillStyle = scanline;
  context.fillRect(0, scanY - 18, networkCanvas.width, 36);
  context.restore();
}

function renderMap() {
  const level = levels[activeLevel];
  nodeById.clear();
  edgeLayer.replaceChildren();
  nodeLayer.replaceChildren();
  level.nodes.forEach(node => nodeById.set(node.id, node));

  level.edges.forEach(edge => {
    const from = nodeById.get(edge.a);
    const to = nodeById.get(edge.b);
    const group = svgElement("g", { class: "edge-group" });
    const line = svgElement("line", {
      class: `edge${level.secureOnly && edge.secure ? " is-usable" : ""}`,
      x1: from.x, y1: from.y, x2: to.x, y2: to.y,
      "data-edge": `${edge.a}|${edge.b}`
    });
    group.append(line);

    const label = level.minBandwidth ? `${edge.bandwidth}u` : level.secureOnly && edge.secure ? "◆" : "";
    if (label) {
      const x = (from.x + to.x) / 2;
      const y = (from.y + to.y) / 2;
      const background = svgElement("rect", {
        class: "edge-label-bg", x: x - 16, y: y - 9, width: 32, height: 18, rx: 5
      });
      const text = svgElement("text", {
        class: `edge-label${edge.secure ? " secure" : ""}`, x, y
      });
      text.textContent = label;
      group.append(background, text);
    }
    edgeLayer.append(group);
  });

  level.nodes.forEach(node => {
    const blocked = nodeIsBlocked(node.id);
    const isCheckpoint = (level.checkpointNodes || []).includes(node.id);
    const group = svgElement("g", {
      class: "node",
      transform: `translate(${node.x} ${node.y})`,
      role: "button",
      tabindex: blocked ? "-1" : "0",
      "aria-label": `${node.name}${blocked ? ", firewalled" : ""}${isCheckpoint ? ", delivery checkpoint" : ""}`,
      "data-node": node.id
    });
    if (node.type === "source") group.setAttribute("aria-label", "Source, current starting relay");
    if (node.type === "destination") group.setAttribute("aria-label", "Delivery zone, drop point destination");
    if (blocked) group.classList.add("is-blocked");
    if (node.type === "destination") group.classList.add("is-destination");
    if (node.type === "required") group.classList.add("is-required");
    group.append(
      svgElement("circle", { class: "node-halo", r: 29 }),
      svgElement("circle", { class: "node-core", r: 19 })
    );
    const glyph = node.type === "source" ? "↑" : node.type === "destination" ? "⌖" :
      blocked ? "×" : node.type === "required" ? "◇" : isCheckpoint ? "◆" : "·";
    group.append(makeText("node-glyph", glyph));
    const name = makeText("node-name", node.name);
    name.setAttribute("y", "43");
    group.append(name);
    if (blocked) {
      const state = makeText("node-state", "FIREWALL");
      state.setAttribute("y", "55");
      group.append(state);
    } else if (node.type === "required") {
      const state = makeText("node-state", "REQUIRED");
      state.setAttribute("y", "55");
      group.append(state);
    } else if (isCheckpoint) {
      const state = makeText("node-state", "CHECKPOINT");
      state.setAttribute("y", "55");
      group.append(state);
    }
    group.addEventListener("click", () => selectNode(node.id));
    group.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectNode(node.id);
      }
    });
    nodeLayer.append(group);
  });

  renderLegend();
  updateRouteDisplay();
}

function updateRouteDisplay() {
  const level = levels[activeLevel];
  const current = route[route.length - 1];
  const visited = new Set(route);
  const routeEdges = new Set(route.slice(1).map((id, index) => {
    const previous = route[index];
    return [previous, id].sort().join("|");
  }));
  const nextIds = new Set(adjacentNodes(current).filter(id =>
    !nodeIsBlocked(id) && edgeIsUsable(getEdgeBetween(current, id)) && !visited.has(id)
  ));

  edgeLayer.querySelectorAll(".edge").forEach(line => {
    const [a, b] = line.getAttribute("data-edge").split("|");
    const edge = getEdgeBetween(a, b);
    line.classList.toggle("is-route", routeEdges.has([a, b].sort().join("|")));
    line.classList.toggle("is-usable", edgeIsUsable(edge) && !nodeIsBlocked(a) && !nodeIsBlocked(b));
    line.classList.toggle("is-blocked", !edgeIsUsable(edge) || nodeIsBlocked(a) || nodeIsBlocked(b));
  });

  nodeLayer.querySelectorAll(".node").forEach(group => {
    const id = group.getAttribute("data-node");
    group.classList.toggle("is-current", id === current);
    group.classList.toggle("is-visited", visited.has(id) && id !== current && id !== "destination");
    group.classList.toggle("is-next", nextIds.has(id));
    group.setAttribute("aria-disabled", String(nodeIsBlocked(id) || missionIsEnded()));
    if ((level.checkpointNodes || []).includes(id)) {
      const node = nodeById.get(id);
      group.setAttribute("aria-label",
        `${node.name}, delivery checkpoint${reachedCheckpoints.has(id) ? ", reached" : ""}`);
    }
  });

  document.querySelectorAll("#switch-controls button").forEach(button => {
    button.disabled = missionIsEnded();
  });
  document.querySelector("#hop-count").textContent = String(Math.max(0, route.length - 1));
  document.querySelector("#undo-button").disabled = route.length <= 1 || missionIsEnded();
  document.querySelector("#restart-button").disabled = missionIsEnded();
  document.querySelector("#abandon-mission").disabled = missionIsEnded();
  const remainingHops = level.maxHops ? Math.max(0, level.maxHops - (route.length - 1)) : null;
  document.querySelector("#remaining-resources").textContent = remainingHops === null
    ? "UNLIMITED" : `${remainingHops} ${remainingHops === 1 ? "HOP" : "HOPS"}`;
  document.querySelector("#network-state").textContent = missionFailed ? "MISSION ABANDONED" :
    delivered ? "DELIVERY CONFIRMED" :
    packetCollected ? "PACKET SECURED" : "PICKUP REQUIRED";
  drawNetworkCanvas();
}

function updateCheckpointProgress() {
  const level = levels[activeLevel];
  const total = (level.checkpointNodes || []).length;
  document.querySelector("#checkpoint-count").textContent =
    `${reachedCheckpoints.size} / ${total}`;
  document.querySelector("#checkpoint-progress").setAttribute(
    "aria-label",
    `Delivery checkpoints: ${reachedCheckpoints.size} of ${total} reached`
  );
  nodeLayer.querySelectorAll(".node").forEach(group => {
    const id = group.getAttribute("data-node");
    if (!(level.checkpointNodes || []).includes(id)) return;
    const node = nodeById.get(id);
    if (!node) return;
    group.setAttribute("aria-label",
      `${node.name}, delivery checkpoint${reachedCheckpoints.has(id) ? ", reached" : ""}`);
  });
}

function setMessage(message, isError) {
  gameMessage.textContent = message;
  gameMessage.classList.toggle("is-error", Boolean(isError));
}

function registerFirewallCollision(id) {
  collisionNodeId = id;
  collisionStartedAt = performance.now();
  setMessage("Firewall collision blocked. Choose a different relay.", true);
  drawNetworkCanvas(collisionStartedAt);
}

function registerCheckpoint(node) {
  if (reachedCheckpoints.has(node.id)) return;
  reachedCheckpoints.add(node.id);
  const awardKey = `checkpoint:${activeLevel}:${node.id}`;
  if (!scoreAwards.has(awardKey)) {
    scoreAwards.add(awardKey);
    campaignScore += 25;
    updateScore();
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    checkpointAnimations.set(node.id, performance.now());
  }
  updateCheckpointProgress();
  const total = levels[activeLevel].checkpointNodes.length;
  setMessage(`Checkpoint ${reachedCheckpoints.size} of ${total} reached at ${node.name}.`, false);
}

function toggleNetworkSwitch(id) {
  if (missionIsEnded()) return;
  const level = levels[activeLevel];
  const networkSwitch = (level.switches || []).find(item => item.id === id);
  if (!networkSwitch) return;

  const currentValue = switchStates.get(id);
  const currentIndex = networkSwitch.states.findIndex(state => state.value === currentValue);
  const nextState = networkSwitch.states[(currentIndex + 1) % networkSwitch.states.length];
  const nextSwitchStates = new Map(switchStates);
  nextSwitchStates.set(id, nextState.value);
  const closesRoutedLink = route.slice(1).some((nodeId, index) => {
    const edge = getEdgeBetween(route[index], nodeId);
    return !edgeIsUsable(edge, nextSwitchStates);
  });

  if (closesRoutedLink) {
    setMessage("That switch would close a link in your route. Restart the route before toggling it.", true);
    return;
  }

  switchStates.set(id, nextState.value);
  renderNetworkSwitches();
  updateRouteDisplay();
  if (!missionIsEnded()) {
    setMessage(`${networkSwitch.label} switched to ${nextState.label}. Network paths updated.`, false);
  }
}

function collectDataPacket() {
  if (packetCollected) return;
  packetCollected = true;
  document.querySelector("#network-state").textContent = "PACKET SECURED";
  setMessage("Data packet picked up. Deliver it by entering the glowing delivery zone.", false);
}

function getGuidedHint() {
  const level = levels[activeLevel];
  const currentId = route[route.length - 1];
  if (level.guidedPath) {
    const guideIndex = level.guidedPath.indexOf(currentId);
    if (guideIndex < 0) return "The gold path shows a suggested route; any valid route will work.";

    const nextId = level.guidedPath[guideIndex + 1];
    if (!nextId) return "Guided route complete. Enter the delivery zone.";
    if (nextId === "destination") return "Guide: Continue to the delivery zone.";

    const nextNode = level.nodes.find(node => node.id === nextId);
    return `Guide: Next, go to ${nextNode.name}${nextId === level.packetNode ? " to collect the packet" : ""}.`;
  }

  const targetId = packetCollected ? "destination" : level.packetNode;
  const targetNode = level.nodes.find(node => node.id === targetId);
  const paths = [[currentId]];
  const visited = new Set([currentId]);
  let path;
  while (paths.length > 0) {
    const currentPath = paths.shift();
    const lastId = currentPath[currentPath.length - 1];
    if (lastId === targetId) {
      path = currentPath;
      break;
    }

    adjacentNodes(lastId).forEach(nextId => {
      if (visited.has(nextId) || (nextId === "destination" && targetId !== "destination") ||
          nodeIsBlocked(nextId) ||
          !edgeIsUsable(getEdgeBetween(lastId, nextId))) return;
      visited.add(nextId);
      paths.push([...currentPath, nextId]);
    });
  }

  if (!path) {
    return `No open route to ${targetNode.name}. Toggle a path switch to reroute the network.`;
  }
  if (path.length === 1) {
    return packetCollected ? "Packet secured. Enter the delivery zone." :
      `Reach ${targetNode.name} to secure the packet.`;
  }

  const nextNode = level.nodes.find(node => node.id === path[1]);
  if (nextNode.id === targetId) {
    return packetCollected
      ? "Next, enter the delivery zone."
      : `Next, go to ${nextNode.name} to secure the packet.`;
  }
  return packetCollected
    ? `Packet secured. Next, go to ${nextNode.name}.`
    : `Next, route to ${targetNode.name} via ${nextNode.name}.`;
}

function moveCourier(direction) {
  if (missionIsEnded()) return;

  const vectors = {
    ArrowUp: { x: 0, y: -1, label: "up" },
    ArrowDown: { x: 0, y: 1, label: "down" },
    ArrowLeft: { x: -1, y: 0, label: "left" },
    ArrowRight: { x: 1, y: 0, label: "right" }
  };
  const vector = vectors[direction];
  const current = nodeById.get(route[route.length - 1]);
  const visited = new Set(route);
  const directionalNeighbors = adjacentNodes(current.id)
    .map(id => {
      const neighbor = nodeById.get(id);
      const dx = neighbor.x - current.x;
      const dy = neighbor.y - current.y;
      const forward = dx * vector.x + dy * vector.y;
      if (forward <= 0) return null;
      const crossTrack = Math.abs(dx * vector.y - dy * vector.x);
      return {
        id,
        visited: visited.has(id),
        blocked: nodeIsBlocked(id),
        score: crossTrack / forward + Math.hypot(dx, dy) / 100000
      };
    })
    .filter(candidate => candidate !== null);
  const candidates = directionalNeighbors
    .filter(candidate => !candidate.blocked &&
      edgeIsUsable(getEdgeBetween(current.id, candidate.id)))
    .sort((a, b) => Number(a.visited) - Number(b.visited) || a.score - b.score);
  const blockedCandidate = directionalNeighbors
    .filter(candidate => candidate.blocked &&
      edgeIsUsable(getEdgeBetween(current.id, candidate.id)))
    .sort((a, b) => a.score - b.score)[0];

  if (blockedCandidate && (!candidates[0] || blockedCandidate.score <= candidates[0].score)) {
    registerFirewallCollision(blockedCandidate.id);
    return;
  }
  if (candidates.length === 0) {
    setMessage(`No usable relay ${vector.label}.`, true);
    return;
  }
  selectNode(candidates[0].id);
}

function selectNode(id) {
  if (missionIsEnded()) return;
  if (nodeIsBlocked(id)) {
    registerFirewallCollision(id);
    return;
  }

  const current = route[route.length - 1];
  if (id === current) return;
  const previousIndex = route.indexOf(id);
  if (previousIndex !== -1) {
    beginCourierTravel(current, id);
    route = route.slice(0, previousIndex + 1);
    setMessage(getGuidedHint() || "Route backtracked. Choose the next relay.", false);
    updateRouteDisplay();
    return;
  }

  const edge = getEdgeBetween(current, id);
  if (!edge) {
    setMessage("No direct connection. Choose a highlighted connected relay.", true);
    return;
  }
  if (!edgeIsUsable(edge)) {
    if (edge.switchId) {
      const networkSwitch = (levels[activeLevel].switches || [])
        .find(item => item.id === edge.switchId);
      setMessage(`${networkSwitch.label} is routing elsewhere. Toggle it to open this link.`, true);
      return;
    }
    const level = levels[activeLevel];
    setMessage(level.secureOnly ? "Unsafe link. Classified packets need an encrypted connection." :
      `Link capacity is too low. Choose a connection rated ${level.minBandwidth}u or higher.`, true);
    return;
  }
  if (levels[activeLevel].maxHops && route.length - 1 >= levels[activeLevel].maxHops) {
    setMessage("Hop limit reached. Backtrack and find a shorter route.", true);
    return;
  }

  beginCourierTravel(current, id);
  route.push(id);
  setMessage(getGuidedHint(), false);
  updateRouteDisplay();
}

function finishDelivery() {
  if (missionIsEnded()) return;
  const level = levels[activeLevel];
  const routeSet = new Set(route);
  if (!packetCollected && routeSet.has(level.packetNode)) collectDataPacket();
  if (!packetCollected) {
    beginCourierTravel("destination", route[route.length - 2]);
    route.pop();
    updateRouteDisplay();
    const packetNode = level.nodes.find(node => node.id === level.packetNode);
    setMessage(`Pick up the data packet at ${packetNode.name} before delivery.`, true);
    return;
  }
  const missingRequired = (level.requiredNodes || []).filter(id => !routeSet.has(id));
  if (missingRequired.length > 0) {
    beginCourierTravel("destination", route[route.length - 2]);
    route.pop();
    updateRouteDisplay();
    setMessage("The packet needs the cipher relay first. Find a route through it.", true);
    return;
  }

  delivered = true;
  missionFailed = false;
  missionStoppedAt = performance.now();
  updateMissionTimer();
  const deliveryAwardKey = `delivery:${activeLevel}`;
  if (!scoreAwards.has(deliveryAwardKey)) {
    scoreAwards.add(deliveryAwardKey);
    campaignScore += 100;
    updateScore();
  }
  highestUnlocked = Math.min(levels.length - 1, Math.max(highestUnlocked, activeLevel + 1));
  createLevelTabs();
  updateCampaignProgress();
  updateRouteDisplay();
  const isFinal = activeLevel === levels.length - 1;
  const isFirstLevel = activeLevel === 0;
  document.querySelector("#delivery-title").textContent = isFinal
    ? "Campaign complete" : `Level ${activeLevel + 1} complete`;
  document.querySelector("#delivery-copy").textContent = isFinal
    ? "All five deliveries are secure. Excellent routing, Courier."
    : isFirstLevel
      ? "Great work! Packet DC-0452 is delivered, and Level 2 is now unlocked."
    : `${level.title} complete. Mission ${activeLevel + 2} is now unlocked.`;
  nextButton.hidden = isFinal;
  deliveryBanner.classList.remove("is-loss");
  deliveryCheck.textContent = "✓";
  deliveryBanner.hidden = false;
  setMessage(isFinal ? "G0452 campaign complete." :
    isFirstLevel ? "Level 1 complete. Excellent work, Courier!" : "Delivery confirmed. Continue when ready.", false);
  (isFinal ? restartLevelButton : nextButton).focus();
}

function abandonMission() {
  if (missionIsEnded()) return;
  missionFailed = true;
  courierTransition = null;
  missionStoppedAt = performance.now();
  updateMissionTimer();
  const level = levels[activeLevel];
  deliveryBanner.classList.add("is-loss");
  deliveryCheck.textContent = "×";
  document.querySelector("#delivery-title").textContent = "Mission abandoned";
  document.querySelector("#delivery-copy").textContent =
    `${level.title} has ended. Campaign progress is preserved. Restart this level to try again.`;
  nextButton.hidden = true;
  deliveryBanner.hidden = false;
  updateRouteDisplay();
  setMessage("Mission abandoned. Restart this level to retry.", true);
  restartLevelButton.focus();
}

function loadLevel(index) {
  if (index < 0 || index >= levels.length || index > highestUnlocked) return;
  activeLevel = index;
  route = ["source"];
  missionStartedAt = performance.now();
  missionStoppedAt = null;
  packetCollected = false;
  courierTransition = null;
  collisionNodeId = null;
  reachedCheckpoints.clear();
  checkpointAnimations.clear();
  delivered = false;
  missionFailed = false;
  deliveryBanner.classList.remove("is-loss");
  deliveryCheck.textContent = "✓";
  deliveryBanner.hidden = true;
  resetNetworkSwitches();
  setMessage(getGuidedHint() || "Choose a connected relay to begin routing.", false);
  updateMissionDetails();
  updateMissionTimer();
  createLevelTabs();
  updateCampaignProgress();
  renderMap();
}

function undoStep() {
  if (route.length <= 1 || missionIsEnded()) return;
  beginCourierTravel(route[route.length - 1], route[route.length - 2]);
  route.pop();
  setMessage("Last hop removed.", false);
  updateRouteDisplay();
}

document.querySelector("#undo-button").addEventListener("click", undoStep);
document.querySelector("#restart-button").addEventListener("click", () => {
  if (missionIsEnded()) return;
  route = ["source"];
  packetCollected = false;
  courierTransition = null;
  collisionNodeId = null;
  reachedCheckpoints.clear();
  checkpointAnimations.clear();
  delivered = false;
  deliveryBanner.hidden = true;
  resetNetworkSwitches();
  setMessage("Route cleared. Choose a connected relay to start again.", false);
  updateCheckpointProgress();
  updateRouteDisplay();
});
document.querySelector("#abandon-mission").addEventListener("click", abandonMission);
deliveryBanner.addEventListener("keydown", event => {
  if (event.key !== "Tab") return;
  const buttons = [...deliveryBanner.querySelectorAll("button:not([hidden]):not(:disabled)")];
  const firstButton = buttons[0];
  const lastButton = buttons[buttons.length - 1];
  if (!deliveryBanner.contains(document.activeElement)) {
    event.preventDefault();
    firstButton.focus();
  } else if (event.shiftKey && document.activeElement === firstButton) {
    event.preventDefault();
    lastButton.focus();
  } else if (!event.shiftKey && document.activeElement === lastButton) {
    event.preventDefault();
    firstButton.focus();
  }
});
restartLevelButton.addEventListener("click", () => {
  loadLevel(activeLevel);
  networkCanvas.focus();
});
nextButton.addEventListener("click", () => {
  if (activeLevel < levels.length - 1 && activeLevel < highestUnlocked) {
    loadLevel(activeLevel + 1);
    networkCanvas.focus();
  }
});
document.querySelector("#reset-campaign").addEventListener("click", () => {
  highestUnlocked = 0;
  campaignScore = 0;
  scoreAwards.clear();
  updateScore();
  loadLevel(0);
  setMessage("Campaign reset. Begin again with the first packet.", false);
});

networkCanvas.addEventListener("click", event => {
  const bounds = networkCanvas.getBoundingClientRect();
  const canvasX = ((event.clientX - bounds.left) / bounds.width) * networkCanvas.width;
  const canvasY = ((event.clientY - bounds.top) / bounds.height) * networkCanvas.height;
  const scaleX = networkCanvas.width / 960;
  const scaleY = networkCanvas.height / 520;
  const hit = levels[activeLevel].nodes
    .map(node => ({
      node,
      distance: Math.hypot(node.x * scaleX - canvasX, node.y * scaleY - canvasY)
    }))
    .filter(candidate => candidate.distance <= 28)
    .sort((a, b) => a.distance - b.distance)[0];
  if (hit) selectNode(hit.node.id);
});

networkCanvas.addEventListener("keydown", event => {
  const movementDirections = {
    ArrowUp: "ArrowUp",
    ArrowDown: "ArrowDown",
    ArrowLeft: "ArrowLeft",
    ArrowRight: "ArrowRight",
    KeyW: "ArrowUp",
    KeyS: "ArrowDown",
    KeyA: "ArrowLeft",
    KeyD: "ArrowRight"
  };
  const direction = movementDirections[event.code];
  if (!direction) return;
  event.preventDefault();
  moveCourier(direction);
});

loadLevel(0);
updateScore();
window.setInterval(updateMissionTimer, 1000);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let lastAnimationDraw = 0;
  const animateNetwork = timestamp => {
    if (timestamp - lastAnimationDraw >= 16) {
      drawNetworkCanvas(timestamp);
      lastAnimationDraw = timestamp;
    }
    window.requestAnimationFrame(animateNetwork);
  };
  window.requestAnimationFrame(animateNetwork);
}
