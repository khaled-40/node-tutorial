const emitter = require('./context');
const startPeriod = require('./emit');



emitter.on('bellRing', ({period, text}) => {
    console.log(`We need to run because ${period} ${text}`)
})


startPeriod();