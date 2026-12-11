let labs = [
  { title: "Лабораторна робота №7", url: "https://vanaovcarenko488-a11y.github.io/Magic/" },
  { title: "Лабораторна робота №8", url: "https://vanaovcarenko488-a11y.github.io/laba8/" },
  { title: "Лабораторна робота №9", url: "https://vanaovcarenko488-a11y.github.io/LAB9/" },
  { title: "Лабораторна робота №10", url: "https://vanaovcarenko488-a11y.github.io/GabenDrop/" },
  { title: "Лабораторні роботи №11–12", url: "https://vanaovcarenko488-a11y.github.io/lb11-12/" }
];

let labLinks = document.getElementById("labLinks");

labs.forEach(function (lab) {
  let link = document.createElement("a");
  link.href = lab.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = lab.title;
  labLinks.appendChild(link);
});
