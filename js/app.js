let alerte = "L'article du jour n'est pas disponible. Vérifie ta connexion.";
fetch(
  "https://opensheet.elk.sh/1Sq59GOMNevGhye0TBewLwvP-P3LQoI5QBkAu-P_yBM0/signe",
)
  .then((response) => response.json())
  .then((data) => {
    const debut = new Date(2026, 11, 9);
    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    const ecart = aujourdhui - debut;
    const jours = Math.round(ecart / 86400000);
    const numero = jours % data.length;

        document.getElementById("titre").textContent = data[numero].titre;
    return fetch(
      "https://fr.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(data[numero].titre),
    )
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          if (response.status === 404) {
            alerte = "L'article du jour n'a pas été trouvé sur Wikipédia.";
          } else if (response.status === 429) {
            alerte = "Trop de requêtes : réessaie plus tard.";
          }
          throw new Error(
            "Erreur lors de la récupération des données Wikipedia.",
          );
        }
      })
      .then((wikiData) => {
const zone = document.getElementById("texte");
if (wikiData.type === "disambiguation") {
  zone.textContent = "Cette page présente plusieurs sujets.";
} else if (!wikiData.extract) {
  zone.textContent = "Cette page n'a pas encore de texte.";
} else {
  zone.textContent = wikiData.extract;
}
        document.getElementById("description").textContent = wikiData.description;
        document.getElementById("image").src = wikiData.thumbnail?.source || "";
        document.getElementById("image").hidden = !wikiData.thumbnail?.source;
        document.getElementById("lien").href = wikiData.content_urls?.desktop?.page || "";
      });
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
    document.getElementById("texte").textContent =
    alerte;
  });

  document.getElementById("carnet-form").addEventListener("submit", (event) => {
  event.preventDefault(); // sans ça, le navigateur recharge la page
  const note = document.getElementById("note").value;
  const titre = document.getElementById("titre").textContent;
  console.log(note);

const cle = localStorage.getItem("cle");
if (!cle) {
  document.getElementById("fiche-message").textContent = "Pas de clé : va dans Réglages.";
  return; // on s'arrête là, rien n'est envoyé
}
  const info = document.getElementById("fiche-message");
  const champ = document.getElementById("note");
fetch("api/carnet.php", {
  method: "POST",
  headers: { "Content-Type": "application/json", "X-Cle": cle },
  body: JSON.stringify({ titre: titre, note: note }),
})



  .then((response) => {
    if (response.status === 201) {
      info.textContent = "Gardé dans le carnet !";
      champ.value = "";
      afficherCarnet(); // met à jour la liste du carnet après l'ajout d'une note
    } else if (response.status === 401) {
      info.textContent = "Clé refusée : vérifie tes réglages.";
    } else {
      info.textContent = "Note refusée : vide ou trop longue.";
    }
  })  .catch(() => { info.textContent = "Erreur lors de l'envoi des données."; });
});                                

document.getElementById("reglages-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const champ = document.getElementById("cle-saisie");
  localStorage.setItem("cle", champ.value); // garde la valeur dans le navigateur
  champ.value = "";                         // vide le champ : la valeur ne reste pas affichée
  document.getElementById("reglages-message").textContent = "Clé enregistrée.";
});

function afficherCarnet() {
  fetch("api/carnet.php")
.then((response) => {
  const date = new Date(response.headers.get("Date"));
  document.getElementById("carnet-message").textContent =
    "Signes reçus le " + date.toLocaleString("fr-BE");
  return response.json();
})    .then((reponse) => {
      const liste = document.getElementById("carnet-liste");
      liste.textContent = ""; // vide la liste avant de la remplir
      reponse.data.forEach((signe) => {
        const li = document.createElement("li"); // crée un <li> vide
        li.textContent = signe.titre + " : " + signe.note + " (" + signe.garde_le + ")"; // y met du texte
        liste.append(li); // l'ajoute dans la liste
      });
    })
    .catch(() => {
      document.getElementById("carnet-message").textContent = "Pas de réseau : liste indisponible.";
    });
}
afficherCarnet(); // une première fois, à l'ouverture de la page

document.querySelectorAll("[data-ecran]").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    document.querySelectorAll("section").forEach((section) => {
      section.hidden = section.id !== bouton.dataset.ecran;
    });
  });
});

if ("serviceWorker" in navigator) {
  const premiereVisite = !navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (premiereVisite) {
      location.reload();
    }
  });
  navigator.serviceWorker.register("sw.js");
}

document.getElementById("partager").addEventListener("click", () => {
  const titre = document.getElementById("titre").textContent;
  const lien = document.getElementById("lien").href;
  if (!lien) {
    document.getElementById("partager-message").textContent = "Pas de lien à partager.";
    return;
  }

  function copierSigne() {
    navigator.clipboard.writeText(lien).then(() => {
      document.getElementById("partager-message").textContent = "Adresse copiée.";
    });
  }
  const tactile = matchMedia("(pointer: coarse)").matches;

  if (navigator.share && tactile) {
    navigator.share({ title: titre, url: lien }).catch(() => {});
  } else {
    copierSigne();
  }
});