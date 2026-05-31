/**
 * Helper to fetch private/secure files using the current authentication token
 * and open them in a new browser tab using a temporary object URL.
 * 
 * @param {string} url - The secure endpoint URL for the file.
 * @param {string} filename - Fallback display filename or title (optional).
 */
export const viewSecureFile = async (url, filename = 'document') => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Vous devez être connecté pour accéder à ce fichier.");
      return;
    }

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("Accès refusé. Vous n'avez pas la permission de consulter ce document.");
      } else if (response.status === 404) {
        throw new Error("Le fichier demandé n'existe pas ou a été supprimé.");
      } else {
        throw new Error(`Erreur de chargement (${response.status})`);
      }
    }

    // Convert response to blob
    const blob = await response.blob();
    
    // Create an object URL representing the blob
    const objectUrl = URL.createObjectURL(blob);
    
    // Open in new tab
    const newTab = window.open(objectUrl, '_blank');
    if (!newTab) {
      alert("Le bloqueur de fenêtres pop-up a bloqué l'ouverture du document. Veuillez autoriser les pop-ups pour ce site.");
    }
  } catch (error) {
    console.error("Error displaying secure file:", error);
    alert(`Erreur : ${error.message || "Impossible d'ouvrir le document."}`);
  }
};
