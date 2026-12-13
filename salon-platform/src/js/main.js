import "../style.css";

import { renderHeader } from "./components/header.js";
import { setupHeaderMenu } from "./components/header-menu.js";

import { renderHero } from "./components/hero.js";

document.querySelector('#app').innerHTML = `
    ${renderHeader()}

    <main>
        ${renderHero()}
    </main>
`;

setupHeaderMenu();
