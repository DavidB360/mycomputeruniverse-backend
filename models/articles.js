const mongoose = require('mongoose');

const articleSchema = mongoose.Schema({
    name: String,
    pic: String,
    isAvailable: Boolean,
    price: Number,
});

const Article = mongoose.model('articles', articleSchema);

module.exports = Article;