// js/models/ContactModel.js
export class ContactModel {
    constructor() {
        this.contacts = [];
        this.storageKey = 'contacts';
        this.loadFromStorage();
    }

    // Charger les contacts depuis localStorage
    loadFromStorage() {
        const storedContacts = localStorage.getItem(this.storageKey);
        if (storedContacts) {
            this.contacts = JSON.parse(storedContacts);
        } else {
            this.loadDemoContacts();
        }
    }

    // Charger les contacts de démonstration
    loadDemoContacts() {
        this.contacts = [
            {
                id: '1',
                displayName: 'Maimouna Fall',
                phoneNumbers: [{ type: 'mobile', value: '77 528 94 01' }],
                emails: [{ type: 'personal', value: 'maimouna.fall@gmail.com' }],
                photos: [{ value: 'img/avatar1.jpg' }],
                organizations: [{ name: 'Entreprise ABC' }],
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                displayName: 'Sophie Sane',
                phoneNumbers: [{ type: 'mobile', value: '78 620 61 99' }],
                emails: [{ type: 'personal', value: 'sophie.sane@gmail.com' }],
                photos: [{ value: 'img/avatar3.png' }],
                organizations: [{ name: 'Entreprise XYZ' }],
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                displayName: 'Ibrahima Gueye',
                phoneNumbers: [{ type: 'mobile', value: '75 972 47 17' }],
                emails: [{ type: 'personal', value: 'Ibou@gmail.com' }],
                photos: [{ value: 'img/avatar2.png' }],
                organizations: [{ name: 'Entreprise YQO' }],
                createdAt: new Date().toISOString()
            }
        ];
        this.saveToStorage();
    }

    // Sauvegarder dans localStorage
    saveToStorage() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.contacts));
    }

    // Récupérer tous les contacts
    getAllContacts() {
        return [...this.contacts];
    }

    // Récupérer un contact par son ID
    getContactById(id) {
        return this.contacts.find(contact => contact.id == id);
    }

    // Ajouter un contact
    addContact(contactData) {
        const newContact = {
            id: Date.now().toString(),
            displayName: contactData.name,
            phoneNumbers: [{ type: 'mobile', value: contactData.phone }],
            emails: contactData.email ? [{ type: 'personal', value: contactData.email }] : [],
            photos: [{ value: 'img/contact.jpg' }],
            organizations: [{ name: contactData.organization || '' }],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.contacts.push(newContact);
        this.saveToStorage();
        return newContact;
    }

    // Mettre à jour un contact
    updateContact(id, contactData) {
        const index = this.contacts.findIndex(contact => contact.id == id);
        if (index !== -1) {
            this.contacts[index].displayName = contactData.name;
            this.contacts[index].phoneNumbers[0].value = contactData.phone;
            this.contacts[index].emails = contactData.email ?
                [{ type: 'personal', value: contactData.email }] : [];
            this.contacts[index].organizations[0].name = contactData.organization || '';
            this.contacts[index].updatedAt = new Date().toISOString();

            this.saveToStorage();
            return this.contacts[index];
        }
        return null;
    }

    // Supprimer un contact
    deleteContact(id) {
        const index = this.contacts.findIndex(contact => contact.id == id);
        if (index !== -1) {
            this.contacts.splice(index, 1);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    // Récupérer depuis l'API
    async fetchFromAPI() {
        try {
            const response = await fetch('contacts.json');
            const data = await response.json();
            this.contacts = data;
            this.saveToStorage();
            return this.contacts;
        } catch (error) {
            console.error('Erreur API:', error);
            throw error;
        }
    }
}