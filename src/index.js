const fs = require("fs/promises");

const BASE = "https://v2.realms.today/api/v1";
const CLUSTER = "mainnet-beta";

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchJSON(url) {
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`${res.status} ${url}`);
    }

    return res.json();
}

async function main() {

    console.log("Fetching DAO list...");

    const daos = await fetchJSON(
        `${BASE}/daos?cluster=${CLUSTER}`
    );

    await fs.writeFile(
        "daos.json",
        JSON.stringify(daos, null, 2)
    );

    console.log(`Saved ${daos.length} DAOs.`);

    const allGovernances = [];

    for (let i = 0; i < daos.length; i++) {

        const dao = daos[i];

        console.log(`[${i + 1}/${daos.length}] ${dao.publicKey}`);

        try {
            const governances = await fetchJSON(
                `${BASE}/daos/${dao.publicKey}/governances?cluster=${CLUSTER}`
            );

            allGovernances.push({
                dao: dao.publicKey,
                id: dao.id,
                name: dao.name,
                governances
            });

        } catch (err) {

            console.error("Failed:", dao.pubkey);

            allGovernances.push({
                dao: dao.pubkey,
                name: dao.name,
                error: err.message
            });

        }

        // Be polite to the API
        await sleep(100);
    }

    await fs.writeFile(
        "governances.json",
        JSON.stringify(allGovernances, null, 2)
    );

    console.log("Done.");
}

main().catch(console.error);