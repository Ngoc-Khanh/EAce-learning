# @template-lib (Library Template)

Starter template for scaffolding new service-bound libraries in the iMate monorepo. Service-bound libraries export domain models, entity interfaces, DTO interfaces, and constants that are shared between a service and its consumers.

## What's Included

A minimal library skeleton with pre-configured tooling:

```
src/
  .gitkeep                     # Empty src directory, ready for your code
```

### Pre-configured tooling:

- `nest-cli.json` -- NestJS CLI configuration (`deleteOutDir: false`)
- `tsconfig.json` / `tsconfig.build.json` -- TypeScript config
- `eslint.config.mjs` -- ESLint configuration
- `jest.config.mjs` -- Jest test configuration
- `package.json` -- build scripts, peer dependencies, file patterns

### Build output:

The `package.json` `files` field is configured to publish `**/*.js` and `**/*.d.ts`, and the build uses `nest build` followed by `tsc-alias` for path alias resolution.

## How to Use

1. Copy the entire `@template-lib` directory to `packages/<your-service-name>-lib`:

   ```bash
   cp -r packages/@template-lib packages/<your-service-name>-lib
   ```

2. Update `package.json`:
   - Change `name` from `@imate/service.changeme-lib` to `@imate/service.<your-service-name>-lib`
   - Update `description`

3. Create the standard library structure in `src/`:

   ```
   src/
     index.ts          # Service name constant: export const XService = '<name>';
     models/           # Domain model interfaces
     entities/         # Entity interfaces + injection tokens
     dto/              # DTO interfaces organized by feature
     consts/           # Domain constants
     values/           # Value objects (optional)
   ```

4. Install and build:

   ```bash
   cd packages/<your-service-name>-lib
   npm run setup
   ```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build library (`nest build` + `tsc-alias`) |
| `npm run setup` | Install, build, and link for local development |
| `npm run test` | Run unit tests |
| `npm run lint` | Lint TypeScript files |

## Conventions

- The library's `index.ts` should export a service name constant used by discovery:
  ```typescript
  export const MyService = 'my-service';
  ```

- Entity interfaces should use the symbol-based injection token pattern:
  ```typescript
  export interface IMyEntity { /* ... */ }
  export const IMyEntity = Symbol('IMyEntity');
  ```

- DTO interfaces should be organized by feature in `dto/<feature>/`.

- After modifying this library, rebuild it (`npm run build`) before dependent services can use the changes.

## Usage in Services

Add as a file dependency in your service's `package.json`:

```json
{
  "dependencies": {
    "@imate/service.<name>-lib": "file:../<name>-lib"
  }
}
```

Import from subpaths:

```typescript
import { MyService } from '@imate/service.<name>-lib';
import { IMyEntity } from '@imate/service.<name>-lib/entities';
import { ICreateMyEntityBodyDto } from '@imate/service.<name>-lib/dto';
```
