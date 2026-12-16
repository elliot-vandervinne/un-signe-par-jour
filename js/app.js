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

    console.log(data[numero].titre);
    return fetch(
      "https://fr.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(data[numero].titre),
    )
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error(
            "Erreur lors de la récupération des données Wikipedia.",
          );
        }
      })
      .then((wikiData) => {
        document.getElementById("titre").textContent = data[numero].titre;
        document.getElementById("texte").textContent = wikiData.extract;
        document.getElementById("description").textContent = wikiData.description;
        document.getElementById("image").src = wikiData.thumbnail?.source || "";
        document.getElementById("image").hidden = !wikiData.thumbnail?.source;
        document.getElementById("lien").href = wikiData.content_urls?.desktop?.page || "";
      });
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
    document.getElementById("texte").textContent =
      "Erreur lors de la récupération des données.";
  });
