const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAllBooks(title) {
    const connection = await sql.connect(dbConfig);

    const request = connection.request();

    let query =
        'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book';

    if (title) {
        query += " WHERE Title LIKE '%' + @title + '%'";
        request.input('title', sql.VarChar(200), title);
    }

    const result = await request.query(query);

    return result.recordset;
}

async function getBookByIsbn(isbn) {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .query(
            'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book WHERE ISBN = @isbn'
        );

    return result.recordset[0] || null;
}

async function createBook(bookData) {
    return {};
}

module.exports = {
    getAllBooks,
    getBookByIsbn,
    createBook
};