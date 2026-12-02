function setSeasonBackground(season) {
  let backgroundColor;

  switch (season) {
    case "봄":
      backgroundColor = "#e6ffed";
      break;
    case "여름":
      backgroundColor = "#e7f5ff";
      break;
    case "가을":
      backgroundColor = "#fff4e6";
      break;
    case "겨울":
      backgroundColor = "#1e293b";
      break;
  }

  document.body.style.backgroundColor = backgroundColor;
  document.getElementById("current-theme").innerHTML = season;
}

const imageArry = [
  "images/all.jpg",
  "images/spring.jpg",
  "images/summer.jpg",
  "images/autumn.jpg",
  "images/winter.jpg",
];

const descArry = ["사계절 통합 무드", "봄", "여름", "가을", "겨울"];
function drawimage() {
  const sel = document.getElementById("seasonselect");
  const img = document.getElementById("seasonimage");
  const desc = document.getElementById("seasondesc");
  const index = sel.selectedIndex;
  img.src = imageArry[index];
  desc.innerHTML = descArry[index];
}
