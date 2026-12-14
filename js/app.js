fetch('https://opensheet.elk.sh/1Sq59GOMNevGhye0TBewLwvP-P3LQoI5QBkAu-P_yBM0/signe')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });