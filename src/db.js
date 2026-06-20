import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

const mongodb = await MongoMemoryServer.create();

export async function connectToDatabase() {
    if (process.env.NODE_ENV === "test") {
        const uri = mongodb.getUri();
        await mongoose.connect(uri);
        console.log("Connected to in-memory database");
        return;
    }
    try {
        await mongoose.connect("mongodb://localhost:27017/PokemonDB");
        console.log("Connected to database");
    } catch (e) {
        console.log("Error connecting to database");
    }
}

export async function disconnectFromDatabase() {
    if (process.env.NODE_ENV === "test") {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
        await mongodb.stop();
    }
    await mongoose.disconnect();
    console.log("Disconnected from database");
}

export async function clearDatabase() {
    const collections = mongoose.connection.collections;
    if (process.env.NODE_ENV !== "test") {
        throw new Error("clearDatabase can only used in test environment");
    }
    for (key in collections) {
        const collection = collections[key];
        await collection.deleteMany();
    }
}

export async function prepareDatabase() {
    if (process.env.NODE_ENV !== "test") {
        throw new Error("prepareDatabase can only used in test environment");
    }
    mongoose.connection.collection("pokemons").insertMany([
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b32"),
            "pokedex_id": 1,
            "category": "Pokémon Graine",
            "name": {
                "fr": "Bulbizarre"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/1/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/1/shiny.png"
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
                "hp": 45,
                "atk": 49,
                "def": 49,
                "spe_atk": 65,
                "spe_def": 65,
                "vit": 45,
                "_id": "6a36b361fe3e19ee855485dc"
            },
            "height": "0,7 m",
            "weight": "6,9 kg"
        },
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b33"),
            "pokedex_id": 2,
            "category": "Pokémon Graine",
            "name": {
                "fr": "Herbizarre"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/2/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/2/shiny.png"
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
                "hp": 60,
                "atk": 62,
                "def": 63,
                "spe_atk": 80,
                "spe_def": 80,
                "vit": 60,
                "_id": "6a36b361fe3e19ee855485dd"
            },
            "height": "1,0 m",
            "weight": "13,0 kg"
        },
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b34"),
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
        },
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b35"),
            "pokedex_id": 4,
            "category": "Pokémon Lézard",
            "name": {
                "fr": "Salamèche"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/4/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/4/shiny.png"
            },
            "types": [
                {
                    "name": "Feu"
                }
            ],
            "stats": {
                "hp": 39,
                "atk": 52,
                "def": 43,
                "spe_atk": 60,
                "spe_def": 50,
                "vit": 65,
                "_id": "6a36b361fe3e19ee855485df"
            },
            "height": "0,6 m",
            "weight": "8,5 kg"
        },
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b36"),
            "pokedex_id": 5,
            "category": "Pokémon Flamme",
            "name": {
                "fr": "Reptincel"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/5/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/5/shiny.png"
            },
            "types": [
                {
                    "name": "Feu"
                }
            ],
            "stats": {
                "hp": 58,
                "atk": 64,
                "def": 58,
                "spe_atk": 80,
                "spe_def": 65,
                "vit": 80,
                "_id": "6a36b361fe3e19ee855485e0"
            },
            "height": "1,1 m",
            "weight": "19,0 kg"
        },
        {
            "_id": new mongoose.Types.ObjectId("69a1ef5de75dc4e6f23d2b37"),
            "pokedex_id": 6,
            "category": "Pokémon Flamme",
            "name": {
                "fr": "Dracaufeu"
            },
            "sprites": {
                "regular": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/6/regular.png",
                "shiny": "https://raw.githubusercontent.com/Yarkis01/TyraDex/images/sprites/6/shiny.png"
            },
            "types": [
                {
                    "name": "Feu"
                },
                {
                    "name": "Vol"
                }
            ],
            "stats": {
                "hp": 78,
                "atk": 84,
                "def": 78,
                "spe_atk": 109,
                "spe_def": 85,
                "vit": 100,
                "_id": "6a36b361fe3e19ee855485e1"
            },
            "height": "1,7 m",
            "weight": "90,5 kg"
        },
    ]);
}