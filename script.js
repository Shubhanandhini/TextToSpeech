let text = document.getElementById("text");
let voiceSearch = document.getElementById("voiceSearch");
let listen = document.getElementById("listen");
let pause = document.getElementById("pause");
let resume = document.getElementById("resume");
let voices = [];
function loadvoices() {
  voices = speechSynthesis.getVoices();
  voiceSearch.innerHTML = "";
  voices.forEach(function (voice, index) {
    const option = document.createElement("option");
    option.value = index;
    option.innerText = voice.name;
    voiceSearch.appendChild(option);
  });
}
loadvoices();
speechSynthesis.onvoiceschanged = loadvoices;
listen.addEventListener("click", function () {
  const speech = new SpeechSynthesisUtterance(text.value);
  speech.voice = voices[voiceSearch.value];
  speechSynthesis.speak(speech);
});
pause.addEventListener("click", function () {
  speechSynthesis.pause();
});
resume.addEventListener("click", function () {
  speechSynthesis.resume();
});