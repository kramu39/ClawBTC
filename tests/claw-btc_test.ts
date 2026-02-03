import { Clarinet, Tx, Chain, Account, types } from 'https://deno.land/x/clarinet@v1.0.0/index.ts';  // Adjust version if needed
import { assertEquals } from 'https://deno.land/std@0.90.0/testing/asserts.ts';

Clarinet.test({
  name: "ClawBTC: Ensure token initializes correctly and mints to deployer",
  async fn(chain: Chain, accounts: Map<string, Account>) {
    const deployer = accounts.get("deployer")!;
    const wallet1 = accounts.get("wallet_1")!;

    // Check token name
    let block = chain.callReadOnlyFn(
      "claw-btc",
      "get-name",
      [],
      deployer.address
    );
    assertEquals(block.result, '(ok "ClawBTC")');

    // Check symbol
    block = chain.callReadOnlyFn(
      "claw-btc",
      "get-symbol",
      [],
      deployer.address
    );
    assertEquals(block.result, '(ok "CBTC")');

    // Check decimals
    block = chain.callReadOnlyFn(
      "claw-btc",
      "get-decimals",
      [],
      deployer.address
    );
    assertEquals(block.result, '(ok u6)');

    // Check total supply (1,000,000 tokens * 10^6 = 1e12 units)
    block = chain.callReadOnlyFn(
      "claw-btc",
      "get-total-supply",
      [],
      deployer.address
    );
    assertEquals(block.result, '(ok u1000000000000)');

    // Check deployer's initial balance
    block = chain.callReadOnlyFn(
      "claw-btc",
      "get-balance",
      [types.principal(deployer.address)],
      deployer.address
    );
    assertEquals(block.result, '(ok u1000000000000)');
  },
});

Clarinet.test({
  name: "ClawBTC: Transfer tokens between accounts",
  async fn(chain: Chain, accounts: Map<string, Account>) {
    const deployer = accounts.get("deployer")!;
    const wallet1 = accounts.get("wallet_1")!;
    const wallet2 = accounts.get("wallet_2")!;

    const transferAmount = 50000000000;  // 50,000 tokens (with 6 decimals)

    // Transfer from deployer to wallet1
    let block = chain.mineBlock([
      Tx.contractCall(
        "claw-btc",
        "transfer",
        [
          types.uint(transferAmount),
          types.principal(deployer.address),
          types.principal(wallet1.address),
          "0x"  // empty memo as (optional buff)
        ],
        deployer.address
      ),
    ]);

    // Assert transfer succeeded
    assertEquals(block.receipts[0].result, '(ok true)');

    // Check deployer balance decreased
    let balanceBlock = chain.callReadOnlyFn(
      "claw-btc",
      "get-balance",
      [types.principal(deployer.address)],
      deployer.address
    );
    assertEquals(balanceBlock.result, `(ok u${1000000000000 - transferAmount})`);

    // Check wallet1 received the tokens
    balanceBlock = chain.callReadOnlyFn(
      "claw-btc",
      "get-balance",
      [types.principal(wallet1.address)],
      deployer.address
    );
    assertEquals(balanceBlock.result, `(ok u${transferAmount})`);

    // Attempt unauthorized transfer (wallet2 tries to move deployer's tokens)
    block = chain.mineBlock([
      Tx.contractCall(
        "claw-btc",
        "transfer",
        [
          types.uint(1000000),
          types.principal(deployer.address),
          types.principal(wallet2.address),
          "0x"
        ],
        wallet2.address
      ),
    ]);

    // Should fail with err-not-token-owner (u101)
    assertEquals(block.receipts[0].result, '(err u101)');
  },
});

Clarinet.test({
  name: "ClawBTC: Check token URI (metadata)",
  async fn(chain: Chain, accounts: Map<string, Account>) {
    const deployer = accounts.get("deployer")!;

    let block = chain.callReadOnlyFn(
      "claw-btc",
      "get-token-uri",
      [],
      deployer.address
    );

    // Expect the example URI we set (you can update this assertion if you change it)
    assertEquals(block.result, '(ok (some u"https://example.com/clawbtc-metadata.json"))');
  },
});