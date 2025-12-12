const jarakLariHarian = {
    "Judy Hopps": 3, 
    "Nick Wilde": 2
};

const jumlahHariLatihan = 5;

let totalJarak = {};
for (const nama in jarakLariHarian) {
    totalJarak[nama] = 0;
}

console.log("=== LATIHAN PENJAGA ZOOTOPIA ===");

console.log("Jarak lari per hari:");
for (const nama in jarakLariHarian) {
    console.log(`- ${nama}: ${jarakLariHarian[nama]} km`);
}

console.log("\n--- Laporan Harian ---");

for (let hari = 1; hari <= jumlahHariLatihan; hari++) {
    console.log(`\nHari ${hari}:`);
    for (const nama in jarakLariHarian) {
        const jarakHarian = jarakLariHarian[nama];
        console.log(`- ${nama} lari ${jarakHarian} km`);
        
        totalJarak[nama] += jarakHarian;
    }
}

console.log("\n=== TOTAL JARAK SELAMA 5 HARI ===");

for (const nama in totalJarak) {
    console.log(`${nama}: ${totalJarak[nama]} km`);
}