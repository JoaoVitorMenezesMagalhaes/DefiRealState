# Blockchain Property Transaction Flow

Build the contracts:

1. Install Truffle globally (if not already installed):
   ```bash
   npm install -g truffle
   ```

2. Compile the contracts:
   ```bash
   truffle compile
   ```

3. Deploy the contracts:
   ```bash
   truffle migrate
   ```

## 1. Create Blockchain Transaction

This endpoint initializes the smart contract on the blockchain.

**Required fields:**\
- `sellerAddress`\
- `buyerAddress`

### Request (Bash)

``` bash
curl -X POST http://localhost:5001/api/property/blockchain/modern-villa-with-pool \
-H "Content-Type: application/json" \
-d '{
  "sellerAddress": "YOUR_SELLER_ADDRESS",
  "buyerAddress": "YOUR_BUYER_ADDRESS"
}'
```

📌 **Note:**\
Take note of the `contractAddress` returned in the response. It will be
required in the next steps.

------------------------------------------------------------------------

## 2. Seller Sign Contract

The seller must sign the terms of the transaction.

**Required fields:**\
- `sellerAddress`\
- `contractAddress`

### Request (Bash)

``` bash
curl -X POST http://localhost:5001/api/property/seller-sign/modern-villa-with-pool \
-H "Content-Type: application/json" \
-d '{
  "sellerAddress": "YOUR_SELLER_ADDRESS",
  "contractAddress": "YOUR_DEPLOYED_CONTRACT_ADDRESS"
}'
```

------------------------------------------------------------------------

## 3. Buyer Sign and Deposit

The buyer signs the contract and pays the initial deposit (in Ether).

**Required fields:**\
- `buyerAddress`\
- `contractAddress`\
- `deposit` (number)

### Request (Bash)

``` bash
curl -X POST http://localhost:5001/api/property/buyer-sign/modern-villa-with-pool \
-H "Content-Type: application/json" \
-d '{
  "buyerAddress": "YOUR_BUYER_ADDRESS",
  "contractAddress": "YOUR_DEPLOYED_CONTRACT_ADDRESS",
  "deposit": 10
}'
```

------------------------------------------------------------------------

## 4. Realtor Review

The realtor (platform admin) reviews the closing conditions.

**Required fields:**\
- `contractAddress`\
- `accepted` (boolean)

### Request (Bash)

``` bash
curl -X POST http://localhost:5001/api/property/realtor-review/modern-villa-with-pool \
-H "Content-Type: application/json" \
-d '{
  "contractAddress": "YOUR_DEPLOYED_CONTRACT_ADDRESS",
  "accepted": true
}'
```

------------------------------------------------------------------------

## 5. Finalize Transaction

The buyer pays the remaining balance and completes the purchase.

**Required fields:**\
- `buyerAddress`\
- `contractAddress`\
- `remainingAmount` (number)

### Request (Bash)

``` bash
curl -X POST http://localhost:5001/api/property/finalize/modern-villa-with-pool \
-H "Content-Type: application/json" \
-d '{
  "buyerAddress": "YOUR_BUYER_ADDRESS",
  "contractAddress": "YOUR_DEPLOYED_CONTRACT_ADDRESS",
  "remainingAmount": 90
}'
```

------------------------------------------------------------------------

## Summary of Transaction Sequence

``` text
POST /blockchain/:slug        → Deploy contract and get contractAddress
POST /seller-sign/:slug       → Seller authorizes the contract
POST /buyer-sign/:slug        → Buyer signs and pays deposit
POST /realtor-review/:slug    → Realtor approves the transaction
POST /finalize/:slug          → Buyer pays remaining balance and transfers ownership
```
