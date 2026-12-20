// Vérifie le moteur de calcul de index.html sur le cas de référence XYZ.
// Lancer : node tests/engine.test.js
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const engine = js.split("/* ================= rendu")[0];
const vm = require("vm");
const sandbox = { console };
vm.createContext(sandbox);
vm.runInContext(engine + "\n;globalThis.__export = { computeAll, S, xyzMonths };", sandbox);
const { computeAll, S, xyzMonths } = sandbox.__export;
// L'application démarre vide : le test charge explicitement le cas de référence XYZ.
S.months = xyzMonths();

let fails = 0;
function check(name, got, want, tol = 0.5) {
  const ok = Math.abs(got - want) <= tol;
  console.log((ok ? "PASS" : "FAIL") + " " + name + " : " + got + (ok ? "" : " (attendu " + want + ")"));
  if (!ok) fails++;
}

const d = computeAll(S);
check("TTC annuel", d.tot.ttc, 1185002.02, 0.05);
check("PS optimale", d.opt.rep, 764, 0);
check("Zone plate bas", d.opt.zone[0], 747, 0);
check("Zone plate haut", d.opt.zone[1], 806, 0);
check("PS après compensation", d.optC.rep, 748, 0);
check("Gain total", d.curCost - d.optC.best, 43661.39, 1);
check("Batterie mois (mars = index 2)", d.battery.month, 2, 0);
check("Batterie kVAr", d.battery.kvar, 333.73, 0.1);
check("Gradin", d.battery.gradin, 350, 0);
check("Majoration février @0,8", d.rows[1].maj, 0, 0.01);

S.contract.seuil = 0.9;
const d9 = computeAll(S);
check("Majoration février @0,9", d9.rows[1].maj, 5083.75, 0.5);

console.log(fails === 0 ? "\nTous les tests passent." : "\n" + fails + " échec(s).");
process.exit(fails ? 1 : 0);
