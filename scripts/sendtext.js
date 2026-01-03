// scripts/sendTx.js
require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
    // 1. Connect to the Sepolia network
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    // 2. Create a Signer (your wallet) using the private key
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    // 3. Define the recipient address (can be your second wallet or any test address)
    const toAddress = "RECIPIENT_ADDRESS_HERE"; 
    const amountInEther = "0.001"; // Small amount for testing

    console.log(`Sending ${amountInEther} ETH from ${wallet.address} to ${toAddress}...`);

    // 4. Create and send the transaction
    const tx = await wallet.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amountInEther) // Converts 0.001 ETH to Wei
    });

    console.log(`Transaction Hash: ${tx.hash}`);
    console.log("Waiting for transaction to be mined...");

    // 5. Wait for the transaction to be confirmed on the blockchain
    const receipt = await tx.wait();
    
    console.log(`Transaction successful! Confirmed in block: ${receipt.blockNumber}`);
}

main().catch((error) => {
    console.error("Transaction failed:", error);
    process.exit(1);
});