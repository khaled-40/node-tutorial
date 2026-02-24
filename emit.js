const emitter = require('./context');

 const startPeriod = () => {
    setTimeout(() => {
        emitter.emit('bellRing', {
            period: 'first',
            text: 'class ended!'
        })
    }, 3000)

}

module.exports = startPeriod;

