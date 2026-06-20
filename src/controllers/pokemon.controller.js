import { Pokemon } from "../models/pokemon.js";

export const fetchPokemons = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;

        const skip = (page - 1) * limit;

        const pokemons = await Pokemon.find({}, { pokedex_id: 1, _id: 0, "name.fr": 1, "types.name": 1, "sprites.regular": 1, "sprites.shiny": 1 }).sort({ pokedex_id: 1 }).skip(skip).limit(limit);

        const total = await Pokemon.countDocuments();

        res.json({ pokemons, currentPage: page, totalPages: Math.ceil(total / limit), totalItems: total });
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const fetchPokemonByType = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;
        const type = req.query.type;
        const pokemons = await Pokemon.find({ "types.name": type }).skip(skip).limit(limit);

        const total = await Pokemon.find({ "types.name": type }).countDocuments();
        res.status(200).json({ pokemons, currentPage: page, totalPages: Math.ceil(total / limit), totalItems: total });
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const fetchPokemonById = async (req, res, next) => {
    try {
        const id = req.params.id;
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
            weight: 1,
            isFav: 1
        });
        res.status(200).json(pokemon);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const setPokemonToFav = async (req, res, next) => {
    try {
        const id = req.params.id;
        const pokemon = await Pokemon.findOne({ pokedex_id: id });
        if (pokemon.isFav === true) {
            const result = await Pokemon.updateOne({ pokedex_id: id }, { $unset: { isFav: true } });
            res.status(200).json(result);
        } else {
            const result = await Pokemon.updateOne({ pokedex_id: id }, { $set: { isFav: true } })
            res.status(200).json(result);
        }
    } catch (err) {
        res.status(500).json({ error: err });
    }
};