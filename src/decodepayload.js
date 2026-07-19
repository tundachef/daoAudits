const {
    Connection,
    VersionedTransaction,
    Transaction,
    Keypair
} = require("@solana/web3.js");

const bs58 = require("bs58");
const fs = require("fs");

const RPC = "https://api.mainnet-beta.solana.com";
const connection = new Connection(RPC, "confirmed");

// Payload can be base64 or base58
const payload = "AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAYJ/neFfeBoMlKy37tph7krguw3KMU18kzlPe2LZ6vxcGH/GPvUfs0i6QLLMeV0j/VFhAhWMX4Hgg1o+Hkvf4X5WSXdg37teLrh6Txk0GdJV6FZ8Ez7Flci65PO1FlDve40AwZGb+UhFzL/7K26csOb57yM5bvF9xJrLEObOkAAAADq5DW97nW3NM1ZPs+aMEuAJLoomGe3abH5PKe7uI5G/pTxZcq8+VlkQ2EZOJsH3KXJWPwprvxDNihGUQRyi4IodCpho5lK4gQHjczi+8POABEb64lJ3q86TFD7kEE0nYkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAan1RcZLFxRIYzJTD1K8X9Y2u4Im6H9ROPb2YoAAAAA7pdTzyt6hR5YmX84RdQEL0jPIHMiTSEwc7iWaT6IDNADAwAFAoBPEgADAAkDoIYBAAAAAAAECAUBBgACAAcIgQIJAAAAAAAAAAEAAACMlyWPTiSJ8bs9ECkUjg2DC1oTmdr/EIQEjnvY2+n4WQYAAABmPRFgOxtaTtN5+jm6C9LggUtT1yrcn0qHLk8/r5Ra7QEBPfqGb6S0ryZHpMcPFE6vK+kgYWnTj9HKZ02h+PnkEEUAAZnoKH2uraUCNAJitTPwFVzqNlkDkc5RdIN1XWngMAYhAADw3xND+bo2u5GQDDkB1Njgdq212zjQWfJnAm9KZO8V7gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbd9uHXZaGT2cvhRs7reawctIXtX1s3kTqM9YV+/wCpAAABAAAAAQ==";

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

console.log("------------");
console.log("Blockhash:", tx.message.recentBlockhash);

if ("compiledInstructions" in tx.message) {
    console.log("Instructions:", tx.message.compiledInstructions.length);

    tx.message.compiledInstructions.forEach((ix, i) => {
        console.log(`Instruction ${i}`);
        console.log("Program Index:", ix.programIdIndex);
        console.log("Accounts:", ix.accountKeyIndexes);
        console.log("Data:", Buffer.from(ix.data).toString("hex"));
    });

    console.log("\nAccounts");

    tx.message.staticAccountKeys.forEach((k, i) => {
        console.log(i, k.toBase58());
    });
} else {
    console.log("Instructions:", tx.instructions.length);

    tx.instructions.forEach((ix, i) => {
        console.log(`Instruction ${i}`);
        console.log("Program:", ix.programId.toBase58());
        console.log(
            "Accounts:",
            ix.keys.map(k => ({
                pubkey: k.pubkey.toBase58(),
                signer: k.isSigner,
                writable: k.isWritable
            }))
        );
        console.log("Data:", ix.data.toString("hex"));
    });
}