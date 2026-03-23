// js/views/ProfileView.js
export class ProfileView {
    constructor(controller) {
        this.controller = controller;
        this.pageId = '#profilePage';
        this.currentContactId = null;
        this.init();
    }

    init() {
        $(document).on('pagebeforeshow', this.pageId, () => {
            this.currentContactId = sessionStorage.getItem('currentContactId');
            if (this.currentContactId) {
                this.loadContactDetails();
            }
            this.bindEvents();
        });
    }

    bindEvents() {
        $('#editContactBtn').off('click').on('click', () => {
            if (this.currentContactId) {
                this.controller.editContact(this.currentContactId);
            }
        });

        // Ajouter l'événement pour le bouton de suppression
        $('#deleteContactBtn').off('click').on('click', () => {
            this.confirmDelete();
        });
    }

    confirmDelete() {
        // Afficher une boîte de dialogue de confirmation
        const confirmDelete = confirm('Êtes-vous sûr de vouloir supprimer ce contact ? Cette action est irréversible.');

        if (confirmDelete) {
            this.deleteContact();
        }
    }

    deleteContact() {
        if (this.currentContactId) {
            const success = this.controller.deleteContact(this.currentContactId);

            if (success) {
                // Effacer l'ID du contact stocké
                sessionStorage.removeItem('currentContactId');

                // Rediriger vers la page d'accueil
                $.mobile.changePage('#homePage');
            }
        }
    }

    loadContactDetails() {
        const contact = this.controller.getContactById(this.currentContactId);
        if (contact) {
            this.render(contact);
        } else {
            this.showError('Contact non trouvé');
            // Rediriger vers l'accueil si le contact n'existe plus
            setTimeout(() => {
                $.mobile.changePage('#homePage');
            }, 2000);
        }
    }

    render(contact) {
        const displayName = contact.displayName || 'Nom inconnu';
        const phoneNumber = (contact.phoneNumbers && contact.phoneNumbers[0]) ?
            contact.phoneNumbers[0].value : 'Non renseigné';
        const email = (contact.emails && contact.emails[0]) ?
            contact.emails[0].value : 'Non renseigné';
        const organization = (contact.organizations && contact.organizations[0]) ?
            contact.organizations[0].name : 'Non renseigné';
        const photo = (contact.photos && contact.photos[0]) ?
            contact.photos[0].value : 'img/contact-default.jpg';

        // Liste des numéros de téléphone
        let phoneNumbersList = '';
        if (contact.phoneNumbers && contact.phoneNumbers.length > 0) {
            for (let phone of contact.phoneNumbers) {
                phoneNumbersList += `<p><strong>${phone.type || 'Principal'}:</strong> ${this.escapeHtml(phone.value)}</p>`;
            }
        } else {
            phoneNumbersList = '<p>Aucun numéro</p>';
        }

        // Liste des emails
        let emailsList = '';
        if (contact.emails && contact.emails.length > 0) {
            for (let emailItem of contact.emails) {
                emailsList += `<p><strong>${emailItem.type || 'Principal'}:</strong> ${this.escapeHtml(emailItem.value)}</p>`;
            }
        } else {
            emailsList = '<p>Aucun email</p>';
        }

        const contactDetails = `
            <li>
                <img src="${photo}" style="max-width: 100px; max-height: 100px;">
                <h2>${this.escapeHtml(displayName)}</h2>
            </li>
            <li data-role="list-divider">Téléphone(s)</li>
            <li>${phoneNumbersList}</li>
            <li data-role="list-divider">Email(s)</li>
            <li>${emailsList}</li>
            <li data-role="list-divider">Organisation</li>
            <li><p>${this.escapeHtml(organization)}</p></li>
        `;

        $('#contactDetailList').html(contactDetails).listview('refresh');
    }

    showError(message) {
        alert(message);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}