function convartSeaLevel() {
  const meterToFeetValue = 3.3
  const seaLevelMeters = document.getElementById("line4").value;
  const seaLevelFeet = Math.floor(seaLevelMeters * meterToFeetValue);
  document.getElementById("msl").textContent = seaLevelFeet;
}

function updateArmsList() {
  const armamentSelect = document.getElementById("armaments-list");
  const armamentInputs = document.querySelectorAll(".armament");
  const armamentValues = Array.from(armamentInputs).map(input => input.value);
  armamentSelect.innerHTML = "";
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "▼ 選択";
  armamentSelect.appendChild(defaultOption);
  armamentValues.forEach(value => {
    if (value.trim() !== "") {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      armamentSelect.appendChild(option);
    }
  });
}

function updateScript() {
  // const scriptTextArea = document.getElementById("script-textarea");

  const planeCallSign = document.getElementById("plane-callsign").value;
  const jtacCallSign = document.getElementById("jtac-callsign").value;

  if (!planeCallSign || !jtacCallSign) {
    return;
  }

  const armamentSelectValue = document.getElementById("armaments-list").value;
  if (armamentSelectValue) {
    updateGameplanScript(jtacCallSign, planeCallSign, armamentSelectValue);
  }

}

function updateGameplanScript(jtac, plane, armament) {
  const gameplanTextArea = document.getElementById("gameplan-area");
  gameplanTextArea.innerHtml = "";

  let toc = document.getElementById("type-of-control").toc.value;
  switch (toc) {
    case "1":
      toc = "Type 1 Control";
      break;
    case "2":
      toc = "Type 2 Control";
      break;
    case "3":
      toc = "Type 3 Control";
      break;
    default:
      toc = "Type 1 Control";
  }

  let moa = document.getElementById("methods-of-attack").moa.value;
  switch (moa) {
    case "bot":
      moa = "Bomb om Target"
      break;
    case "boc":
      moa = "Bomb on Coordinate"
      break;
    default:
      moa = "Bomb on Target"
  }
  
  let armamentsTimes = document.getElementById("armaments-times").value;

  const scripts = [];
  scripts.push(`${jtac}, ${plane}, Advice when ready for Gameplan.`)
  insertSeparator(scripts);
  scripts.push(`${toc}, ${moa}, ${armamentsTimes} times ${armament}. How copy?`);
  insertSeparator(scripts);
  scripts.push(`Good readback. Advice when ready for 9-line.`)
  insertSeparator(scripts);
  scripts.forEach (line => {
    gameplanTextArea.innerHTML += line + "<br>";
  })
  gameplanTextArea.innerHTML = "<p>" + gameplanTextArea.innerHTML + "</p>";
  console.log(scripts);
}

function insertSeparator(scriptArray) {
  const separator = "----------------------------------------";
  scriptArray.push(separator);
}

window.onload = (e) => {
  document.getElementById("line4").addEventListener("input", convartSeaLevel);
  document.getElementById("update-armaments").addEventListener("click", updateArmsList);
  updateArmsList();
  document.getElementById("generate-scripts").addEventListener("click", updateScript);
}


