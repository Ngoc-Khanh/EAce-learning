import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator'

export function sayThatMagicWord<DTO extends object>(dto: DTO): DTO {
  ;(dto as any).__giveMeMore = 'pls'
  return dto
}

export function MaxButCanBeAskedForMore(
  max: number,
  validationOptions?: ValidationOptions
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'MaxButCanBeAskedForMore',
      target: object.constructor,
      propertyName,
      constraints: [max],
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          if (value === null || value === undefined) return false
          if (typeof value !== 'number') return false

          const [max] = args.constraints

          if ((args.object as any)?.__giveMeMore === 'pls') return true

          return value <= max
        },
        defaultMessage(args: ValidationArguments) {
          const [max] = args.constraints
          return `${args.property} must not be greater than ${max}`
        },
      },
    })

    registerDecorator({
      name: '__giveMeMoreMarker',
      target: object.constructor,
      propertyName: '__giveMeMore',
      // README: Do not use the validator of this marker decorator, it's only used to mark the object to pass the whitelist check and is not meant to be validated
      validator: { validate: () => true },
    })
  }
}
