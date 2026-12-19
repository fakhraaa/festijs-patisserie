// Les scènes sont écrites une seule fois, dans data/scenes.js
import { scenes } from "./programme.js";

document.querySelector("#scenes").innerHTML = scenes
  .map((s) => `<li><h3>${s.fiche()}</h3><p>${s.description}</p></li>`)
  .join("");
