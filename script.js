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

window.onload = (e) => {
  document.getElementById("line4").addEventListener("input", convartSeaLevel);
  document.getElementById("update-armaments").addEventListener("click", updateArmsList);
  updateArmsList();
}


