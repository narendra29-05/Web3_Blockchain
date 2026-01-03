import { ethers } from 'ethers';
import dotenv from 'dotenv';
dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

async function main() {
    const tx = {
        to: "replace_with_another_test_address",
        value: ethers.parseEther("0.01") // sending 0.01 test ETH
    };
    const sendTx = await wallet.sendTransaction(tx);
    console.log('Transaction hash:', sendTx.hash);
    await sendTx.wait();
    console.log('Transaction confirmed');
}

main();

