
//Recuperation des elements HTML pour une manipulation en Javascript
const formulaireTransfert = document.getElementById("transfertForm");
const confirmationTransfert = document.getElementById("confirmationTransfert");
const pDetail = document.getElementById("details");


formulaireTransfert.addEventListener("submit", (e) => {
    e.preventDefault();

    const phoneNumber = document.getElementById("phone").value;
    const montant = document.getElementById("montant").value;
    const motif = document.getElementById("motif").value||"Aucun Motif";

    pDetail.innerHTML="Vous avez transferer  "+ montant + " à "+phoneNumber + "<br> Motif : " + motif;

    confirmationTransfert.classList.remove("hidden");

})