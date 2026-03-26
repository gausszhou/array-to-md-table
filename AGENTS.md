# array-to-md-table Project Documentation

## Package Manager

- **pnpm** - Primary package manager (preferred over npm/yarn)

## Tech Stack

- **TypeScript@^6.0.2** - Programming language with strict type checking
- **Jest@^30.3.0** - Test framework with ts-jest preset
- **Vitest** - Additional test runner (configured but not in package.json scripts)
- **Prettier@^3.8.1** - Code formatter (no explicit config file, uses defaults)

## Build Commands

### Development

```bash
pnpm run dev          # TypeScript compiler in watch mode
```

### Build

```bash
pnpm run build        # Compile TypeScript to dist/
pnpm run lint         # Type check only (noEmit)
```

### Testing

```bash
pnpm run test         # Run all tests with Jest
pnpm run test:watch   # Run tests in watch mode
pnpm run test:coverage # Run tests with coverage report

# Run single test file
npx jest tests/index.test.ts

# Run specific test by name
npx jest -t "should convert 2D array to markdown table"

# Run with Vitest (alternative test runner)
npx vitest run
npx vitest watch
```

### Publishing

```bash
pnpm run prepublishOnly  # Runs build before publishing
```

## Project Structure

```
array-to-md-table/
├── src/
│   └── index.ts        # Main implementation
├── tests/
│   └── index.test.ts   # Tests
├── dist/               # Compiled output (generated)
├── coverage/           # Test coverage reports (generated)
├── package.json
├── tsconfig.json
├── jest.config.js
├── vitest.config.ts
├── AGENTS.md
└── README.md
```

## Code Style Guidelines

### TypeScript Configuration

- Target: ES2020
- Module: CommonJS
- Strict mode: Enabled
- Declaration files: Generated
- Source maps: Enabled
- Root directory: `src/`
- Output directory: `dist/`

### Imports

- Use ES6 imports: `import { functionName } from './module'`
- Import types explicitly: `import type { TableOptions } from './index'`
- Group imports: external packages first, then internal modules

### Naming Conventions

- **Functions**: camelCase (e.g., `arrayToMarkdownTable`, `objectsToMarkdownTable`)
- **Interfaces**: PascalCase (e.g., `TableOptions`)
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE for true constants
- **Test files**: `*.test.ts` suffix
- **Test descriptions**: Use descriptive strings with `describe()` and `it()`

### Type Definitions

- Always define return types for functions
- Use `interface` for object shapes
- Use `type` for unions, intersections, and complex types
- Prefer `Record<string, any>` over `object` for dictionary types
- Use optional properties with `?` when appropriate
- Use `Promise<T>` for async functions

### Error Handling

- Use try-catch for external operations (e.g., Prettier formatting)
- Return empty string `''` for invalid inputs rather than throwing
- Use default parameter values for optional configurations
- Validate inputs at function boundaries

### Testing Patterns

- Use Jest's `describe()` and `it()` structure
- Test both happy paths and edge cases
- Use `async/await` for async function tests
- Use `expect().toBe()` for exact matches
- Use `expect().toContain()` for partial matches
- Test error cases with appropriate assertions

### Formatting

- No explicit Prettier config - uses default settings
- Line length: Not explicitly configured
- Semicolons: Required (TypeScript default)
- Quotes: Double quotes (based on existing code)
- Trailing commas: Not enforced

### Async/Await Pattern

- All exported functions return `Promise<string>`
- Use `async/await` consistently
- Handle async errors with try-catch

### Function Structure

1. Parameter destructuring with defaults
2. Input validation (early returns for invalid cases)
3. Data normalization
4. Main logic
5. Return formatted result

Example from existing code:

```typescript
export async function arrayToMarkdownTable(
  data: any[][],
  options: TableOptions = {},
): Promise<string> {
  const {
    headers = [],
    maxWidth = 50,
    ellipsis = "...",
    prettify = true,
  } = options;

  if (!Array.isArray(data) || data.length === 0) {
    return "";
  }
  // ... rest of implementation
}
```

## Testing Guidelines

### Test Structure

```typescript
describe('functionName', () => {
  it('should do something', async () => {
    // Arrange
    const input = /* test data */;

    // Act
    const result = await functionName(input);

    // Assert
    expect(result).toBe(expected);
  });

  it('should handle edge case', async () => {
    // Test edge cases
  });
});
```

### Test Coverage

- Aim for 100% coverage (currently configured with Jest)
- Coverage reports go to `coverage/` directory
- Use `--coverage` flag for detailed reports

## Development Workflow

1. **Make changes** in `src/` directory
2. **Run tests** to ensure functionality: `pnpm test`
3. **Type check** with `pnpm run lint`
4. **Build** with `pnpm run build`
5. **Test coverage** with `pnpm run test:coverage`

## Commit Guidelines

- Use meaningful commit messages
- Include test coverage for new features
- Ensure type checking passes before committing
- Build should succeed before pushing

## Notes for AI Agents

1. **Always run tests** after making changes
2. **Check TypeScript compilation** with `pnpm run lint`
3. **Follow existing patterns** in `src/index.ts`
4. **Add tests** for new functionality in `tests/index.test.ts`
5. **Use async/await** pattern for consistency
6. **Return empty strings** for invalid inputs rather than throwing
7. **Default parameters** should match existing conventions
8. **Document new options** in the `TableOptions` interface
9. **Update README.md** if API changes
10. **Run `pnpm run build`** before finalizing changes

## Language Guidelines

- **对话语言**: 与用户交流时使用中文
- **代码注释**: 保持英文注释（与现有代码一致）
- **文档**: 主要文档使用中文（如README.md），技术文档使用英文
- **错误信息**: 使用英文（与TypeScript/Jest输出一致）
- **提交信息**: 使用英文（遵循git惯例）
