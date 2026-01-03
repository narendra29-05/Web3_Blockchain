require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
    // 1. Connect to the Sepolia Network
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    // 2. Create a Signer using your private key
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    // 3. READ: Fetch the current balance
    const balance = await provider.getBalance(wallet.address);
    console.log(`Step 1: Balance for ${wallet.address} is ${ethers.formatEther(balance)} SepoliaETH`);

    // 4. WRITE: Send 0.001 ETH to a "burn" address or your own address
    const recipient = "0x0000000000000000000000000000000000000000"; 
    console.log(`Step 2: Sending 0.001 ETH to ${recipient}...`);

    const tx = await wallet.sendTransaction({
        to: recipient,
        value: ethers.parseEther("0.001")
    });

    console.log(`Step 3: Transaction Sent! Hash: ${tx.hash}`);

    // 5. Wait for the block to be mined
    const receipt = await tx.wait();
    console.log(`Final Step: Success! Transaction confirmed in block ${receipt.blockNumber}`);
}

main().catch(console.error);