const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const categoryModel = new Schema({
    category: {
        type: String,
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const category = mongoose.model('category', categoryModel);
module.exports = category;