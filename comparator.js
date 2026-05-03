const players = {
    "messi": { name: "Lionel Messi", goals: 833, assists: 372, titles: 44, ballons: 8, matches: 1058, worldcups: 1, ucl: 4, yellows: 82, reds: 3, nationality: "Argentina" },
    "ronaldo": { name: "Cristiano Ronaldo", goals: 891, assists: 251, titles: 33, ballons: 5, matches: 1220, worldcups: 0, ucl: 5, yellows: 120, reds: 11, nationality: "Portugalia" },
    "pele": { name: "Pelé", goals: 762, assists: 369, titles: 37, ballons: 7, matches: 846, worldcups: 3, ucl: 0, yellows: 0, reds: 0, nationality: "Brazilia" },
    "maradona": { name: "Diego Maradona", goals: 345, assists: 188, titles: 12, ballons: 2, matches: 679, worldcups: 1, ucl: 0, yellows: 15, reds: 2, nationality: "Argentina" },
    "hagi": { name: "Gheorghe Hagi", goals: 283, assists: 125, titles: 18, ballons: 0, matches: 663, worldcups: 0, ucl: 0, yellows: 85, reds: 4, nationality: "România" },
    "cruyff": { name: "Johan Cruyff", goals: 401, assists: 170, titles: 22, ballons: 3, matches: 710, worldcups: 0, ucl: 3, yellows: 12, reds: 1, nationality: "Olanda" },
    "zidane": { name: "Zinedine Zidane", goals: 156, assists: 126, titles: 15, ballons: 1, matches: 797, worldcups: 1, ucl: 1, yellows: 80, reds: 14, nationality: "Franța" },
    "ronaldinho": { name: "Ronaldinho", goals: 266, assists: 166, titles: 13, ballons: 1, matches: 719, worldcups: 1, ucl: 1, yellows: 55, reds: 5, nationality: "Brazilia" },
    "r_nazario": { name: "Ronaldo Nazário", goals: 414, assists: 104, titles: 18, ballons: 2, matches: 616, worldcups: 2, ucl: 0, yellows: 22, reds: 1, nationality: "Brazilia" },
    "lewandowski": { name: "Robert Lewandowski", goals: 622, assists: 150, titles: 28, ballons: 0, matches: 890, worldcups: 0, ucl: 1, yellows: 50, reds: 2, nationality: "Polonia" },
    "mbappe": { name: "Kylian Mbappé", goals: 332, assists: 155, titles: 16, ballons: 0, matches: 450, worldcups: 1, ucl: 0, yellows: 35, reds: 3, nationality: "Franța" },
    "haaland": { name: "Erling Haaland", goals: 257, assists: 50, titles: 7, ballons: 0, matches: 300, worldcups: 0, ucl: 1, yellows: 15, reds: 0, nationality: "Norvegia" },
    "benzema": { name: "Karim Benzema", goals: 472, assists: 202, titles: 33, ballons: 1, matches: 895, worldcups: 0, ucl: 5, yellows: 12, reds: 0, nationality: "Franța" },
    "modric": { name: "Luka Modrić", goals: 120, assists: 160, titles: 32, ballons: 1, matches: 950, worldcups: 0, ucl: 6, yellows: 70, reds: 2, nationality: "Croația" },
    "iniesta": { name: "Andrés Iniesta", goals: 93, assists: 191, titles: 37, ballons: 0, matches: 900, worldcups: 1, ucl: 4, yellows: 65, reds: 0, nationality: "Spania" },
    "xavi": { name: "Xavi Hernandez", goals: 123, assists: 238, titles: 32, ballons: 0, matches: 1000, worldcups: 1, ucl: 4, yellows: 75, reds: 2, nationality: "Spania" },
    "ibrahimovic": { name: "Zlatan Ibrahimović", goals: 573, assists: 226, titles: 34, ballons: 0, matches: 988, worldcups: 0, ucl: 0, yellows: 110, reds: 15, nationality: "Suedia" },
    "puskas": { name: "Ferenc Puskás", goals: 746, assists: 404, titles: 15, ballons: 0, matches: 754, worldcups: 0, ucl: 3, yellows: 0, reds: 0, nationality: "Ungaria" },
    "di_stefano": { name: "Alfredo Di Stéfano", goals: 524, assists: 120, titles: 26, ballons: 2, matches: 702, worldcups: 0, ucl: 5, yellows: 0, reds: 0, nationality: "Argentina/Spania" },
    "beckenbauer": { name: "Franz Beckenbauer", goals: 112, assists: 105, titles: 19, ballons: 2, matches: 754, worldcups: 1, ucl: 3, yellows: 10, reds: 0, nationality: "Germania" },
    "muller": { name: "Gerd Müller", goals: 735, assists: 106, titles: 16, ballons: 1, matches: 793, worldcups: 1, ucl: 3, yellows: 5, reds: 0, nationality: "Germania" },
    "platini": { name: "Michel Platini", goals: 353, assists: 110, titles: 11, ballons: 3, matches: 652, worldcups: 0, ucl: 1, yellows: 12, reds: 0, nationality: "Franța" },
    "van_basten": { name: "Marco van Basten", goals: 301, assists: 94, titles: 17, ballons: 3, matches: 431, worldcups: 0, ucl: 2, yellows: 10, reds: 1, nationality: "Olanda" },
    "henry": { name: "Thierry Henry", goals: 411, assists: 211, titles: 21, ballons: 0, matches: 915, worldcups: 1, ucl: 1, yellows: 50, reds: 1, nationality: "Franța" },
    "kaka": { name: "Kaká", goals: 237, assists: 151, titles: 12, ballons: 1, matches: 654, worldcups: 1, ucl: 1, yellows: 30, reds: 3, nationality: "Brazilia" },
    "dobrin": { name: "Nicolae Dobrin", goals: 111, assists: 80, titles: 2, ballons: 0, matches: 408, worldcups: 0, ucl: 0, yellows: 5, reds: 0, nationality: "România" },
    "balaci": { name: "Ilie Balaci", goals: 84, assists: 70, titles: 7, ballons: 0, matches: 347, worldcups: 0, ucl: 0, yellows: 10, reds: 0, nationality: "România" },
    "suarez": { name: "Luis Suárez", goals: 560, assists: 300, titles: 25, ballons: 0, matches: 950, worldcups: 0, ucl: 1, yellows: 140, reds: 3, nationality: "Uruguay" },
    "neymar": { name: "Neymar Jr", goals: 436, assists: 248, titles: 28, ballons: 0, matches: 710, worldcups: 0, ucl: 1, yellows: 160, reds: 11, nationality: "Brazilia" },
    "salah": { name: "Mohamed Salah", goals: 330, assists: 140, titles: 10, ballons: 0, matches: 600, worldcups: 0, ucl: 1, yellows: 10, reds: 0, nationality: "Egipt" },
    "de_bruyne": { name: "Kevin De Bruyne", goals: 170, assists: 285, titles: 20, ballons: 0, matches: 700, worldcups: 0, ucl: 1, yellows: 60, reds: 1, nationality: "Belgia" },
    "kane": { name: "Harry Kane", goals: 410, assists: 90, titles: 0, ballons: 0, matches: 630, worldcups: 0, ucl: 0, yellows: 40, reds: 0, nationality: "Anglia" },
    "rooney": { name: "Wayne Rooney", goals: 366, assists: 188, titles: 18, ballons: 0, matches: 883, worldcups: 0, ucl: 1, yellows: 120, reds: 6, nationality: "Anglia" },
    "giggs": { name: "Ryan Giggs", goals: 180, assists: 271, titles: 34, ballons: 0, matches: 1027, worldcups: 0, ucl: 2, yellows: 50, reds: 1, nationality: "Țara Galilor" },
    "maldini": { name: "Paolo Maldini", goals: 40, assists: 50, titles: 26, ballons: 0, matches: 1028, worldcups: 0, ucl: 5, yellows: 90, reds: 3, nationality: "Italia" },
    "ramos": { name: "Sergio Ramos", goals: 136, assists: 40, titles: 29, ballons: 0, matches: 980, worldcups: 1, ucl: 4, yellows: 270, reds: 29, nationality: "Spania" },
    "klose": { name: "Miroslav Klose", goals: 320, assists: 80, titles: 13, ballons: 0, matches: 800, worldcups: 1, ucl: 0, yellows: 40, reds: 1, nationality: "Germania" },
    "eto_o": { name: "Samuel Eto'o", goals: 426, assists: 110, titles: 18, ballons: 0, matches: 846, worldcups: 0, ucl: 3, yellows: 60, reds: 4, nationality: "Camerun" },
    "drogba": { name: "Didier Drogba", goals: 362, assists: 120, titles: 17, ballons: 0, matches: 790, worldcups: 0, ucl: 1, yellows: 70, reds: 5, nationality: "Coasta de Fildeș" },
    "buffon": { name: "Gianluigi Buffon", goals: 0, assists: 0, titles: 28, ballons: 0, matches: 1151, worldcups: 1, ucl: 0, yellows: 20, reds: 5, nationality: "Italia" }
};

