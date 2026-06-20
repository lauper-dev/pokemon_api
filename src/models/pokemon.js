import mongoose from "mongoose";
const Schema = mongoose.Schema;

const statsSchema = new Schema({
    hp: {
        type: Number,
        required: true,
    },
    atk: {
        type: Number,
        required: true,
    },
    def: {
        type: Number,
        required: true,
    },
    spe_atk: {
        type: Number,
        required: true,
    },
    spe_def: {
        type: Number,
        required: true,
    },
    vit: {
        type: Number,
        required: true,
    },
});

const typeSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
});

const spriteSchema = new Schema({
    regular: {
        type: String,
        required: true,
    },
    shiny: {
        type: String,
        required: true,
    },
    gmax: {
        type: Object,
    }
});

const nameSchema = new Schema({
    fr: {
        type: String,
        required: true,
    },
    en: {
        type: String,
    },
    jp: {
        type: String,
    }
});

const pokemonSchema = new Schema({
    pokedex_id: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    name: {
        type: nameSchema,
        required: true,
    },
    sprites: {
        type: spriteSchema,
        required: true,
    },
    types: {
        type: [typeSchema],
        required: true,
    },
    stats: {
        type: statsSchema,
        required: true,
    },
    height: {
        type: String,
        required: true,
    },
    weight: {
        type: String,
        required: true,
    },
    isFav: {
        type: Boolean,
    }
});

export const Pokemon = mongoose.model('Pokemon', pokemonSchema);