const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getCopy(isbn, copyNo) {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .query(
            'SELECT ISBN, CopyNo, RentalRate, Status FROM BookCopy WHERE ISBN=@isbn AND CopyNo=@copyNo'
        );

    return result.recordset[0] || null;
}

async function updateRate(isbn, copyNo, rentalRate) {
    const connection = await sql.connect(dbConfig);

    return await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .input('rentalRate', sql.SmallMoney, rentalRate)
        .query(
            'UPDATE BookCopy SET RentalRate=@rentalRate OUTPUT INSERTED.* WHERE ISBN=@isbn AND CopyNo=@copyNo'
        );
}

async function deleteCopy(isbn, copyNo) {
    const connection = await sql.connect(dbConfig);

    return await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .query(
            'DELETE FROM BookCopy WHERE ISBN=@isbn AND CopyNo=@copyNo'
        );
}

async function checkAvailable(isbn, copyNo) {
    const connection = await sql.connect(dbConfig);

    const result = await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .query(
            'SELECT Status FROM BookCopy WHERE ISBN=@isbn AND CopyNo=@copyNo'
        );

    if (result.recordset.length === 0) {
        return null;
    }

    return result.recordset[0].Status === 'D';
}

async function markRented(isbn, copyNo) {
    const connection = await sql.connect(dbConfig);

    await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .query(
            "UPDATE BookCopy SET Status='M' WHERE ISBN=@isbn AND CopyNo=@copyNo"
        );
}

async function markReturned(isbn, copyNo) {
    const connection = await sql.connect(dbConfig);

    await connection.request()
        .input('isbn', sql.Char(10), isbn)
        .input('copyNo', sql.TinyInt, copyNo)
        .query(
            "UPDATE BookCopy SET Status='D' WHERE ISBN=@isbn AND CopyNo=@copyNo"
        );
}

async function addCopy(isbn, copyNo, rentalRate) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const result = await connection.request()
            .input('isbn', sql.Char(10), isbn)
            .input('copyNo', sql.TinyInt, copyNo)
            .input('rentalRate', sql.SmallMoney, rentalRate)
            .query(`
                INSERT INTO BookCopy
                (ISBN, CopyNo, RentalRate, Status, DateIn)
                OUTPUT INSERTED.*
                VALUES
                (
                    @isbn,
                    @copyNo,
                    @rentalRate,
                    'D',
                    CAST(GETDATE() AS date)
                )
            `);

        return result.recordset[0];

    } finally {
        if (connection) {
            await connection.close();
        }
    }
}

module.exports = {
    getCopy,
    updateRate,
    deleteCopy,
    checkAvailable,
    markRented,
    markReturned,
    addCopy
};