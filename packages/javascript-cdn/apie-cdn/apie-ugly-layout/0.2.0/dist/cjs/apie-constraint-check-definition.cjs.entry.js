'use strict';

var index = require('./index-CaPCHSBp.js');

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
        return (index.h(index.Host, { key: 'f2c45cec64cb933bca2c312c1cd4d5db2575a05f' }, index.h("slot", { key: '8b5c53de0e97b2f6a9cc315c815b32629c28f008' })));
    }
};
ApieConstraintCheckDefinition.style = apieConstraintCheckDefinitionCss();

exports.apie_constraint_check_definition = ApieConstraintCheckDefinition;
