function convartSeaLevel() {
  const seaLevelMeters = document.getElementById("line4").value;
  const seaLevelFeet = Math.floor(seaLevelMeters * 3.3);
  document.getElementById("msl").textContent = seaLevelFeet;
}

function updateArmsList() {
  const armamentSelect = document.getElementById("armaments-list");
  
}

window.onload = (e) => {
  document.getElementById("line4").addEventListener("input", convartSeaLevel);


}


