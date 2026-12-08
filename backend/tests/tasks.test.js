
import request from "supertest";
import app from "../app.js";

// Helper: create a user and obtain an authentication token
const getAuthToken = async () => {
    await request(app)
        .post("/api/auth/register")
        .send({
            username: "amine",
            email: "amine@test.com",
            password: "password123"
        });

    const loginResponse = await request(app)
        .post("/api/auth/login")
        .send({
            email: "amine@test.com",
            password: "password123"
        });

    return loginResponse.body.data.token;
};

describe("Tasks API", () => {

    test("should create a new task successfully", async () => {

        const token = await getAuthToken();

        const response = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Finish TeamFlow tests",
                description: "Practice automated testing",
                status: "in-progress",
                priority: "high"
            });

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);

        expect(response.body.data.title).toBe(
            "Finish TeamFlow tests"
        );

        expect(response.body.data.status).toBe("in-progress");
        expect(response.body.data.priority).toBe("high");
    });

    test("should retrieve all tasks belonging to the logged-in user", async () => {
    const token = await getAuthToken();

    await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Learn automated testing"
        });

    const response = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Learn automated testing");
});

test("should not return tasks belonging to another user", async () => {
    const firstToken = await getAuthToken();

    await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${firstToken}`)
        .send({
            title: "Private task"
        });

    await request(app)
        .post("/api/auth/register")
        .send({
            username: "seconduser",
            email: "second@test.com",
            password: "password123"
        });

    const secondLogin = await request(app)
        .post("/api/auth/login")
        .send({
            email: "second@test.com",
            password: "password123"
        });

    const secondToken = secondLogin.body.data.token;

    const response = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${secondToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(0);
});
test("should update an existing task successfully", async () => {
    const token = await getAuthToken();

    const createdTask = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Original task",
            priority: "low"
        });

    const taskId = createdTask.body.data._id;

    const response = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Updated task",
            priority: "high",
            status: "in-progress"
        });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe("Updated task");
    expect(response.body.data.priority).toBe("high");
    expect(response.body.data.status).toBe("in-progress");
});

test("should retrieve a task by its ID", async () => {
    const token = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Find this task" });

    const taskId = created.body.data._id;

    const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data._id).toBe(taskId);
    expect(response.body.data.title).toBe("Find this task");
});

test("should delete a task successfully", async () => {
    const token = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Task to delete" });

    const taskId = created.body.data._id;

    const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Task deleted successfully");

    const getResponse = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

    expect(getResponse.status).toBe(404);
});

test("should reject task creation without authentication", async () => {
    const response = await request(app)
        .post("/api/tasks")
        .send({ title: "Unauthorized task" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Token missing");
});

test("should reject retrieving tasks without authentication", async () => {
    const response = await request(app)
        .get("/api/tasks");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Token missing");
});

test("should reject an invalid task ID", async () => {
    const token = await getAuthToken();

    const response = await request(app)
        .get("/api/tasks/invalid-id")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid task ID ");
});

test("should prevent a user from retrieving another user's task", async () => {
    const firstToken = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${firstToken}`)
        .send({ title: "Private task" });

    const taskId = created.body.data._id;

    await request(app)
        .post("/api/auth/register")
        .send({
            username: "seconduser",
            email: "second@test.com",
            password: "password123"
        });

    const secondLogin = await request(app)
        .post("/api/auth/login")
        .send({
            email: "second@test.com",
            password: "password123"
        });

    const secondToken = secondLogin.body.data.token;

    const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${secondToken}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
});

test("should reject updating a task with no valid fields", async () => {
    const token = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Original task" });

    const response = await request(app)
        .patch(`/api/tasks/${created.body.data._id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
        "No valid fields provided for update"
    );
});

test("should prevent a user from updating another user's task", async () => {
    const firstToken = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${firstToken}`)
        .send({ title: "Private task" });

    const taskId = created.body.data._id;

    await request(app)
        .post("/api/auth/register")
        .send({
            username: "seconduser",
            email: "second@test.com",
            password: "password123"
        });

    const secondLogin = await request(app)
        .post("/api/auth/login")
        .send({
            email: "second@test.com",
            password: "password123"
        });

    const response = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${secondLogin.body.data.token}`)
        .send({ title: "Trying to change another user's task" });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
});

test("should prevent a user from deleting another user's task", async () => {
    const firstToken = await getAuthToken();

    const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${firstToken}`)
        .send({ title: "Private task" });

    const taskId = created.body.data._id;

    await request(app)
        .post("/api/auth/register")
        .send({
            username: "seconduser",
            email: "second@test.com",
            password: "password123"
        });

    const secondLogin = await request(app)
        .post("/api/auth/login")
        .send({
            email: "second@test.com",
            password: "password123"
        });

    const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${secondLogin.body.data.token}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Task not found");
});

test("should reject creating a task with a title shorter than 3 characters", async () => {
    const token = await getAuthToken();

    const response = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "AB" });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
});


});
