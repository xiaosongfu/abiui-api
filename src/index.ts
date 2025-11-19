import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.use("*", cors());

// add new contract
app.post("/contract", async (c) => {
  const { wallet_address, name, chain_id, contract_address, contract_abi } =
    await c.req.json();
  if (
    !wallet_address ||
    !name ||
    !chain_id ||
    !contract_address ||
    !contract_abi
  ) {
    return c.json({ error: "Missing required fields" }, 400);
  }

  try {
    await c.env.DB.prepare(
      "INSERT INTO contracts (wallet_address, name, chain_id, contract_address, contract_abi) VALUES (?, ?, ?, ?, ?)",
    )
      .bind(
        wallet_address,
        name,
        chain_id,
        contract_address,
        JSON.stringify(contract_abi),
      )
      .run();

    return c.json({ success: true });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

// get contracts by wallet_address
app.get("/contract/:wallet_address", async (c) => {
  const wallet_address = c.req.param("wallet_address");
  if (!wallet_address) {
    return c.json({ error: "Missing wallet_address" }, 400);
  }

  try {
    const { results } = await c.env.DB.prepare(
      "SELECT * FROM contracts WHERE wallet_address = ?",
    )
      .bind(wallet_address)
      .all();

    return c.json({ success: true, data: results });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

// update contract basic info by wallet_address and id
app.put("/contract/:wallet_address/:id", async (c) => {
  const wallet_address = c.req.param("wallet_address");
  const id = c.req.param("id");
  if (!id || !wallet_address) {
    return c.json({ error: "Missing id or wallet_address" }, 400);
  }
  const { name, contract_address } = await c.req.json();
  if (!name || !contract_address) {
    return c.json({ error: "Missing required fields" }, 400);
  }
  try {
    await c.env.DB.prepare(
      "UPDATE contracts SET name = ?, contract_address = ? WHERE id = ? AND wallet_address = ?",
    )
      .bind(name, contract_address, id, wallet_address)
      .run();

    return c.json({ success: true });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

// update contract abi by wallet_address and id
app.put("/contract/abi/:wallet_address/:id", async (c) => {
  const wallet_address = c.req.param("wallet_address");
  const id = c.req.param("id");
  if (!id || !wallet_address) {
    return c.json({ error: "Missing id or wallet_address" }, 400);
  }
  const { contract_abi } = await c.req.json();
  if (!contract_abi) {
    return c.json({ error: "Missing required fields" }, 400);
  }
  try {
    await c.env.DB.prepare(
      "UPDATE contracts SET contract_abi = ? WHERE id = ? AND wallet_address = ?",
    )
      .bind(contract_abi, id, wallet_address)
      .run();

    return c.json({ success: true });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

// delete contract by id and wallet_address
app.delete("/contract/:wallet_address/:id", async (c) => {
  const wallet_address = c.req.param("wallet_address");
  const id = c.req.param("id");
  if (!id || !wallet_address) {
    return c.json({ error: "Missing id or wallet_address" }, 400);
  }

  try {
    await c.env.DB.prepare(
      "DELETE FROM contracts WHERE id = ? AND wallet_address = ?",
    )
      .bind(id, wallet_address)
      .run();

    return c.json({ success: true });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

export default app;
