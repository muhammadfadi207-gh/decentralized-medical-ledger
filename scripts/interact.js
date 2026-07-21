const hre = require("hardhat");

async function main() {
  // 1. Target the deployed contract address on your local node
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const MedicalLedger = await hre.ethers.getContractFactory("MedicalLedger");
  const medicalLedger = await MedicalLedger.attach(contractAddress);

  const [deployer] = await hre.ethers.getSigners();
  console.log("--------------------------------------------------");
  console.log("Interacting using account:", deployer.address);
  console.log("--------------------------------------------------\n");

  // 2. Sample IPFS CID (simulating an encrypted record stored on IPFS)
  const sampleCid = "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco";

  console.log("1. Appending new medical record CID to blockchain...");
  const tx = await medicalLedger.appendRecord(sampleCid);
  await tx.wait(); // Wait for transaction confirmation
  console.log("   ✅ Record successfully appended!\n");

  // 3. Fetch record count
  console.log("2. Checking total record count for this account...");
  const count = await medicalLedger.getRecordCount(deployer.address);
  console.log(`   📊 Total Records Found: ${count.toString()}\n`);

  // 4. Fetch the record details
  console.log("3. Fetching record #0 details...");
  const record = await medicalLedger.getRecord(deployer.address, 0);

  console.log("   📋 Record Details:");
  console.log(`      - Patient Address: ${record[0]}`);
  console.log(`      - IPFS CID:        ${record[1]}`);
  console.log(`      - Timestamp:       ${new Date(Number(record[2]) * 1000).toLocaleString()}`);
  console.log("--------------------------------------------------");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});