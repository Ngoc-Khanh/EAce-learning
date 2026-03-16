export interface IUseCase<Command, Result, Async extends boolean = true> {
  handle(
    command: Command
  ): Async extends true ? Promise<Result | never> : Result | never
}

export interface IGenericUseCase<Command, Async extends boolean = true> {
  handle<Result = any>(
    command: Command
  ): Async extends true ? Promise<Result | never> : Result | never
}
