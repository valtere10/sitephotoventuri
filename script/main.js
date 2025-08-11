import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.154.0/build/three.module.js";
window.THREE = THREE;

import './background3d.js';
import './logic/search.js';
import { renderCategorieAvecSecteurs } from './logic/renderer.js';

import mixtes from './data/mixtes.js';
import filles from './data/filles.js';
import garcons from './data/garcons.js';
import sportetude from './data/sportetude.js';
import lsmav from './data/lsmav.js';
import evenements from './data/evenements.js';

const categories = {
  mixtes,
  filles,
  garcons,
  sportetude,
  lsmav,
  evenements
};

function afficherCategorie(type) {
  const data = categories[type];
  if (!data) return;
  renderCategorieAvecSecteurs(data);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-categorie]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.categorie;
      afficherCategorie(type);
    });
  });
});
