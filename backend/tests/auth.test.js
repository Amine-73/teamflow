import request from "supertest";
import app from "../app.js";

describe("Authentication API", () => {

    test("should register a new user successfully", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "amine",
                email: "amine@test.com",
                password: "password123"
            });

        expect(response.status).toBe(201);

        expect(response.body.success).toBe(true);

        expect(response.body.data.username).toBe("amine");

        expect(response.body.data.email).toBe("amine@test.com");

        expect(response.body.data.password).toBeUndefined();
    });

    test("should reject registration with missing fields", async () => {
    const response = await request(app)
        .post("/api/auth/register")
        .send({
            username: "amine"
        });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
});

test("should reject invalid email addresses", async () => {
    const response = await request(app)
        .post("/api/auth/register")
        .send({
            username: "amine",
            email: "invalid-email",
            password: "password123"
        });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
        "Please provide a valid email address."
    );
});

test("should reject duplicate email registration", async () => {
    const user = {
        username: "amine",
        email: "amine@test.com",
        password: "password123"
    };

    await request(app)
        .post("/api/auth/register")
        .send(user);

    const response = await request(app)
        .post("/api/auth/register")
        .send({
            ...user,
            username: "another-user"
        });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("Email already exists");
});
test("should login successfully with correct credentials", async () => {
    const user = {
        username: "amine",
        email: "amine@test.com",
        password: "password123"
    };

    await request(app)
        .post("/api/auth/register")
        .send(user);

    const response = await request(app)
        .post("/api/auth/login")
        .send({
            email: user.email,
            password: user.password
        });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.token).toBeDefined();
    expect(response.body.data.email).toBe(user.email);
});

test("should reject login with incorrect password", async () => {
    const user = {
        username: "amine",
        email: "amine@test.com",
        password: "password123"
    };

    await request(app)
        .post("/api/auth/register")
        .send(user);

    const response = await request(app)
        .post("/api/auth/login")
        .send({
            email: user.email,
            password: "wrongpassword"
        });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
        "Incorrect password. Please try again."
    );
});

test("should reject login with an unknown email", async () => {
    const response = await request(app)
        .post("/api/auth/login")
        .send({
            email: "unknown@test.com",
            password: "password123"
        });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe(
        "No account found with this email. Please register first."
    );
});

test("should retrieve current user with a valid token", async () => {
    const user = {
        username: "amine",
        email: "amine@test.com",
        password: "password123"
    };

    const registerResponse = await request(app)
        .post("/api/auth/register")
        .send(user);

    const loginResponse = await request(app)
        .post("/api/auth/login")
        .send({
            email: user.email,
            password: user.password
        });

    const token = loginResponse.body.data.token;

    const response = await request(app)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe(user.email);
    expect(response.body.data.password).toBeUndefined();
});

test("should reject request without a token", async () => {
    const response = await request(app)
        .get("/api/auth/me");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Token missing");
});

test("should reject request with an invalid token", async () => {
    const response = await request(app)
        .get("/api/auth/me")
        .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
        "Invalid or expired token"
    );
});

});