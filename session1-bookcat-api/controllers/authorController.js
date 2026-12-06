const authorModel = require('../models/authorModel');

async function getAllAuthors(req, res) {
    try {
        const authors = await authorModel.getAllAuthors();
        res.status(200).json(authors);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function getAuthorById(req, res) {
    try {
        const author = await authorModel.getAuthorById(req.params.id);

        if (!author) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(author);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function createAuthor(req, res) {
    try {
        const author = await authorModel.createAuthor(
            req.body.id,
            req.body.name
        );

        res.status(201).json(author);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function updateAuthor(req, res) {
    try {
        const result = await authorModel.updateAuthor(
            req.params.id,
            req.body.name
        );

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function deleteAuthor(req, res) {
    try {
        const result = await authorModel.deleteAuthor(
            req.params.id
        );

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};