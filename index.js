import { products } from "../data.js";

const root = document.querySelector("#root");

const markup = products
  .map(
    p => `
      <div class="product">
        <h3>${p.name} — $${p.price}</h3>
        <p>${p.description}</p>
      </div>
    `
  )
  .join("");

root.innerHTML = markup;