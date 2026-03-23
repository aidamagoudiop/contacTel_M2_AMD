// js/views/HomeView.js
export class HomeView {
    constructor(controller) {
        this.controller = controller;
        this.pageId = '#homePage';
        this.init();
    }

    init() {
        // Attendre que la page soit prête
        $(document).on('pagebeforeshow', this.pageId, () => {
            this.bindEvents();
            this.refresh();
        });
    }

    bindEvents() {
        $('#refreshContacts').off('click').on('click', () => {
            this.controller.refreshContacts();
        });

        // Délégation d'événements pour les clics sur les contacts
        $('#contactList').off('click', 'a').on('click', 'a', (e) => {
            const contactId = $(e.currentTarget).data('contact-id');
            this.controller.showContactProfile(contactId);
        });
    }

    render(contacts) {
        if (!contacts || contacts.length === 0) {
            $('#contactList').html('<li>Aucun contact trouvé</li>').listview('refresh');
            return;
        }

        let contactItems = '';
        for (let contact of contacts) {
            const displayName = contact.displayName || 'Nom inconnu';
            const phoneNumber = (contact.phoneNumbers && contact.phoneNumbers[0]) ?
                contact.phoneNumbers[0].value : 'Pas de numéro';
            const photo = (contact.photos && contact.photos[0]) ?
                contact.photos[0].value : 'img/contact.jpg';

            contactItems += `
                <li>
                    <a href="#profilePage" data-contact-id="${contact.id}">
                        <img src="${photo}">
                        <h2>${this.escapeHtml(displayName)}</h2>
                        <p>${this.escapeHtml(phoneNumber)}</p>
                    </a>
                </li>
            `;
        }

        $('#contactList').html(contactItems).listview('refresh');
    }

    refresh() {
        const contacts = this.controller.getAllContacts();
        this.render(contacts);
    }

    showNotification(message, type = 'info') {
        let notificationClass = 'ui-bar';
        switch (type) {
            case 'success':
                notificationClass += ' ui-bar-b';
                break;
            case 'error':
                notificationClass += ' ui-bar-red';
                break;
            case 'warning':
                notificationClass += ' ui-bar-yellow';
                break;
            default:
                notificationClass += ' ui-bar-a';
        }

        const $notification = $(`<div class="${notificationClass}" style="position: fixed; top: 0; left: 0; right: 0; z-index: 9999; text-align: center; padding: 10px;">${message}</div>`);
        $('body').append($notification);

        setTimeout(() => {
            $notification.fadeOut(500, function () {
                $(this).remove();
            });
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}