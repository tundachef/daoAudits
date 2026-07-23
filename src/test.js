const { Connection, PublicKey } = require("@solana/web3.js");
const { getProposal } = require("@realms-today/spl-governance");

const { ProposalState } = require("@realms-today/spl-governance");

const connection = new Connection(
    "https://api.mainnet-beta.solana.com",
    "confirmed"
);

(async () => {
    const proposal = await getProposal(
        connection,
        new PublicKey("6JFuPB5KdkhTvWnHdyWCwTQSoUAFdvqU7pbYRH313bfm")
    );

    console.log({
        state: proposal.account.state,
        vetoVoteWeight: proposal.account.vetoVoteWeight?.toString(),
        denyVoteWeight: proposal.account.denyVoteWeight?.toString(),
        governingMint: proposal.account.governingTokenMint.toBase58(),
        votingCompletedAt: proposal.account.votingCompletedAt?.toString(),
        closedAt: proposal.account.closedAt?.toString(),
        executedAt: proposal.account.executingAt?.toString(),
    });


    console.log("State number:", proposal.account.state);

    for (const [name, value] of Object.entries(ProposalState)) {
        if (value === proposal.account.state) {
            console.log("State name:", name);
        }
    }

    console.log(ProposalState);
})();