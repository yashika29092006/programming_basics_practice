const mongoose = require('mongoose');

const dataSchema = new mongoose.Schema({
    imdbId: {
        required: true,
        type: String,
    },
    title: {
        required: true,
        type:String,
    },
    year: {
        required: true,
        type:String,
    },
    runtime: {
        required: true,
        type: String,
    },
    genre: {
        required: true,
        type: String,
    },
    actors: {
        required: true,
        type:String,
    },


})

module.exports = mongoose.model("imdb",dataSchema)