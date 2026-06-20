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

    it("should set florizarre to favorite", async () => {
        const pokedexId = 3;
        const pokemon = {
            "pokedex_id": 3,
            "category": "Pokémon Graine",
            "name": {
                "fr": "Florizarre"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/3/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/3/shiny.png"
            },
            "types": [
                {
                    "name": "Plante"
                },
                {
                    "name": "Poison"
                }
            ],
            "stats": {
                "hp": 80,
                "atk": 82,
                "def": 83,
                "spe_atk": 100,
                "spe_def": 100,
                "vit": 80,
                "_id": "6a36b361fe3e19ee855485de"
            },
            "height": "2,0 m",
            "weight": "100,0 kg"
        };
        await supertest(app).patch(`/pokemons/${pokedexId}`).send(pokemon).expect(200);
    });

    it("Should return 3 pokemon of a specific type", async () => {
        const response = await supertest(app).get('/pokemons/type?type=Feu').expect(200);
        expect(response.body.pokemons.length).toBe(3);
    });
}); 