import supertest from "supertest";
import { jest } from "@jest/globals";
import { app } from "../../src/app.js";
import { connectToDatabase, clearDatabase, disconnectFromDatabase, prepareDatabase } from "../../src/db.js";

jest.spyOn(console, "log").mockImplementation(() => { });

describe("Security hardening", () => {
    beforeAll(async () => {
        await connectToDatabase();
    });
    beforeEach(async () => {
        await prepareDatabase();
    });
    afterAll(async () => {
        await disconnectFromDatabase();
    });
    afterEach(async () => {
        await clearDatabase();
    });

    it("rejects NoSQL injection attempt via type[$ne]", async () => {
        const res = await supertest(app).get('/pokemons/type?type[$ne]=1');
        expect(res.status).toBe(400);
    });

    it("rejects non-numeric id", async () => {
        const res = await supertest(app).get('/pokemons/abc');
        expect(res.status).toBe(400);
    });

    it("rejects unknown query params (whitelisting)", async () => {
        const res = await supertest(app).get('/pokemons?foo=bar');
        expect(res.status).toBe(400);
    });

    it("caps limit at 100", async () => {
        const res = await supertest(app).get('/pokemons?limit=99999');
        expect(res.status).toBe(400);
    });

    it("returns 404 for unknown pokemon id", async () => {
        const res = await supertest(app).get('/pokemons/9999');
        expect(res.status).toBe(404);
    });

    it("sets helmet security headers", async () => {
        const res = await supertest(app).get('/pokemons');
        expect(res.headers['x-content-type-options']).toBe('nosniff');
        expect(res.headers['x-powered-by']).toBeUndefined();
    });

    it("blocks disallowed CORS origin", async () => {
        const res = await supertest(app).get('/pokemons').set('Origin', 'https://evil.example.com');
        expect(res.status).toBe(403);
    });

    it("still returns normal results for valid type filter", async () => {
        const res = await supertest(app).get('/pokemons/type?type=Feu');
        expect(res.status).toBe(200);
        expect(res.body.pokemons.length).toBe(3);
    });
});
