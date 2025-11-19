📄 Invoice Generator — React + Vite + Cypress Component Testing

Un générateur de factures moderne développé avec React, Vite, Zod, Bootstrap 5 et testé à 100% avec Cypress Component Testing.

Ce projet inclut :

✅ Formulaire dynamique de facture
✅ Calcul automatique des sous-totaux & total
✅ Aperçu de facture dans une modale
✅ Requête API mockée pour une facture distante
✅ Suite complète de tests Cypress (100% passing ✔)

🚀 Fonctionnalités principales
🧮 1. InvoiceForm

Formulaire complet avec validation Zod

Gestion dynamique des items : ajout / suppression

Calcul automatique du total

Messages d’erreur contextualisés

🧩 2. InvoiceItem

Mise à jour réactive du sous-total

Champs contrôlés pour prix et quantité

🪟 3. InvoiceModal

Affichage d’une facture locale

Chargement d’une facture distante via /api/invoice.json

États :

loading…

success

error

Couverture testée avec Cypress :

Mock réseau avec cy.intercept()

Testing du loading / success / error

🛠️ Technologies
Technologie	Rôle
React 18	UI
Vite	Dev server ultra-rapide
Bootstrap 5	Mise en forme
Zod	Validation
Cypress 13 (component testing)	Tests unitaires / intégration UI
Vitest (optionnel)	Exécuteur test interne
📦 Installation
git clone <url-du-repo>
cd invoice-generator-vite

npm install

▶️ Lancer le projet
npm run dev

🧪 Lancer les tests Cypress (Component Testing)
➤ Mode headless (CI friendly)
npm run ct:run

➤ Mode interface graphique
npm run ct:open

📂 Structure du projet
invoice-generator-vite/
│
├── src/
│   ├── components/
│   │   ├── InvoiceForm.jsx
│   │   ├── InvoiceItem.jsx
│   │   └── InvoiceModal.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
│   └── api/
│       └── invoice.json
│
└── cypress/
    ├── component/
    │   ├── InvoiceForm.cy.jsx
    │   ├── InvoiceItem.cy.jsx
    │   └── InvoiceModal.cy.jsx
    │
    ├── support/
    │   └── component.js
    └── component-index.html

🧪 Résultats des tests (TP2)

Tous les tests Cypress passent à 100% ✔

Spec	Tests	Passing	Failing
InvoiceForm.cy.jsx	2	✅	0
InvoiceItem.cy.jsx	1	✅	0
InvoiceModal.cy.jsx	2	✅	0
TOTAL	5	5	0
📁 API mockée

Le fichier est placé dans :

public/api/invoice.json


Exemple :

{
  "customer": "Remote Client",
  "items": [
    { "name": "Remote Item", "price": 30, "quantity": 2 }
  ],
  "total": 60
}

👨‍💻 Auteur

Yamen Najeh
Développeur Web Full Stack
AEC - Collège Ahuntsic

📝 Licence

Libre pour usage académique et personnel.