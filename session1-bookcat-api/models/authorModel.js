const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAllAuthors() {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .query('SELECT AuthorID, Name FROM Author');

    return result.recordset;
}

async function getAuthorById(id) {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .input('id', id)
        .query(
            'SELECT AuthorID, Name FROM Author WHERE AuthorID=@id'
        );

    return result.recordset[0];
}

async function createAuthor(id, name) {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .input('id', id)
        .input('name', name)
        .query(
            'INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id,@name)'
        );

    return result.recordset[0];
}

async function updateAuthor(id, name) {
    const connection = await sql.connect(dbConfig);

    return await connection.request()
        .input('id', id)
        .input('name', name)
        .query(
            'UPDATE Author SET Name=@name OUTPUT INSERTED.* WHERE AuthorID=@id'
        );
}

async function deleteAuthor(id) {
    const connection = await sql.connect(dbConfig);

    return await connection.request()
        .input('id', id)
        .query(
            'DELETE FROM Author WHERE AuthorID=@id'
        );
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};