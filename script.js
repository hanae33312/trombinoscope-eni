fetch("promo.json")
.then(response => response.json())
.then((data)=>afficher(data))
function afficher(data){
    let apprenants = data.apprenants
    let tbody = document.querySelector("#tbody")
    tbody.textContent = ""
    apprenants.forEach(apprenant => { 
        console.log(apprenant.nom);
        console.log(apprenant.prenom);
        console.log(apprenant.ville);
        
        let tr = document.createElement("tr");
        let tdNom = document.createElement("td");
        let tdPrenom = document.createElement("td");
        let tdVille = document.createElement("td");
        let tdDetails = document.createElement("td");
        let lien = document.createElement("a")
            
            lien.href="#";
            tdDetails.appendChild(lien)

        tdNom.textContent = apprenant.nom;
        tdPrenom.textContent = apprenant.prenom;
        tdVille.textContent = apprenant.ville;
        lien.textContent = "Détails";

        tr.appendChild(tdNom);
        tr.appendChild(tdPrenom);
        tr.appendChild(tdVille);
        tr.appendChild(tdDetails);
        
        tbody.appendChild(tr);
    })
}
