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
    fetch(
        'https://fr.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(data[numero].titre)
    )
      .then((response) => response.json())
      .then((wikiData) => {
        document.getElementById("titre").textContent = data[numero].titre;
        document.getElementById("description").textContent = wikiData.extract;
      });
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
