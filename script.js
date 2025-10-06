function convartSeaLevel() {
  const seaLevelMeters = document.getElementById("line4").value;
  document.getElementById("msl").textContent = materToFeet(seaLevelMeters);
}

function materToFeet(mater) {
  const meterToFeetValue = 3.3
  return Math.floor(mater * meterToFeetValue);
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
  console.log("Update Scripts");
  const planeCallSign = document.getElementById("plane-callsign").value;
  const jtacCallSign = document.getElementById("jtac-callsign").value;

  if (!planeCallSign || !jtacCallSign) {
    console.log("No CallSign");
    return;
  }

  const armamentSelectValue = document.getElementById("armaments-list").value;
  if (armamentSelectValue) {
    console.log("Update Gameplan");
    updateGameplanScript(jtacCallSign, planeCallSign, armamentSelectValue);
  }
  
  console.log("Update 9-Line");
  update9LineScript(jtacCallSign, planeCallSign);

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
  scripts.forEach (line => {
    gameplanTextArea.innerHTML += line + "<br>";
  })
  gameplanTextArea.innerHTML = "<p>" + gameplanTextArea.innerHTML + "</p>";
}

function update9LineScript(jtac, plane) {
  const nineLineTextArea = document.getElementById("9-line-area");
  nineLineTextArea.innerHTML = "";

  const line1 = document.getElementById("line1").value;
  const line2 = document.getElementById("line2").value;
  const line3 = document.getElementById("line3").value;
  const line4 = document.getElementById("line4").value;
  const line5 = document.getElementById("line5").value;
  const line6 = document.getElementById("line6s")
  const line6s = new FormData(line6);
  const line7 = document.getElementById("line7s")
  const line7s = new FormData(line7);
  const line8 = document.getElementById("line8s")
  const line8s = new FormData(line8);
  const line9 = document.getElementById("line9").value;

  let scripts = [];
  
  if (!line1) {
    scripts.push("Line 1 to 3 is N/A,");
  } else {
    scripts.push(`IP ${line1},`);
    scripts.push(`0${line2},`);
    scripts.push(`0${line3} maters,`);
    scripts.push(`0${materToFeet(line4)} feet MSL,`);
    scripts.push(`${line5},`);
    scripts.push(`${line6s.get("6-1")} - ${line6s.get("6-2")},`);
    
    if (line7s.get("7-isEnabled")) {
      let line7Scripts = "Mark with ";
      if (line7s.get("7-color")) {
        line7Scripts += `${line7s.get("7-color")} `;
      }
      line7Scripts += `${line7s.get("7-shape")},`;
    } else {
      line7Scripts = "No Mark,";
    }
    
    scripts.push(line7Scripts);
    scripts.push(`0${line8s.get("8-direction")}, ${line8s.get("8-distance")} maters,`);
    scripts.push(`${line9}.`);
    scripts.push(`How copy?.`);
    scripts.forEach (line => {
      nineLineTextArea.innerHTML += line + "<br>";
    });
    console.log(nineLineTextArea.innerHTML);
    console.log(scripts);
    nineLineTextArea.innerHTML = "<p>" + nineLineTextArea.innerHTML + "</p>";
  }
}


function insertSeparator(scriptArray) {
  const separator = "-----";
  scriptArray.push(separator);
}



window.onload = (e) => {
  document.getElementById("line4").addEventListener("input", convartSeaLevel);
  document.getElementById("update-armaments").addEventListener("click", updateArmsList);
  updateArmsList();
  document.getElementById("generate-scripts").addEventListener("click", updateScript);
}


