// Xgo Data Visualiser tests — jsdom, 0 JS errors expected
const fs = require("fs");
const { JSDOM } = require("jsdom");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const errors = [];
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true,
  virtualConsole: new (require("jsdom").VirtualConsole)().on("jsdomError", e => errors.push(e)) });
const { window } = dom, d = window.document;
setTimeout(() => {
  try {
    check("title", d.title.includes("Data Visualiser"));
    check("csv textarea exists", !!d.getElementById("csvInput"));
    check("parse button exists", !!d.getElementById("parseBtn"));
    check("demo button exists", !!d.getElementById("loadDemoBtn"));
    check("file input exists", !!d.getElementById("fileInput"));
    check("dashboard hidden initially", d.getElementById("dashCard").hidden === true);
    check("chart canvas exists", !!d.getElementById("chart"));
    check("groupBy + metric selects exist", !!d.getElementById("groupBy") && !!d.getElementById("metricCol"));
    check("search input exists", !!d.getElementById("searchInput"));
    check("3 chart tabs", d.querySelectorAll(".tabs button").length === 3);
    check("export buttons exist", !!d.getElementById("exportBtn") && !!d.getElementById("exportCsvBtn"));
    check("__xgo exposed", !!window.__xgo);
    // CSV parser: quoted commas
    const parsed = window.__xgo.parseCSV('Name,Note\n"Smith, John","hello, world"\nA,B');
    check("parseCSV quoted commas", parsed.length === 3 && parsed[1][0] === "Smith, John" && parsed[1][1] === "hello, world");
    check("parseCSV header", parsed[0][0] === "Name");
    // demo build
    d.getElementById("loadDemoBtn").click();
    check("dashboard shown after demo", d.getElementById("dashCard").hidden === false);
    check("demo rows = 15", d.getElementById("statRows").textContent === "15");
    check("total sales $18,710", d.getElementById("statTotal").textContent === "$18,710");
    check("average $1,247", d.getElementById("statAvg").textContent === "$1,247");
    check("top list has 5", d.querySelectorAll("#topList li").length === 5);
    check("worst list has 5", d.querySelectorAll("#worstList li").length === 5);
    check("top is Choc Bars", d.querySelector("#topList li").textContent.includes("Choc Bars"));
    check("table has 15 rows", d.querySelectorAll("#dataTable tbody tr").length === 15);
    check("groupBy options = 4", d.getElementById("groupBy").options.length === 4);
    // search filter
    d.getElementById("searchInput").value = "Honey";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    check("search Honey filters to 3", d.getElementById("statRows").textContent === "3");
    check("search total Honey $3,410", d.getElementById("statTotal").textContent === "$3,410");
    d.getElementById("searchInput").value = "";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    // chart switch
    const lineBtn = d.querySelector('[data-chart="line"]'); lineBtn.click();
    check("line tab active", lineBtn.classList.contains("active"));
    const pieBtn = d.querySelector('[data-chart="pie"]'); pieBtn.click();
    check("pie tab active", pieBtn.classList.contains("active"));
    // metric change to Units
    const mc = d.getElementById("metricCol"); mc.selectedIndex = 3; mc.dispatchEvent(new window.Event("change", { bubbles: true }));
    check("Units total 1,178", d.getElementById("statTotal").textContent === "$1,178");
    // build with bad input
    check("build empty returns false", window.__xgo.build("") === false);
    // jsdom has no canvas — getContext() "not implemented" is a jsdom limitation, not an app error
    const realErrors = errors.filter(e => !String(e && e.message || e).includes("getContext"));
    if (realErrors.length) console.log("JS errors:", realErrors.map(e => String(e && e.message || e)));
    check("no JS errors (canvas getContext is jsdom-only, not implemented in jsdom)", realErrors.length === 0);
  } catch (e) { fail++; console.log("FAIL exception", e.message); }
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}, 300);
