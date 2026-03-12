import request from "supertest";
import app from "./app.js";

describe("POST /api/chat", () => {
  it("should return AI reply", async () => {
    const res = await request(app)
      .post("/api/chat")
      .send({ message: "Only the text of the Python program 'Hello World'." });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("reply");

    console.log(res.body.reply);
  });
});