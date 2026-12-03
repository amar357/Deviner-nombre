let nombreSecret;
let compteur = 0;
let termine = false;

function nouvellePartie() {
    nombreSecret = Math.floor(Math.random() * 100) + 1;
    compteur = 0;
    termine = false;

    document.getElementById("count").textContent = 0;
    document.getElementById("message").textContent = "Bonne chance !";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;

}
function verifier() {

    if (termine) return;

    let n = Number(document.getElementById("guess").value);

    if ( n < 1 || n > 100) {
        document.getElementById("message").textContent = "Entre un nombre entre 1 et 100 !";
        return;
    }
    compteur++;
    document.getElementById("count").textContent = compteur;

    if (n === nombreSecret) {
        document.getElementById("message").textContent ="Bravo ! Tu as trouvé le nombre "+nombreSecret;
        termine = true;
        document.getElementById("guess").disabled = true;
    } else if (n > nombreSecret) {
        document.getElementById("message").textContent ="⬇️ Le nombre recherché est plus petit que"+n;
    } else {
        document.getElementById("message").textContent = "⬆️ Le nombre recherché est plus grand que "+n;
    }
    document.getElementById("guess").value = "";
 }

function recommencer() {
    nouvellePartie();
    }
document.getElementById("guess").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        verifier();
    }
});
nouvellePartie();
