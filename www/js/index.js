// js/index.js
import { AppController } from './controllers/AppController.js';

// Initialiser l'application quand le document est prêt
$(document).ready(function () {
    console.log('Document prêt, démarrage de l\'application...');

    // Créer une instance du contrôleur principal
    window.app = new AppController();

    // Gérer les erreurs globales
    window.onerror = function (message, source, lineno, colno, error) {
        console.error('Erreur globale:', message, error);
        return false;
    };
});