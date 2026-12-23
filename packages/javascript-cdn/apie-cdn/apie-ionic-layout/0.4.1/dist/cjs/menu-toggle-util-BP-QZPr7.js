'use strict';

var index = require('./index-BdqkMGB5.js');

/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
// Given a menu, return whether or not the menu toggle should be visible
const updateVisibility = async (menu) => {
    const menuEl = await index.menuController.get(menu);
    return !!(menuEl && (await menuEl.isActive()));
};

exports.updateVisibility = updateVisibility;
