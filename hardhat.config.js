require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const rawKey = process.env.PRIVATE_KEY || "";
const formattedKey = rawKey.startsWith("0x") ? rawKey : `0x${rawKey}`;
const isValidKey = /^0x[0-9a-fA-F]{64}$/.test(formattedKey);

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    scrollSepolia: {
      url: process.env.SCROLL_SEPOLIA_RPC_URL || "https://sepolia-rpc.scroll.io",
      accounts: isValidKey ? [formattedKey] : [],
    },
  },
};