const {
    Connection,
    VersionedTransaction,
    Transaction,
    Keypair
} = require("@solana/web3.js");

const bs58 = require("bs58");
const fs = require("fs");

const RPC = "https://mainnet.helius-rpc.com/?api-key=b35723e8-7949-4532-b371-572ded235ad7";
const connection = new Connection(RPC, "confirmed");

// Payload can be base64 or base58
const payload = "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAYL/neFfeBoMlKy37tph7krguw3KMU18kzlPe2LZ6vxcGGyYW6VuL4h8GU6KuUAecokrG1pU6vTzg7RSP7BYzXGYsJdsP/wiz10ntDNwmi/PEgqMxDaFx6/h3279SxrUy9dP2DMdLZuHLfBnJqEjJnCfxKk7R++LfT+YrhF5Zar+0U9+oZvpLSvJkekxw8UTq8r6SBhadOP0cpnTaH4+eQQRQMGRm/lIRcy/+ytunLDm+e8jOW7xfcSayxDmzpAAAAA6uQ1ve51tzTNWT7PmjBLgCS6KJhnt2mx+Tynu7iORv6U8WXKvPlZZENhGTibB9ylyVj8Ka78QzYoRlEEcouCKAbd9uHXZaGT2cvhRs7reawctIXtX1s3kTqM9YV+/wCp8N8TQ/m6NruRkAw5AdTY4Hattds40FnyZwJvSmTvFe5mPRFgOxtaTtN5+jm6C9LggUtT1yrcn0qHLk8/r5Ra7ZzGWjH6DxtV5HNnbOmNzbCGZkxiNvzsDg5Z3nc0AiDmAwUACQOghgEAAAAAAAUABQJAQg8ABggHAQIIAwkECgEQ"

function decodePayload(payload) {
    try {
        return Buffer.from(payload, "base64");
    } catch { }

    try {
        return Buffer.from(bs58.decode(payload));
    } catch { }

    throw new Error("Unknown payload encoding");
}

const bytes = decodePayload(payload);

let tx;

try {
    tx = VersionedTransaction.deserialize(bytes);
    console.log("Versioned transaction");
} catch {
    tx = Transaction.from(bytes);
    console.log("Legacy transaction");
}

// console.log("------------");
// console.log("Blockhash:", tx.message.recentBlockhash);

// if ("compiledInstructions" in tx.message) {
//     console.log("Instructions:", tx.message.compiledInstructions.length);

//     tx.message.compiledInstructions.forEach((ix, i) => {
//         console.log(`Instruction ${i}`);
//         console.log("Program Index:", ix.programIdIndex);
//         console.log("Accounts:", ix.accountKeyIndexes);
//         console.log("Data:", Buffer.from(ix.data).toString("hex"));
//     });

//     console.log("\nAccounts");

//     tx.message.staticAccountKeys.forEach((k, i) => {
//         console.log(i, k.toBase58());
//     });
// } else {
//     console.log("Instructions:", tx.instructions.length);

//     tx.instructions.forEach((ix, i) => {
//         console.log(`Instruction ${i}`);
//         console.log("Program:", ix.programId.toBase58());
//         console.log(
//             "Accounts:",
//             ix.keys.map(k => ({
//                 pubkey: k.pubkey.toBase58(),
//                 signer: k.isSigner,
//                 writable: k.isWritable
//             }))
//         );
//         console.log("Data:", ix.data.toString("hex"));
//     });
// }

(async () => {
    const secret = JSON.parse(fs.readFileSync("./id.json", "utf8"));
    const signer = Keypair.fromSecretKey(Uint8Array.from(secret));

    const { blockhash, lastValidBlockHeight } =
        await connection.getLatestBlockhash();

    if (tx instanceof VersionedTransaction) {
        tx.message.recentBlockhash = blockhash;
        tx.signatures = [];
        tx.sign([signer]);
    } else {
        tx.recentBlockhash = blockhash;
        tx.sign(signer);
    }

    console.log("========== SIMULATING ==========");

    const sim = await connection.simulateTransaction(tx, {
        sigVerify: true,
        replaceRecentBlockhash: false,
    });

    console.dir(sim.value.err, { depth: null });
    console.dir(sim.value.logs, { depth: null });

    if (sim.value.err) {
        console.log("Simulation failed. Not broadcasting.");
        return;
    }

    console.log("Broadcasting...");

    const sig = await connection.sendTransaction(tx);

    console.log("Signature:", sig);

    const status = await connection.getSignatureStatuses([sig]);
    console.dir(status.value[0], { depth: null });

    console.log("Confirmed!");
})();