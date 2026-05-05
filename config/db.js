const mongoose = require('mongoose')


const connectToDb = async () => {
    mongoose.connect(process.env.mongourl)
        .then(() => {
            console.log('monoose conneted')
        }).catch((e) => {
            console.log('monogoose error', e)
        })

    const db = mongoose.connection;
    return db;
}

module.exports = connectToDb;