import { Pokemon } from "../models/pokemon.js";

export const fetchPokemons = async (req, res, next) => {
    try {
        const pokemons = await Pokemon.find({}, { _id: 0, pokedex_id: 1, "name.fr": 1, "types.name": 1, "sprites.regular": 1, "sprites.shiny": 1 }).sort({ pokedex_id: 1 });
        res.json(pokemons);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const fetchPokemonByType = async (req, res, next) => {
    try{
    const type = req.query.type;
    const pokemons = await Pokemon.find({ "types.name": type });
    res.status(200).json(pokemons)
    } catch(err){
        res.status(500).json({error: err});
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
            Pokemon.updateOne({ pokedex_id: id }, { $unset: { isFav: true } })
                .then(result => res.status(200).json(result));
        } else {
            Pokemon.updateOne({ pokedex_id: id }, { $set: { isFav: true } })
                .then(result => res.status(200).json(result));
        }
    } catch (err) {
        res.status(500).json({ error: err });
    }
};