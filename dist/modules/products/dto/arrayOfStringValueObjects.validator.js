"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ArrayOfStringValueObjects;
const class_validator_1 = require("class-validator");
function ArrayOfStringValueObjects(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'IsArrayOfStringValueObjects',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value, args) {
                    if (!Array.isArray(value)) {
                        args.constraints = ['NOT_ARRAY'];
                        return false;
                    }
                    if (value.length === 0) {
                        args.constraints = ['ARRAY_EMPTY'];
                        return false;
                    }
                    return value.every((item) => {
                        const values = Object.values(item);
                        if (typeof item !== 'object' || item === null) {
                            args.constraints = ['INVALID_ITEMS_TYPE'];
                            return false;
                        }
                        if (typeof values[0] !== 'string') {
                            args.constraints = ['NOT_STRING_VALUE'];
                            return false;
                        }
                        if (values[0] === '') {
                            args.constraints = ['EMPTY_VALUE'];
                            return false;
                        }
                        return typeof item === 'object' && item !== null;
                    });
                },
                defaultMessage(args) {
                    const errType = args.constraints?.[0];
                    switch (errType) {
                        case 'NOT_ARRAY': {
                            return `${args.property} must be an array`;
                        }
                        case 'ARRAY_EMPTY': {
                            return `${args.property} cannot be empty`;
                        }
                        case 'INVALID_ITEMS_TYPE': {
                            return `${args.property} must contain object`;
                        }
                        case 'TOO_MANY_VALUES_IN_SINGLE_OBJECT': {
                            return `${args.property} cannot contain more than 1 key: value`;
                        }
                        case 'NOT_STRING_VALUE': {
                            return `${args.property} must contain string value`;
                        }
                        case 'EMPTY_VALUE': {
                            return `${args.property} must have value`;
                        }
                        default: {
                            return `${args.property} is invalid!`;
                        }
                    }
                }
            }
        });
    };
}
//# sourceMappingURL=arrayOfStringValueObjects.validator.js.map