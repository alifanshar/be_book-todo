const express = require('express');
const router = express.Router();

const validateBook = require('../middleware/validateBook');
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// GET
router.get('/', getAllBooks);

// POST dengan validasi buku
router.post('/', validateBook, createBook);

// GET dengan tambahan ID
router.get('/:id', getBookById);

// UPDATE
router.put('/:id', updateBook);

// DELETE
router.delete('/:id', deleteBook);

module.exports = router;
