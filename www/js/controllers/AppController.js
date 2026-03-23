// js/controllers/AppController.js
import { ContactModel } from '../models/ContactModel.js';
import { ContactController } from './ContactController.js';
import { HomeView } from '../views/HomeView.js';
import { ProfileView } from '../views/ProfileView.js';
import { AddContactView } from '../views/AddContactView.js';
import { EditContactView } from '../views/EditContactView.js';

export class AppController {
    constructor() {
        this.model = null;
        this.contactController = null;
        this.views = {};
        this.init();
    }

    init() {
        console.log('Initialisation de l\'application...');

        // Initialiser le modèle
        this.model = new ContactModel();

        // Initialiser le contrôleur de contacts
        this.contactController = new ContactController(this.model, this);

        // Initialiser les vues
        this.views.home = new HomeView(this.contactController);
        this.views.profile = new ProfileView(this.contactController);
        this.views.addContact = new AddContactView(this.contactController);
        this.views.editContact = new EditContactView(this.contactController);

        // Configurer l'application
        this.configureApp();
    }

    configureApp() {
        // Configurer les timeouts pour les requêtes AJAX
        $.ajaxSetup({
            timeout: 10000,
            cache: false
        });
    }

    notifyContactsChanged() {
        // Rafraîchir la vue d'accueil
        if (this.views.home) {
            this.views.home.refresh();
        }
    }

    showNotification(message, type = 'info') {
        if (this.views.home) {
            this.views.home.showNotification(message, type);
        }
    }
}