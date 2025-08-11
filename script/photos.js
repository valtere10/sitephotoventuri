// photos.js (version moderne 2025)
const API_KEY = 'AIzaSyC0AQKoZJbqO54EdIBqcj_p91tJYlHPnqw';
const folderId = getParamURL('id');
const nomSecteur = getParamURL('secteur');
const nomEleve = getParamURL('nom');

const titre = document.getElementById('titre-galerie');
const gallery = document.getElementById('gallery');

// 🧰 Mise à jour du titre
if (nomEleve) {
  titre.innerText = `📸 Carte de ${decodeURIComponent(nomEleve)}`;
} else if (nomSecteur) {
  titre.innerText = `📸 Photos – ${nomSecteur}`;
} else {
  titre.innerText = '📸 Galerie Photos';
}

// ⭕ Loader initial
gallery.innerHTML = '<div class="loader"></div>';

// 🚀 Récupérer les fichiers du dossier Google Drive
fetch(`https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&key=${API_KEY}&fields=files(id,name,mimeType)`)
  .then(res => res.json())
  .then(data => {
    const fichiers = data.files.filter(file =>
      file.mimeType.startsWith('image/') || file.mimeType.startsWith('video/')
    );

    gallery.innerHTML = '';

    if (fichiers.length === 0) {
      gallery.innerHTML = '<p>❌ Aucune photo ou vidéo trouvée dans ce dossier.</p>';
      return;
    }

    fichiers.forEach(file => {
      const container = document.createElement('div');
      container.className = 'media-container';

      const media = document.createElement(file.mimeType.startsWith('image/') ? 'img' : 'video');
      media.src = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media&key=${API_KEY}`;
      media.alt = file.name;
      media.className = 'media-item';
      if (file.mimeType.startsWith('video/')) media.controls = true;

      const nom = document.createElement('p');
      nom.className = 'media-name';
      nom.textContent = file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' ');

      const btnDownload = document.createElement('a');
      btnDownload.href = media.src;
      btnDownload.download = file.name;
      btnDownload.className = 'btn-download';
      btnDownload.innerHTML = '<i class="fa fa-download"></i> Télécharger';

      const iconLoop = document.createElement('span');
      iconLoop.className = 'loop-icon';
      iconLoop.innerHTML = '↻'; // Unicode loop symbol

      const btnWrapper = document.createElement('div');
      btnWrapper.className = 'btn-container';
      btnWrapper.appendChild(btnDownload);
      btnWrapper.appendChild(iconLoop);

      container.appendChild(media);
      container.appendChild(nom);
      container.appendChild(btnWrapper);
      gallery.appendChild(container);
    });

    // Bouton retour dynamique
    const retourBtn = document.createElement('a');
    retourBtn.href = 'index.html';
    retourBtn.className = 'btn-retour';
    retourBtn.textContent = '⬅️ Retour à la sélection';
    gallery.appendChild(retourBtn);
  })
  .catch(err => {
    console.error(err);
    gallery.innerHTML = '<p>❌ Erreur lors du chargement des fichiers.</p>';
  });

// 🧰 Fonction utilitaire
function getParamURL(nom) {
  const params = new URLSearchParams(window.location.search);
  return params.get(nom) || '';
}
