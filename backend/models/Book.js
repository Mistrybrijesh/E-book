// const mongoose = require('mongoose');

// const chapterSchema = new mongoose.Schema({
//     title: {    
//         type: String,
//         required: true,
//     },
//     decription: {
//         type: String,
//         default: "",
//     },
//     content:{
//         type: String,
//         default: "",
//     },
// });

// const bookSchema = new mongoose.Schema({
//     title: {
//         type: mongoose.Schema.Types.ObjectId,
//         required: true,
//         ref: 'user',
//     },
//     title: {
//         type: String,
//         required: true,
//     },
//     subtitle: {
//         type: String,
//         default: "",
//     },
//     author:{
//         type: String,
//         required: true,
//     },
//     coverImage:{
//         type: String,
//         default: "",    
//     },
//     chapter: [chapterSchema],
//     status:{
//         type: String,
//         decription:String,
//         enum: ['draft', 'published'],
//         default: 'draft',
//     },
// },
//     {timestamps: true }
// );

// module.exports = mongoose.model('Book', bookSchema);


const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
    title: {    
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: "",
    },
    content: {
        type: String,
        default: "",
    },
});

const bookSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: true,
        },
        subtitle: {
            type: String,
            default: "",
        },
        author: {
            type: String,
            required: true,
        },
        coverImage: {
            type: String,
            default: "",
        },
        chapters: [chapterSchema], // ✅ plural
        status: {
            type: String,
            enum: ['draft', 'published'],
            default: 'draft',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
