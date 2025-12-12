const elements = [
  { number: 1, symbol: "H", name: "Hydrogen", mass: "1.008", fact: "Lightest element in the universe." },
  { number: 2, symbol: "He", name: "Helium", mass: "4.0026", fact: "Used in balloons and cooling." },
  { number: 3, symbol: "Li", name: "Lithium", mass: "6.94", fact: "Used in rechargeable batteries." },
  { number: 4, symbol: "Be", name: "Beryllium", mass: "9.0122", fact: "Light, stiff metal." },
  { number: 5, symbol: "B", name: "Boron", mass: "10.81", fact: "Important in glassmaking." },
  { number: 6, symbol: "C", name: "Carbon", mass: "12.011", fact: "Basis of organic life." },
  { number: 7, symbol: "N", name: "Nitrogen", mass: "14.007", fact: "Makes up ~78% of air." },
  { number: 8, symbol: "O", name: "Oxygen", mass: "15.999", fact: "Essential for respiration." },
  { number: 9, symbol: "F", name: "Fluorine", mass: "18.998", fact: "Highly reactive gas." },
  { number: 10, symbol: "Ne", name: "Neon", mass: "20.180", fact: "Glows in neon signs." },
  { number: 11, symbol: "Na", name: "Sodium", mass: "22.990", fact: "Found in table salt." },
  { number: 12, symbol: "Mg", name: "Magnesium", mass: "24.305", fact: "Burns with a bright flame." },
  { number: 13, symbol: "Al", name: "Aluminium", mass: "26.982", fact: "Light, rust-resistant metal." },
  { number: 14, symbol: "Si", name: "Silicon", mass: "28.085", fact: "Used in electronics." },
  { number: 15, symbol: "P", name: "Phosphorus", mass: "30.974", fact: "Used in fertilizers." },
  { number: 16, symbol: "S", name: "Sulfur", mass: "32.06", fact: "Yellow solid, used in chemicals." },
  { number: 17, symbol: "Cl", name: "Chlorine", mass: "35.45", fact: "Used to disinfect water." },
  { number: 18, symbol: "Ar", name: "Argon", mass: "39.948", fact: "Inert gas in light bulbs." },
  { number: 19, symbol: "K", name: "Potassium", mass: "39.098", fact: "Essential nutrient." },
  { number: 20, symbol: "Ca", name: "Calcium", mass: "40.078", fact: "Found in bones & teeth." },
  { number: 21, symbol: "Sc", name: "Scandium", mass: "44.956", fact: "Used in aerospace alloys." },
  { number: 22, symbol: "Ti", name: "Titanium", mass: "47.867", fact: "Strong, corrosion‑resistant." },
  { number: 23, symbol: "V", name: "Vanadium", mass: "50.942", fact: "Used in steel alloys." },
  { number: 24, symbol: "Cr", name: "Chromium", mass: "51.996", fact: "Gives shine to stainless steel." },
  { number: 25, symbol: "Mn", name: "Manganese", mass: "54.938", fact: "Used in steel production." },
  { number: 26, symbol: "Fe", name: "Iron", mass: "55.845", fact: "Most used industrial metal." },
  { number: 27, symbol: "Co", name: "Cobalt", mass: "58.933", fact: "Used in batteries & pigments." },
  { number: 28, symbol: "Ni", name: "Nickel", mass: "58.693", fact: "Resistant to corrosion." },
  { number: 29, symbol: "Cu", name: "Copper", mass: "63.546", fact: "Excellent electrical conductor." },
  { number: 30, symbol: "Zn", name: "Zinc", mass: "65.38", fact: "Used for galvanizing." },
  { number: 31, symbol: "Ga", name: "Gallium", mass: "69.723", fact: "Melts in your hand." },
  { number: 32, symbol: "Ge", name: "Germanium", mass: "72.630", fact: "Used in fiber optics." },
  { number: 33, symbol: "As", name: "Arsenic", mass: "74.922", fact: "Toxic metalloid." },
  { number: 34, symbol: "Se", name: "Selenium", mass: "78.971", fact: "Used in photocells." },
  { number: 35, symbol: "Br", name: "Bromine", mass: "79.904", fact: "Only liquid nonmetal." },
  { number: 36, symbol: "Kr", name: "Krypton", mass: "83.798", fact: "Used in flash lamps." },
  { number: 37, symbol: "Rb", name: "Rubidium", mass: "85.468", fact: "Highly reactive metal." },
  { number: 38, symbol: "Sr", name: "Strontium", mass: "87.62", fact: "Used in fireworks." },
  { number: 39, symbol: "Y", name: "Yttrium", mass: "88.906", fact: "Used in LEDs." },
  { number: 40, symbol: "Zr", name: "Zirconium", mass: "91.224", fact: "Heat‑resistant metal." },
  { number: 41, symbol: "Nb", name: "Niobium", mass: "92.906", fact: "Used in magnets & steel." },
  { number: 42, symbol: "Mo", name: "Molybdenum", mass: "95.95", fact: "Strengthens steel." },
  { number: 43, symbol: "Tc", name: "Technetium", mass: "98", fact: "Only radioactive stable isotope element." },
  { number: 44, symbol: "Ru", name: "Ruthenium", mass: "101.07", fact: "Used in electronics." },
  { number: 45, symbol: "Rh", name: "Rhodium", mass: "102.91", fact: "Very rare precious metal." },
  { number: 46, symbol: "Pd", name: "Palladium", mass: "106.42", fact: "Used in catalytic converters." },
  { number: 47, symbol: "Ag", name: "Silver", mass: "107.87", fact: "Best electrical conductor." },
  { number: 48, symbol: "Cd", name: "Cadmium", mass: "112.41", fact: "Toxic heavy metal." },
  { number: 49, symbol: "In", name: "Indium", mass: "114.82", fact: "Soft, malleable metal." },
  { number: 50, symbol: "Sn", name: "Tin", mass: "118.71", fact: "Used in solder." },
  { number: 51, symbol: "Sb", name: "Antimony", mass: "121.76", fact: "Used in flame retardants." },
  { number: 52, symbol: "Te", name: "Tellurium", mass: "127.60", fact: "Used in thermoelectric devices." },
  { number: 53, symbol: "I", name: "Iodine", mass: "126.90", fact: "Essential nutrient." },
  { number: 54, symbol: "Xe", name: "Xenon", mass: "131.29", fact: "Used in headlights." },
  { number: 55, symbol: "Cs", name: "Cesium", mass: "132.91", fact: "Used in atomic clocks." },
  { number: 56, symbol: "Ba", name: "Barium", mass: "137.33", fact: "Used in medical imaging." },
  { number: 57, symbol: "La", name: "Lanthanum", mass: "138.91", fact: "Used in camera lenses." },
  { number: 58, symbol: "Ce", name: "Cerium", mass: "140.12", fact: "Used in catalytic processes." },
  { number: 59, symbol: "Pr", name: "Praseodymium", mass: "140.91", fact: "Used in magnets." },
  { number: 60, symbol: "Nd", name: "Neodymium", mass: "144.24", fact: "Strong permanent magnets." },
  { number: 61, symbol: "Pm", name: "Promethium", mass: "145", fact: "Radioactive rare earth." },
  { number: 62, symbol: "Sm", name: "Samarium", mass: "150.36", fact: "Used in magnets." },
  { number: 63, symbol: "Eu", name: "Europium", mass: "151.96", fact: "Used in TV phosphor." },
  { number: 64, symbol: "Gd", name: "Gadolinium", mass: "157.25", fact: "Used in MRI contrast." },
  { number: 65, symbol: "Tb", name: "Terbium", mass: "158.93", fact: "Used in green phosphors." },
  { number: 66, symbol: "Dy", name: "Dysprosium", mass: "162.50", fact: "Used in magnets." },
  { number: 67, symbol: "Ho", name: "Holmium", mass: "164.93", fact: "Used in lasers." },
  { number: 68, symbol: "Er", name: "Erbium", mass: "167.26", fact: "Used in fiber optics." },
  { number: 69, symbol: "Tm", name: "Thulium", mass: "168.93", fact: "Rare lanthanide." },
  { number: 70, symbol: "Yb", name: "Ytterbium", mass: "173.05", fact: "Used in alloys." },
  { number: 71, symbol: "Lu", name: "Lutetium", mass: "174.97", fact: "Dense rare metal." },
  { number: 72, symbol: "Hf", name: "Hafnium", mass: "178.49", fact: "Used in nuclear reactors." },
  { number: 73, symbol: "Ta", name: "Tantalum", mass: "180.95", fact: "Used in electronics." },
  { number: 74, symbol: "W", name: "Tungsten", mass: "183.84", fact: "Highest melting point." },
  { number: 75, symbol: "Re", name: "Rhenium", mass: "186.21", fact: "Very rare high‑temp metal." },
  { number: 76, symbol: "Os", name: "Osmium", mass: "190.23", fact: "Densest natural element." },
  { number: 77, symbol: "Ir", name: "Iridium", mass: "192.22", fact: "Very corrosion‑resistant." },
  { number: 78, symbol: "Pt", name: "Platinum", mass: "195.08", fact: "Used in jewelry." },
  { number: 79, symbol: "Au", name: "Gold", mass: "196.97", fact: "Valuable metal." },
  { number: 80, symbol: "Hg", name: "Mercury", mass: "200.59", fact: "Liquid at room temp." },
  { number: 81, symbol: "Tl", name: "Thallium", mass: "204.38", fact: "Toxic heavy metal." },
  { number: 82, symbol: "Pb", name: "Lead", mass: "207.2", fact: "Toxic metal." },
  { number: 83, symbol: "Bi", name: "Bismuth", mass: "208.98", fact: "Low toxicity." },
  { number: 84, symbol: "Po", name: "Polonium", mass: "209", fact: "Radioactive." },
  { number: 85, symbol: "At", name: "Astatine", mass: "210", fact: "Extremely rare." },
  { number: 86, symbol: "Rn", name: "Radon", mass: "222", fact: "Radioactive gas." },
  { number: 87, symbol: "Fr", name: "Francium", mass: "223", fact: "Very rare radioactive." },
  { number: 88, symbol: "Ra", name: "Radium", mass: "226", fact: "Glows in dark." },
  { number: 89, symbol: "Ac", name: "Actinium", mass: "227", fact: "Radioactive." },
  { number: 90, symbol: "Th", name: "Thorium", mass: "232.04", fact: "Used in reactors." },
  { number: 91, symbol: "Pa", name: "Protactinium", mass: "231.04", fact: "Rare radioactive." },
  { number: 92, symbol: "U", name: "Uranium", mass: "238.03", fact: "Nuclear fuel." },
  { number: 93, symbol: "Np", name: "Neptunium", mass: "237", fact: "Radioactive actinide." },
  { number: 94, symbol: "Pu", name: "Plutonium", mass: "244", fact: "Used in nuclear weapons." },
  { number: 95, symbol: "Am", name: "Americium", mass: "243", fact: "In smoke detectors." },
  { number: 96, symbol: "Cm", name: "Curium", mass: "247", fact: "Synthetic actinide." },
  { number: 97, symbol: "Bk", name: "Berkelium", mass: "247", fact: "Synthetic." },
  { number: 98, symbol: "Cf", name: "Californium", mass: "251", fact: "Used in neutron sources." },
  { number: 99, symbol: "Es", name: "Einsteinium", mass: "252", fact: "Named after Einstein." },
  { number: 100, symbol: "Fm", name: "Fermium", mass: "257", fact: "Synthetic." },
  { number: 101, symbol: "Md", name: "Mendelevium", mass: "258", fact: "Named after Mendeleev." },
  { number: 102, symbol: "No", name: "Nobelium", mass: "259", fact: "Synthetic element." },
  { number: 103, symbol: "Lr", name: "Lawrencium", mass: "266", fact: "Synthetic." },
  { number: 104, symbol: "Rf", name: "Rutherfordium", mass: "267", fact: "Superheavy." },
  { number: 105, symbol: "Db", name: "Dubnium", mass: "268", fact: "Unstable." },
  { number: 106, symbol: "Sg", name: "Seaborgium", mass: "269", fact: "Named after Seaborg." },
  { number: 107, symbol: "Bh", name: "Bohrium", mass: "270", fact: "Superheavy." },
  { number: 108, symbol: "Hs", name: "Hassium", mass: "277", fact: "Very unstable." },
  { number: 109, symbol: "Mt", name: "Meitnerium", mass: "278", fact: "Superheavy." },
  { number: 110, symbol: "Ds", name: "Darmstadtium", mass: "281", fact: "Superheavy." },
  { number: 111, symbol: "Rg", name: "Roentgenium", mass: "282", fact: "Named after Roentgen." },
  { number: 112, symbol: "Cn", name: "Copernicium", mass: "285", fact: "Superheavy." },
  { number: 113, symbol: "Nh", name: "Nihonium", mass: "286", fact: "Named after Japan." },
  { number: 114, symbol: "Fl", name: "Flerovium", mass: "289", fact: "Superheavy." },
  { number: 115, symbol: "Mc", name: "Moscovium", mass: "290", fact: "Named after Moscow." },
  { number: 116, symbol: "Lv", name: "Livermorium", mass: "293", fact: "Superheavy." },
  { number: 117, symbol: "Ts", name: "Tennessine", mass: "294", fact: "Halogen‑like." },
  { number: 118, symbol: "Og", name: "Oganesson", mass: "294", fact: "Noble gas, extremely unstable." }
];

const container = document.getElementById("elementContainer");

function displayElements(filter = "") {
  container.innerHTML = "";
  elements
    .filter(
      (el) =>
        el.name.toLowerCase().includes(filter.toLowerCase()) ||
        el.symbol.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach((el) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
            <div class='atomic'>${el.number}</div>
            <div class='symbol'>${el.symbol}</div>
            <div class='name'>${el.name}</div>
            <div class='mass'>Mass: ${el.mass}</div>
            <small>${el.fact}</small>
        `;
      container.appendChild(card);
    });
}

document
  .getElementById("searchBox")
  .addEventListener("input", (e) => {
    displayElements(e.target.value);
  });

displayElements();
