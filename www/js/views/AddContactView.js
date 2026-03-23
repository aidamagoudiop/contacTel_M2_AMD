// js/views/AddContactView.js
export class AddContactView {
    constructor(controller) {
        this.controller = controller;
        this.pageId = '#addContactPage';
        this.init();
    }

    init() {
        $(document).on('pagebeforeshow', this.pageId, () => {
            this.resetForm();
            this.bindEvents();
        });
    }

    bindEvents() {
        $('#addContactForm').off('submit').on('submit', (e) => {
            e.preventDefault();
            this.saveContact();
        });
    }

    saveContact() {
        const contactName = $('#contactName').val().trim();
        const contactPhone = $('#contactPhone').val().trim();
        const contactEmail = $('#contactEmail').val().trim();

        if (!contactName || !contactPhone) {
            alert('Veuillez remplir au moins le nom et le téléphone');
            return;
        }

        const contactData = {
            name: contactName,
            phone: contactPhone,
            email: contactEmail,
            organization: ''
        };

        const success = this.controller.addContact(contactData);
        if (success) {
            alert('Contact enregistré avec succès');
            this.resetForm();
            $.mobile.changePage('#homePage');
        } else {
            alert('Erreur lors de l\'enregistrement');
        }
    }

    resetForm() {
        $('#addContactForm')[0].reset();
    }
}