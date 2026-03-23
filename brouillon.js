function getContactsFromAPI() {

    
    $.mobile.loading('show', {
        text: 'Chargement des contacts...',
        textVisible: true
    });

    $.ajax({
        url: "http://localhost/api/contacts.json",
        method: "GET",
        dataType: "json",

        success: function (data) {

            $.mobile.loading('hide');

            allContacts = data;

            showContacts(allContacts);

            localStorage.setItem("contacts", JSON.stringify(allContacts));
        },

        error: function () {

            $.mobile.loading('hide');

            alert("Impossible de récupérer les contacts depuis l'API");
        }
    });

}








function onDeviceReady() {
    console.log('Appareil prêt');

    // Charger les contacts au démarrage

    // getContacts();
    loadDemoContacts();
    // getContactsFromAPI();

    // Événement pour rafraîchir la liste des contacts
    $('#refreshContacts').on('click', function () {
        // getContacts();
        // getContactsFromAPI();
        loadDemoContacts();
    });

    // Gestionnaire pour le formulaire d'ajout de contact
    $('#addContactForm').on('submit', function (e) {
        e.preventDefault();
        saveContact();
    });

    // Gestionnaire pour l'affichage de la page de profil
    $(document).on('pagebeforeshow', '#profilePage', function () {
        const contactId = sessionStorage.getItem('currentContactId');
        if (contactId) {
            getContact(contactId);
        }
    });

    // Vérifier si le plugin Contacts est disponible
    if (!navigator.contacts) {
        showError('Le plugin Contacts n\'est pas disponible. Utilisation du mode démo.');
        loadDemoContacts();
    }
}