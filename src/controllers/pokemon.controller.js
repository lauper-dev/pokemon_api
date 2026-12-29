import { Pokemon } from "../models/pokemon.js";

export const fetchPokemons = async (req, res, next) => {
    try {
        const { page, limit } = req.validated.query;
        const skip = (page - 1) * limit;

        const pokemons = await Pokemon.find({}, { pokedex_id: 1, _id: 0, "name.fr": 1, "types.name": 1, "sprites.regular": 1, "sprites.shiny": 1 }).sort({ pokedex_id: 1 }).skip(skip).limit(limit);

        const total = await Pokemon.countDocuments();

        res.json({ pokemons, currentPage: page, totalPages: Math.ceil(total / limit), totalItems: total });
    } catch (err) {
        next(err);
    }
};

export const fetchPokemonByType = async (req, res, next) => {
    try {
        const { page, limit, type } = req.validated.query;
        const skip = (page - 1) * limit;

        const filter = { "types.name": type };
        const pokemons = await Pokemon.find(filter).skip(skip).limit(limit);
        const total = await Pokemon.countDocuments(filter);

        res.status(200).json({ pokemons, currentPage: page, totalPages: Math.ceil(total / limit), totalItems: total });
    } catch (err) {
        next(err);
    }
};

export const fetchPokemonById = async (req, res, next) => {
    try {
        const { id } = req.validated.params;
        const pokemon = await Pokemon.findOne({ pokedex_id: id }, {
            pokedex_id: 1,
            _id: 0,
            category: 1,
            "name.fr": 1,
            "sprites.regular": 1,
            "sprites.shiny": 1,
            types: 1,
            stats: 1,
            height: 1,
            weight: 1
        });

        if (!pokemon) {
            return res.status(404).json({ error: "NotFound", message: "Pokemon not found." });
        }

        res.status(200).json(pokemon);
    } catch (err) {
        next(err);
    }
};
