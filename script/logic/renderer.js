import {chargerSuggestions } from './search.js';

// Affiche les catégories (ex: U9 Féminin, U10 Féminin)
export function renderCategorieAvecSecteurs(data) {
  const gallery = document.getElementById('gallery');
  const titreSection = document.getElementById('titre-section');
  gallery.innerHTML = '';

  // Cas particulier : sport-étude
  if (data.length === 1 && data[0].folderId && data[0].titre.includes('Sport')) {
    const carte = data[0];
    titreSection.innerText = carte.titre;

    const card = document.createElement('div');
    card.className = 'card';
    card.style.backgroundImage = `url('${carte.image}')`;
    card.innerHTML = `
      <div class="overlay">
        <h2>${carte.titre}</h2>
        <div class="button-bar">${carte.texte}</div>
      </div>
    `;
    gallery.appendChild(card);

    const form = document.createElement('div');
    form.className = 'search-box';
    form.innerHTML = `
      <input type="text" id="nomEleve" placeholder="Entrez votre nom complet" />
      <div id="suggestions"></div>
      <button id="btn-chercher-carte">
        <i class="fa fa-search"></i> Voir ma carte
      </button>
      <div id="resultatCarte"></div>
    `;
    gallery.appendChild(form);

    // Suggestions en direct
    chargerSuggestions(carte.folderId);

    // Redirection vers photos.html au clic
    document.getElementById('btn-chercher-carte').addEventListener('click', () => {
      const nom = document.getElementById('nomEleve').value.trim();
      if (!nom) return;
      window.location.href = `photos.html?id=${carte.folderId}&nom=${encodeURIComponent(nom)}`;
    });

    return;
  }

  // Cas général
  data.forEach(categorie => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.backgroundImage = `url('${categorie.image}')`;
    card.innerHTML = `
      <div class="overlay">
        <h2>${categorie.titre}</h2>
        <div class="button-bar">${categorie.texte}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      renderSecteurs(categorie.secteurs, categorie.titre);
    });
    gallery.appendChild(card);
  });

  titreSection.innerText = '';
}


// 🧩 Affichage des secteurs (ex: Chicoutimi, Jonquière…)
function renderSecteurs(secteurs, titreCategorie = '') {
  const gallery = document.getElementById('gallery');
  const titreSection = document.getElementById('titre-section');
  gallery.innerHTML = '';
  titreSection.innerText = titreCategorie;

  Object.entries(secteurs).forEach(([nomSecteur, folderId]) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.backgroundImage = `url('img/secteurs/${nomSecteur}.jpg')`;
    card.innerHTML = `
      <div class="overlay">
        <h2>${nomSecteur}</h2>
        <div class="button-bar">Voir les photos</div>
      </div>
    `;
    card.addEventListener('click', () => {
      window.location.href = `photos.html?id=${folderId}&secteur=${nomSecteur}`;
    });
    gallery.appendChild(card);
  });

  titreSection.innerText = titreCategorie;
}


// 🧩 Pour les secteurs normaux (si jamais utilisé ailleurs)
export function afficherPhotosDrive(folderId, nomSecteur = '') {
  const apiKey = 'AIzaSyC0AQKoZJbqO54EdIBqcj_p91tJYlHPnqw'; // ✅ remplace par ta clé
  const gallery = document.getElementById('gallery');
  const titreSection = document.getElementById('titre-section');

  titreSection.innerText = nomSecteur ? `📸 ${nomSecteur}` : "📸 Photos";
  gallery.innerHTML = '<div class="loader"></div>';

  fetch(`https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&key=${apiKey}&fields=files(id,name,mimeType)`)
    .then(res => res.json())
    .then(data => {
      gallery.innerHTML = '';
      const images = data.files.filter(file => file.mimeType.startsWith('image/'));

      if (images.length === 0) {
        gallery.innerHTML = "<p>Aucune photo disponible pour ce secteur.</p>";
        return;
      }

      images.forEach(file => {
        const img = document.createElement('img');
        img.src = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media&key=${apiKey}`;
        img.alt = file.name;
        img.className = 'photo-drive';
        gallery.appendChild(img);
      });
    })
    .catch(err => {
      console.error(err);
      gallery.innerHTML = "<p>❌ Pas de photos disponibles pour le moment.</p>";
    });
}
