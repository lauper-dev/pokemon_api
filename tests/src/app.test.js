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
        expect(response.body.length).toBe(6);
    });

    it("should return Bulbizarre as first Pokemon name", async () => {
        const response = await supertest(app).get('/pokemons').expect(200);
        expect(response.body[0].name.fr).toBe("Bulbizarre");
    })
});