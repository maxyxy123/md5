import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';
export function IsAfterDate(property: string, options?: ValidationOptions) {
  return function(object: object, propertyName: string) {
    registerDecorator({ name:'isAfterDate', target:object.constructor, propertyName, constraints:[property], options,
      validator:{ validate(value:unknown,args:ValidationArguments) {
        const start = (args.object as Record<string,unknown>)[args.constraints[0]];
        return typeof value === 'string' && typeof start === 'string' && Date.parse(value) > Date.parse(start);
      }, defaultMessage(args:ValidationArguments) { return `${args.property} phải sau ${args.constraints[0]}`; } }
    });
  };
}
