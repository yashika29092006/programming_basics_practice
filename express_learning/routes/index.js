const express = require("express");
const Model = require("../model")

const router = express.Router();

//create
router.post("/movie", async (req, res) => {
    const data = new Model({
        imdbId: req.body.imdbId,
        title: req.body.title,
        year: req.body.year,
        runtime: req.body.runtime,
        genre: req.body.genre,
        actors: req.body.actors,
    });
    try {
        const dataToSave = await data.save();
        res.status(201).json(dataToSave);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
//read
router.get("/movies", async (req, res) => {
    try {
        const data = await Model.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});
//get by id
router.get("/movie/:id", async (req, res) => {
    try {
        const data = await Model.findById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});
//update
router.put("/movie/:id", async (req, res) => {
    try {
        const result = await Model.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});
//delete
router.delete("/movie/:id", async (req, res) => {
    try {
        const result = await Model.findByIdAndDelete(req.params.id);
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});
module.exports = router;