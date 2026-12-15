'use strict';

var index = require('./index-D3mJ1Cix.js');

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const getCapacitor = () => {
    if (index.win !== undefined) {
        return index.win.Capacitor;
    }
    return undefined;
};

exports.getCapacitor = getCapacitor;
