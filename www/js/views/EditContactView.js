// js/views/EditContactView.js
export class EditContactView {
    constructor(controller) {
        this.controller = controller;
        this.pageId = '#editContactPage';
        this.currentContactId = null;
        this.init();
    }

    init() {
        $(document).on('pagebeforeshow', this.pageId, () => {
            this.currentContactId = sessionStorage.getItem('currentContactId');
            if (this.currentContactId) {
                this.loadContactData();
            }
            this.bindEvents();
        });
    }

    bindEvents() {
        $('#editContactForm').off('submit').on('submit', (e) => {
            e.preventDefault();
            this.updateContact();
        });
    }

    loadContactData() {
        const contact = this.controller.getContactById(this.currentContactId);
        if (contact) {
            $('#editContactId').val(contact.id);
            $('#editContactName').val(contact.displayName);
            $('#editContactPhone').val(contact.phoneNumbers[0]?.value || '');
            $('#editContactEmail').val(contact.emails[0]?.value || '');
        }
    }

    updateContact() {
        const id = $('#editContactId').val();
        const name = $('#editContactName').val().trim();
        const phone = $('#editContactPhone').val().trim();
        const email = $('#editContactEmail').val().trim();

        if (!name || !phone) {
            alert('Le nom et le téléphone sont requis');
            return;
        }

        const contactData = {
            name: name,
            phone: phone,
            email: email,
            organization: ''
        };

        const success = this.controller.updateContact(id, contactData);
        if (success) {
            alert('Contact modifié avec succès');
            $.mobile.changePage('#profilePage');
        } else {
            alert('Erreur lors de la modification');
        }
    }
}