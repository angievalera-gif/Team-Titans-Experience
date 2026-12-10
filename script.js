// declare your functions

function robinVideo() {
  document.getElementById("sound1").play();
  document.getElementById("ro").setAttribute("class", "light_red");
  document.getElementById("team").classList.add("hidden");
  document.getElementById("player").classList.remove("hidden");
  document.getElementById("player").src =
    "https://www.youtube.com/embed/OTTz-lYLxwk?si=kQQWq2F6laegp6-e";
}
function starVideo() {
  document.getElementById("sound1").play();
  document.getElementById("s").setAttribute("class", "hot_pink");
  document.getElementById("team").classList.add("hidden");
  document.getElementById("player").classList.remove("hidden");
  document.getElementById("player").src =
    "https://www.youtube.com/embed/Ydt8dLFcr7A?si=XPvoL1hWWVb_xill";
}
function cyborgVideo() {
  document.getElementById("sound1").play();
  document.getElementById("c").setAttribute("class", "light_blue");
  document.getElementById("team").classList.add("hidden");
  document.getElementById("player").classList.remove("hidden");
  document.getElementById("player").src =
    "https://www.youtube.com/embed/yMhdrM9b24Q?si=yRWiC3vZ7gjMu-Ee";
}
function beastVideo() {
  document.getElementById("sound1").play();
  document.getElementById("b").setAttribute("class", "light_green");
  document.getElementById("team").classList.add("hidden");
  document.getElementById("player").classList.remove("hidden");
  document.getElementById("player").src =
    "https://www.youtube.com/embed/z9yai305e90?si=Por5gKUPaYk2vHwU";
}
function ravenVideo() {
  document.getElementById("sound1").play();
  document.getElementById("r").setAttribute("class", "light_purple");
  document.getElementById("team").classList.add("hidden");
  document.getElementById("player").classList.remove("hidden");
  document.getElementById("player").src =
    "https://www.youtube.com/embed/yfHiWWs7xuk?si=ah5zye9nPgN_jvMW";
}

function robinText() {
  document.getElementById("sound1").play();
  document
    .getElementById("rob")
    .setAttribute("class", "column red center-text");
  document.getElementById("rob").innerHTML =
    "Robin: The fearless leader of the Titans!";
}
function starText() {
  document.getElementById("sound1").play();
  document
    .getElementById("star")
    .setAttribute("class", "column pink center-text");
  document.getElementById("star").innerHTML =
    "Starfire: A powerful alien princess!";
}
function cyborgText() {
  document.getElementById("sound1").play();
  document
    .getElementById("cy")
    .setAttribute("class", "column blue center-text");
  document.getElementById("cy").innerHTML = "Cyborg: Half human, half machine!";
}
function beastText() {
  document.getElementById("sound1").play();
  document
    .getElementById("best")
    .setAttribute("class", "column dark_green center-text");
  document.getElementById("best").innerHTML =
    "Beast Boy: The hero who transforms into animals!";
}
function ravText() {
  document.getElementById("sound1").play();
  document
    .getElementById("rav")
    .setAttribute("class", "column purple center-text");
  document.getElementById("rav").innerHTML =
    "Raven: A mysterious half demon hero who uses dark magic to save the day!";
}
