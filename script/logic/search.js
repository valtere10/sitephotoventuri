// ✅ Nouveau search.js (adapté aux sous-dossiers nommés par élève)

let fichiersSportEtude = [];

export function chargerSuggestions(folderId) {
  const input = document.getElementById('nomEleve');
  const suggestions = document.createElement('div');
  suggestions.id = 'suggestions';
  suggestions.className = 'suggestions-box';
  input.parentNode.appendChild(suggestions);

  const apiKey = 'AIzaSyC0AQKoZJbqO54EdIBqcj_p91tJYlHPnqw'; // ← Mets ta vraie clé

  // Charger les sous-dossiers une seule fois
  if (fichiersSportEtude.length === 0) {
    fetch(`https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType='application/vnd.google-apps.folder'&key=${apiKey}&fields=files(id,name)`)
      .then(res => res.json())
      .then(data => {
        fichiersSportEtude = data.files;
      })
      .catch(err => {
        console.error("❌ Erreur lors du chargement des dossiers d'élèves :", err);
      });
  }

  input.addEventListener('input', () => {
    const valeur = input.value.toLowerCase().trim();
    suggestions.innerHTML = '';

    if (!valeur) return;

    const suggestionsTrouvees = fichiersSportEtude
      .filter(f => f.name.toLowerCase().includes(valeur))
      .slice(0, 6); // max 6 suggestions

    suggestionsTrouvees.forEach(fichier => {
      const nomLisible = fichier.name
        .replace(/_/g, ' ')
        .replace(/ Venturi/i, '')
        .trim();

      const div = document.createElement('div');
      div.className = 'suggestion-item';
      div.textContent = nomLisible;
      div.addEventListener('click', () => {
        const encodedNom = encodeURIComponent(fichier.name);
        window.location.href = `photos.html?id=${fichier.id}&secteur=Sport-Étude&nom=${encodedNom}`;
      });
      suggestions.appendChild(div);
    });
  });
}