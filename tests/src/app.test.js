import supertest from "supertest";
import { jest } from "@jest/globals";
import { app } from "../../src/app.js";
import { connectToDatabase, clearDatabase, disconnectFromDatabase, prepareDatabase } from "../../src/db.js";

jest.spyOn(console, "log").mockImplementation(() => { });

describe("Pokemon API", () => {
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

    it("should return a list of 6 pokemons", async () => {
        const response = await supertest(app).get('/pokemons').expect(200);
        expect(response.body.pokemons.length).toBe(6);
    });

    it("should return Bulbizarre as first Pokemon name", async () => {
        const response = await supertest(app).get('/pokemons').expect(200);
        expect(response.body.pokemons[0].name.fr).toBe("Bulbizarre");
    });

    it("should return florizarre", async () => {
        const pokedexId = 3;
        const response = await supertest(app).get(`/pokemons/${pokedexId}`).expect(200);
        expect(response.body.name.fr).toBe('Florizarre');
        expect(response.body.weight).toBe('100,0 kg');
    });

    it("should reject write attempts on the read-only API", async () => {
        await supertest(app).patch('/pokemons/3').expect(404);
        await supertest(app).post('/pokemons').expect(404);
        await supertest(app).delete('/pokemons/3').expect(404);
    });

    it("Should return 3 pokemon of a specific type", async () => {
        const response = await supertest(app).get('/pokemons/type?type=Feu').expect(200);
        expect(response.body.pokemons.length).toBe(3);
    });

    it("should expose a health check endpoint", async () => {
        const response = await supertest(app).get('/health').expect(200);
        expect(response.body.status).toBe('ok');
    });
});
