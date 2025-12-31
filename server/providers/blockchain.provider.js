const { Web3 } = require('web3');
const path = require('path');

const FactoryABI = require('../../build/contracts/Factory.json');
const HomeTransactionABI = require('../../build/contracts/HomeTransaction.json');

const RPC_URL = process.env.RPC_URL || 'http://127.0.0.1:7545';
const FACTORY_ADDRESS = process.env.FACTORY_ADDRESS;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!FACTORY_ADDRESS || !PRIVATE_KEY) {
  throw new Error('Missing blockchain environment variables');
}

const web3 = new Web3(RPC_URL);

const account = web3.eth.accounts.privateKeyToAccount(PRIVATE_KEY);
web3.eth.accounts.wallet.add(account);
web3.eth.defaultAccount = account.address;

const factoryContract = new web3.eth.Contract(
  FactoryABI.abi,
  FACTORY_ADDRESS
);

const getHomeTransactionContract = (address) => {
  return new web3.eth.Contract(
    HomeTransactionABI.abi,
    address
  );
};

module.exports = {
  web3,
  account,
  factoryContract,
  getHomeTransactionContract
};
