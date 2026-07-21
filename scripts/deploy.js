const hre = require("hardhat");

async function main() {
  console.log("Deploying MedicalLedger contract to zkEVM...");

  const MedicalLedger = await hre.ethers.getContractFactory("MedicalLedger");
  const medicalLedger = await MedicalLedger.deploy();

  await medicalLedger.waitForDeployment();

  const address = await medicalLedger.getAddress();
  console.log(`MedicalLedger deployed successfully to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});