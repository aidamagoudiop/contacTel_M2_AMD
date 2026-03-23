// js/controllers/ContactController.js
export class ContactController {
    constructor(model, appController) {
        this.model = model;
        this.appController = appController;
    }

    getAllContacts() {
        return this.model.getAllContacts();
    }

    getContactById(id) {
        return this.model.getContactById(id);
    }

    addContact(contactData) {
        try {
            const newContact = this.model.addContact(contactData);
            this.appController.notifyContactsChanged();
            return true;
        } catch (error) {
            console.error('Erreur ajout contact:', error);
            return false;
        }
    }

    updateContact(id, contactData) {
        try {
            const updatedContact = this.model.updateContact(id, contactData);
            if (updatedContact) {
                this.appController.notifyContactsChanged();
                return true;
            }
            return false;
        } catch (error) {
            console.error('Erreur modification contact:', error);
            return false;
        }
    }

    deleteContact(id) {
        try {
            const success = this.model.deleteContact(id);
            if (success) {
                this.appController.notifyContactsChanged();
                this.appController.showNotification('Contact supprimé avec succès', 'success');
                return true;
            }
            return false;
        } catch (error) {
            console.error('Erreur suppression contact:', error);
            this.appController.showNotification('Erreur lors de la suppression', 'error');
            return false;
        }
    }

    async refreshContactsFromAPI() {
        try {
            await this.model.fetchFromAPI();
            this.appController.notifyContactsChanged();
            return true;
        } catch (error) {
            console.error('Erreur rafraîchissement:', error);
            return false;
        }
    }

    showContactProfile(contactId) {
        sessionStorage.setItem('currentContactId', contactId);
        $.mobile.changePage('#profilePage');
    }

    editContact(contactId) {
        sessionStorage.setItem('currentContactId', contactId);
        $.mobile.changePage('#editContactPage');
    }
}