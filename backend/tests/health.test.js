
import request from "supertest";
import app from "../app.js";

describe("Health API", () => {
    test("should return API health message", async () => {
        const response = await request(app)
            .get("/api/health");

        expect(response.status).toBe(200);

        expect(response.body.message).toBe(
            "Teamflow api is running "
        );
    });
});
