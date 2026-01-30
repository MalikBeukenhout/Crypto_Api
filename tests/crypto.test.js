import request from "supertest";
import app from "../src/app.js";

describe("Crypto API", () => {

  test("GET /crypto returns popular coins", async () => {
    const res = await request(app).get("/crypto");
    expect(res.statusCode).toBe(200);
    expect(res.body[0]).toHaveProperty("symbol");
    expect(res.body[0]).toHaveProperty("price");
  });

  test("GET /crypto/BTC returns Bitcoin", async () => {
    const res = await request(app).get("/crypto/BTC");
    expect(res.statusCode).toBe(200);
    expect(res.body.symbol).toBe("BTC");
  });

  test("POST /crypto adds coin to watchlist", async () => {
    const res = await request(app)
      .post("/crypto")
      .send({ symbol: "ADA", name: "Cardano", price: 0.5 });

    expect(res.statusCode).toBe(201);
    expect(res.body.symbol).toBe("ADA");
  });

  test("PUT /crypto/ADA updates watchlist coin", async () => {
    const res = await request(app)
      .put("/crypto/ADA")
      .send({ price: 0.6 });

    expect(res.body.price).toBe(0.6);
  });

  test("DELETE /crypto/ADA removes coin", async () => {
    const res = await request(app).delete("/crypto/ADA");
    expect(res.statusCode).toBe(204);
  });

});
