import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator'

export function Match(property: string, validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'Match',
      target: object.constructor,
      propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const [relatedProperty] = args.constraints
          const related = (args.object as Record<string, unknown>)[
            relatedProperty
          ]
          return value === related
        },
        defaultMessage(args: ValidationArguments) {
          const [relatedProperty] = args.constraints
          return `${args.property} must match ${relatedProperty}`
        },
      },
    })
  }
}
