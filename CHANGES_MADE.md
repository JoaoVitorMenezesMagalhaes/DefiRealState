# Blockchain Integration Overview

This document describes the architectural and functional changes introduced to integrate smart contracts with the backend of the DeFi Real Estate platform.

The goal of these changes was to enable an end-to-end blockchain-based real estate transaction flow, orchestrated by the backend and executed on-chain via smart contracts.

---

## 1. Smart Contract Architecture

A factory-based architecture was implemented to support scalable and isolated real estate transactions.

### Key Contracts

- **Factory Contract**
  - Responsible for deploying individual transaction contracts
  - Acts as the single entry point for creating new property transactions

- **HomeTransaction Contract**
  - Represents a single real estate transaction
  - Manages the full lifecycle of a property sale
  - Enforces role-based actions (seller, buyer, realtor)

Each property transaction is deployed as its own smart contract instance, ensuring isolation and traceability.

---

## 2. Backend Blockchain Provider

A dedicated blockchain provider module was introduced in the backend.

### Responsibilities

- Initialize Web3 with a configurable RPC provider
- Load and manage a backend-controlled account
- Expose:
  - A factory contract instance
  - A helper function to instantiate transaction contracts by address

This module centralizes all blockchain configuration and avoids duplication across controllers.

---

## 3. Property Controller – Blockchain Flow

The `property.controller` was extended to orchestrate the full on-chain transaction lifecycle.

### Implemented Responsibilities

- Deploy a new transaction contract for a property using the factory
- Store the deployed contract address for future interactions
- Coordinate multi-step on-chain actions executed by different actors

The backend acts as an orchestrator, validating off-chain business logic and forwarding authorized actions to the blockchain.

---

## 4. Transaction Lifecycle Endpoints

A complete transaction flow was implemented via backend endpoints:

1. **Create Blockchain Transaction**
   - Deploys a new `HomeTransaction` contract via the factory
   - Links the contract address to the property

2. **Seller Signature**
   - Allows the seller to sign the contract on-chain

3. **Buyer Signature & Deposit**
   - Allows the buyer to sign and submit the deposit amount

4. **Realtor Review**
   - Realtor reviews and approves closing conditions

5. **Finalize Transaction**
   - Buyer completes the payment
   - Ownership transfer and fund distribution are finalized on-chain

Each step maps directly to a smart contract function and enforces role-based execution.

---

## 5. Separation of Concerns

The integration follows a clear separation of responsibilities:

- **Frontend**
  - Handles wallet connection (MetaMask)
  - Collects user intent and addresses

- **Backend**
  - Orchestrates the transaction flow
  - Interacts with smart contracts
  - Acts as a trusted coordinator

- **Blockchain**
  - Enforces immutability and financial logic
  - Guarantees trustless execution

---

## 6. Design Considerations

- Factory pattern enables scalability and reuse
- One contract per transaction improves auditability
- Backend-driven orchestration simplifies frontend logic
- Architecture is compatible with local development (Ganache) and production networks

---

## 7. Result

The platform now supports a complete, production-style integration between a Node.js backend and Ethereum smart contracts, enabling secure, role-based, and auditable real estate transactions on-chain.
