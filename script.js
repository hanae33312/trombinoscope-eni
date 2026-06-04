let radioListe = document.querySelector("#liste");
let radioCarte = document.querySelector("#carte");
let table = document.querySelector("#table");
let conteneurCarte = document.querySelector("#conteneurCarte");
let theme = document.querySelector("#theme");

function changerAffichage(data) {
    if (radioCarte.checked) {
        afficherCarte(data);
        table.hidden = true;
        conteneurCarte.hidden = false;
        localStorage.setItem("affichage", "carte");
    } else {
        afficher(data);
        table.hidden = false;
        conteneurCarte.hidden = true;
        localStorage.setItem("affichage", "liste");
    }
}

if (radioListe && radioCarte && table && conteneurCarte) {
    fetch("../promo.json")
        .then(response => response.json())
        .then((data) => {

            let affichageSauvegarde = localStorage.getItem("affichage");

            if (affichageSauvegarde === "carte") {
                radioCarte.checked = true;
            } else {
                radioListe.checked = true;
            }

            changerAffichage(data);

            radioCarte.addEventListener("change", () => changerAffichage(data));
            radioListe.addEventListener("change", () => changerAffichage(data));
        });
}

function afficher(data) {
    let apprenants = data.apprenants;
    let tbody = document.querySelector("#tbody");
    tbody.textContent = "";

    apprenants.forEach(apprenant => {
        let tr = document.createElement("tr");

        let tdNom = document.createElement("td");
        let tdPrenom = document.createElement("td");
        let tdVille = document.createElement("td");
        let tdDetails = document.createElement("td");

        let lien = document.createElement("a");
        lien.href = "#";
        lien.textContent = "Détails";

        tdNom.textContent = apprenant.nom;
        tdPrenom.textContent = apprenant.prenom;
        tdVille.textContent = apprenant.ville;

        tdDetails.appendChild(lien);

        tr.appendChild(tdNom);
        tr.appendChild(tdPrenom);
        tr.appendChild(tdVille);
        tr.appendChild(tdDetails);

        tbody.appendChild(tr);
    });
}

function afficherCarte(data) {
    conteneurCarte.textContent = "";

    let apprenants = data.apprenants;

    apprenants.forEach(apprenant => {
        let carte = document.createElement("article");
        carte.classList.add("carte");

        let nomComplet = document.createElement("h3");
        nomComplet.textContent = apprenant.nom + " " + apprenant.prenom;

        let ville = document.createElement("p");
        ville.textContent = apprenant.ville;

        let details = document.createElement("a");
        details.href = "#";
        details.textContent = "Détails";

        carte.appendChild(nomComplet);
        carte.appendChild(ville);
        carte.appendChild(details);

        conteneurCarte.appendChild(carte);
    });
}

/* mode sombre / clair */

let themeSauvegarde = localStorage.getItem("theme");

if (themeSauvegarde === "sombre") {
    document.body.classList.add("sombre");
}

if (theme) {
    if (themeSauvegarde) {
        theme.value = themeSauvegarde;
    }

    theme.addEventListener("change", function () {
        localStorage.setItem("theme", theme.value);

        if (theme.value === "sombre") {
            document.body.classList.add("sombre");
        } else {
            document.body.classList.remove("sombre");
        }
    });
}