const s1 = document.getElementById("player1");
const s2 = document.getElementById("player2");

// Sortăm jucătorii alfabetic pentru meniu
const sortedKeys = Object.keys(players).sort((a, b) => players[a].name.localeCompare(players[b].name));

sortedKeys.forEach(key => {
    let opt1 = document.createElement("option");
    opt1.value = key;
    opt1.innerHTML = players[key].name;
    s1.appendChild(opt1);

    let opt2 = document.createElement("option");
    opt2.value = key;
    opt2.innerHTML = players[key].name;
    s2.appendChild(opt2);
});

function compare() {
    const p1Key = s1.value;
    const p2Key = s2.value;

    if (p1Key === "none" || p2Key === "none") return;

    const p1 = players[p1Key];
    const p2 = players[p2Key];

    document.getElementById("name1").innerText = p1.name;
    document.getElementById("name2").innerText = p2.name;

    // Definim cele 10+ statistici
    const stats = [
        { label: "Naționalitate", key: "nationality", type: "text" },
        { label: "Meciuri Totale", key: "matches", type: "num" },
        { label: "Goluri Marcate", key: "goals", type: "num" },
        { label: "Pase de Gol (Assists)", key: "assists", type: "num" },
        { label: "Media Goluri / Meci", key: "ratio", type: "calc" },
        { label: "Trofee Totale", key: "titles", type: "num" },
        { label: "Baloane de Aur", key: "ballons", type: "num" },
        { label: "Cupa Mondială", key: "worldcups", type: "num" },
        { label: "UEFA Champions League", key: "ucl", type: "num" },
        { label: "Cartonașe Galbene", key: "yellows", type: "num", invert: true },
        { label: "Cartonașe Roșii", key: "reds", type: "num", invert: true }
    ];

    let html = "";
    stats.forEach(stat => {
        let val1, val2;

        if (stat.type === "calc") {
            val1 = p1.matches > 0 ? (p1.goals / p1.matches).toFixed(2) : 0;
            val2 = p2.matches > 0 ? (p2.goals / p2.matches).toFixed(2) : 0;
        } else {
            val1 = p1[stat.key];
            val2 = p2[stat.key];
        }

        // Logica de highlight (verde pentru cine are mai mult, sau mai puțin la cartonașe)
        let style1 = "", style2 = "";
        if (stat.type !== "text") {
            const v1 = parseFloat(val1);
            const v2 = parseFloat(val2);
            if (v1 > v2) {
                style1 = stat.invert ? "" : "color: var(--primary-color); font-weight: bold;";
                style2 = stat.invert ? "color: var(--primary-color); font-weight: bold;" : "";
            } else if (v2 > v1) {
                style2 = stat.invert ? "" : "color: var(--primary-color); font-weight: bold;";
                style1 = stat.invert ? "color: var(--primary-color); font-weight: bold;" : "";
            }
        }

        html += `
            <tr>
                <td style="${style1}">${val1}</td>
                <td class="stat-name">${stat.label}</td>
                <td style="${style2}">${val2}</td>
            </tr>
        `;
    });

    document.getElementById("stats-body").innerHTML = html;
}