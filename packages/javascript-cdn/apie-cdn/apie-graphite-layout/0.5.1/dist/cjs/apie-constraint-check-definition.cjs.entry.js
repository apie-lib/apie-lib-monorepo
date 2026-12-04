'use strict';

var index = require('./index-Br8lHLzc.js');

const apieConstraintCheckDefinitionCss = () => `:host{display:none}`;

const ApieConstraintCheckDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieConstraintCheckDefinition)
            index.registerInstance(this, hostRef);
        this.inverseCheck = false;
        this.exactMatch = undefined;
        this.status = 'idle';
    }
    get constraint() {
        return {
            fieldType: 'constraint',
            message: this.message,
            inverseCheck: this.inverseCheck,
            exactMatch: this.exactMatch === undefined ? this.value : this.exactMatch,
            pattern: this.pattern,
            serverSide: this.exactMatch !== undefined,
            minLength: this.minLength,
            maxLength: this.maxLength,
        };
    }
    async getDefinition() {
        this.status = 'built';
        return Promise.resolve(this.constraint);
    }
    render() {
        return (index.h(index.Host, { key: '29eb990e762f335190c369116983144eca1cdfc6' }, index.h("slot", { key: '3b7ffa73704f4e5aaf7b8c255135ddb9bd00cfd6' })));
    }
};
ApieConstraintCheckDefinition.style = apieConstraintCheckDefinitionCss();

exports.apie_constraint_check_definition = ApieConstraintCheckDefinition;
