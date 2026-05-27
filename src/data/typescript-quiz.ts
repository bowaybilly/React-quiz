type TypeScriptQuestionSeed = {
  prompt: string;
  correct?: string;
  corrects?: string[];
  distractors: string[];
  explanation: string;
  codeExample?: {
    title: string;
    code: string;
  };
};

function createTypeScriptQuestions(level: string, seeds: TypeScriptQuestionSeed[]) {
  return seeds.map((seed, index) => {
    const correctChoices = seed.corrects ?? [seed.correct ?? ""];
    const choices = [...correctChoices, ...seed.distractors];
    const rotateBy = index % choices.length;
    const rotatedChoices = [
      ...choices.slice(rotateBy),
      ...choices.slice(0, rotateBy),
    ];
    const answerIndices = rotatedChoices
      .map((choice, choiceIndex) =>
        correctChoices.includes(choice) ? choiceIndex : -1,
      )
      .filter((choiceIndex) => choiceIndex >= 0);

    return {
      id: `typescript-${level}-${index + 1}`,
      prompt: seed.prompt,
      choices: rotatedChoices,
      answerIndex: answerIndices[0] ?? 0,
      answerIndices,
      explanation: seed.explanation,
      codeExample: seed.codeExample,
    };
  });
}

const beginnerTypeScriptSeeds: TypeScriptQuestionSeed[] = [
  {
    prompt: "What does TypeScript add to JavaScript?",
    correct: "Static type checking",
    distractors: ["A new browser runtime", "A replacement for HTML", "A database engine"],
    explanation:
      "TypeScript checks types before runtime while still compiling to JavaScript.",
    codeExample: {
      title: "Typed variable",
      code: `const username: string = "Ada";`,
    },
  },
  {
    prompt: "Which annotation says a function returns a number?",
    correct: "function total(): number",
    distractors: ["function total(): string", "function total(): boolean", "function total(): void"],
    explanation: "The return type after the parentheses describes the function result.",
    codeExample: {
      title: "Return type",
      code: `function add(left: number, right: number): number {
  return left + right;
}`,
    },
  },
  {
    prompt: "Which type should represent true or false?",
    correct: "boolean",
    distractors: ["string", "number", "object"],
    explanation: "The boolean type represents true and false values.",
  },
  {
    prompt: "Which type represents an array of strings?",
    correct: "string[]",
    distractors: ["string", "Array", "object[]"],
    explanation: "string[] means every item in the array should be a string.",
    codeExample: {
      title: "Array type",
      code: `const tags: string[] = ["nextjs", "typescript"];`,
    },
  },
  {
    prompt: "What does a union type allow?",
    correct: "A value that can be one of several types",
    distractors: ["Only one exact string", "A private class field", "An npm workspace"],
    explanation:
      "Union types model values that may be one of multiple possible types.",
    codeExample: {
      title: "Union type",
      code: `type Status = "idle" | "loading" | "success" | "error";`,
    },
  },
  {
    prompt: "Which syntax makes a property optional?",
    correct: "name?: string",
    distractors: ["name!: string", "name* string", "optional name: string"],
    explanation: "A question mark marks a property as optional.",
  },
  {
    prompt: "What does an interface usually describe?",
    correct: "The shape of an object",
    distractors: ["The package manager", "The current URL", "A CSS selector"],
    explanation: "Interfaces are commonly used to name object shapes.",
    codeExample: {
      title: "Interface",
      code: `interface User {
  id: string;
  name: string;
}`,
    },
  },
  {
    prompt: "Which type is safest when a value is unknown?",
    correct: "unknown",
    distractors: ["any", "never", "void"],
    explanation:
      "unknown forces you to narrow the value before using it, unlike any.",
  },
  {
    prompt: "What does any do?",
    correct: "Disables type checking for that value",
    distractors: ["Makes code faster", "Creates a union", "Marks a value as impossible"],
    explanation:
      "any is an escape hatch. It can be useful, but overusing it removes TypeScript's protection.",
  },
  {
    prompt: "Which keyword creates a reusable type alias?",
    correct: "type",
    distractors: ["alias", "shape", "model"],
    explanation: "The type keyword creates a named alias for another type expression.",
  },
  {
    prompt: "Which keyword creates a reusable object contract?",
    correct: "interface",
    distractors: ["contract", "schema", "typedef"],
    explanation: "interface names object shapes and can be extended.",
  },
  {
    prompt: "What does void usually mean as a function return type?",
    correct: "The function does not return a useful value",
    distractors: ["The function returns a string", "The function never runs", "The function returns null only"],
    explanation: "void is used when callers should not use the function return value.",
  },
  {
    prompt: "What does never represent?",
    correct: "A value that should not occur",
    distractors: ["Any string", "A nullable object", "A promise result"],
    explanation:
      "never appears for impossible states or functions that never complete normally.",
  },
  {
    prompt: "Which type is best for React children?",
    correct: "React.ReactNode",
    distractors: ["string only", "HTMLElement", "Promise<string>"],
    explanation:
      "React.ReactNode covers strings, numbers, elements, fragments, null, and other renderable values.",
  },
  {
    prompt: "Which answers are primitive TypeScript types?",
    corrects: ["string", "number", "boolean"],
    distractors: ["component"],
    explanation: "string, number, and boolean are primitive value types.",
  },
  {
    prompt: "Which answers describe good beginner TypeScript habits?",
    corrects: ["Let TypeScript infer obvious types", "Annotate function boundaries"],
    distractors: ["Use any for every error", "Ignore compiler errors"],
    explanation:
      "Inference keeps code clean, while boundary annotations clarify inputs and outputs.",
  },
  {
    prompt: "What does type inference mean?",
    correct: "TypeScript can determine a type from the assigned value",
    distractors: ["Types are ignored", "Values are encrypted", "Imports are removed"],
    explanation:
      "TypeScript often understands a type without an explicit annotation.",
  },
  {
    prompt: "Which syntax types a function parameter?",
    correct: "name: string",
    distractors: ["string name", "name string", "name as string"],
    explanation: "Parameters are annotated with a colon followed by the type.",
  },
  {
    prompt: "What does null usually represent?",
    correct: "An intentional empty value",
    distractors: ["A number", "A type alias", "An object method"],
    explanation: "null is commonly used when a value is intentionally absent.",
  },
  {
    prompt: "What does undefined usually represent?",
    correct: "A value that has not been assigned",
    distractors: ["A CSS unit", "A database id", "A route group"],
    explanation: "undefined often means a variable or property has no assigned value.",
  },
  {
    prompt: "Which setting makes null and undefined checking stricter?",
    correct: "strictNullChecks",
    distractors: ["noEmit", "baseUrl", "jsx"],
    explanation:
      "strictNullChecks makes null and undefined distinct from other types.",
  },
  {
    prompt: "What does tsconfig.json configure?",
    correct: "TypeScript compiler options",
    distractors: ["Only image domains", "Only app routes", "Only npm scripts"],
    explanation: "tsconfig.json controls TypeScript project and compiler behavior.",
  },
  {
    prompt: "Which operator can narrow a union using runtime checks?",
    correct: "typeof",
    distractors: ["awaited", "keyof", "readonly"],
    explanation: "typeof checks can narrow primitive union types.",
  },
  {
    prompt: "Which syntax creates a literal string type?",
    correct: `"success"`,
    distractors: ["String", "text", "literal<string>"],
    explanation:
      "String literal types let specific strings become types, often inside unions.",
  },
  {
    prompt: "Which answers are useful for typing component props?",
    corrects: ["type Props = { title: string }", "interface Props { title: string }"],
    distractors: ["const Props = string", "props.json"],
    explanation: "Props can be modeled with either a type alias or an interface.",
  },
  {
    prompt: "What does readonly prevent?",
    correct: "Assigning to a property after creation",
    distractors: ["Reading a property", "Importing a module", "Rendering JSX"],
    explanation: "readonly marks a property as not assignable after initialization.",
  },
  {
    prompt: "Which type describes a promise that resolves to a user?",
    correct: "Promise<User>",
    distractors: ["User.Promise", "Async<User>", "User[]"],
    explanation: "Promise<T> describes an async value that resolves to T.",
  },
  {
    prompt: "Which syntax makes a variable accept a string or null?",
    correct: "string | null",
    distractors: ["string & null", "nullable string", "string/null"],
    explanation: "A union with null models a string value that may be absent.",
  },
  {
    prompt: "What is a compile-time type error?",
    correct: "An issue TypeScript finds before the code runs",
    distractors: ["A browser-only network error", "A production server log", "A CSS warning"],
    explanation: "TypeScript catches many issues while editing or building.",
  },
  {
    prompt: "Why should you avoid unnecessary explicit annotations?",
    correct: "They can add noise when inference is clear",
    distractors: ["They always break builds", "They disable JavaScript", "They remove JSX"],
    explanation:
      "Good TypeScript balances helpful annotations with readable inferred code.",
  },
];

const intermediateTypeScriptSeeds: TypeScriptQuestionSeed[] = [
  {
    prompt: "What does a generic type parameter do?",
    correct: "Lets a type or function work with different types safely",
    distractors: ["Disables type checking", "Creates CSS variables", "Runs code on the server"],
    explanation:
      "Generics preserve type information while making functions and types reusable.",
    codeExample: {
      title: "Generic function",
      code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}`,
    },
  },
  {
    prompt: "What does keyof User produce?",
    correct: "A union of User's property names",
    distractors: ["A list of property values", "A runtime object", "A React component"],
    explanation: "keyof creates a union of keys from an object type.",
  },
  {
    prompt: "What does Pick<User, 'id'> create?",
    correct: "A type with only the id property from User",
    distractors: ["A runtime user lookup", "A deleted id property", "A promise of User"],
    explanation: "Pick selects a subset of properties from an object type.",
  },
  {
    prompt: "What does Omit<User, 'password'> create?",
    correct: "A type without the password property",
    distractors: ["A type with only password", "A runtime encryption function", "A nullable User"],
    explanation: "Omit removes selected keys from an object type.",
  },
  {
    prompt: "Which utility makes every property optional?",
    correct: "Partial<T>",
    distractors: ["Required<T>", "Readonly<T>", "Record<T>"],
    explanation: "Partial<T> marks all properties of T as optional.",
  },
  {
    prompt: "Which utility makes every property required?",
    correct: "Required<T>",
    distractors: ["Partial<T>", "Pick<T>", "Exclude<T>"],
    explanation: "Required<T> removes optional modifiers from all properties.",
  },
  {
    prompt: "Which utility makes every property readonly?",
    correct: "Readonly<T>",
    distractors: ["Partial<T>", "Record<T>", "ReturnType<T>"],
    explanation: "Readonly<T> marks each property as readonly.",
  },
  {
    prompt: "Which utility maps keys to a value type?",
    correct: "Record<K, V>",
    distractors: ["Map<K, V>", "Object<K, V>", "Shape<K, V>"],
    explanation: "Record<K, V> creates an object type with keys K and values V.",
  },
  {
    prompt: "Which utility extracts a function's return type?",
    correct: "ReturnType<T>",
    distractors: ["Parameters<T>", "Awaited<T>", "InstanceType<T>"],
    explanation: "ReturnType<T> gets the return type of a function type.",
  },
  {
    prompt: "Which utility extracts a function's parameter tuple?",
    correct: "Parameters<T>",
    distractors: ["ReturnType<T>", "ConstructorParameters<T>", "Pick<T>"],
    explanation: "Parameters<T> returns a tuple of function parameter types.",
  },
  {
    prompt: "Which utility unwraps Promise-like values?",
    correct: "Awaited<T>",
    distractors: ["Promise<T>", "ReturnType<T>", "Async<T>"],
    explanation: "Awaited<T> models the type produced after awaiting a value.",
  },
  {
    prompt: "Which type combines two object types?",
    correct: "Intersection type",
    distractors: ["Union type", "Tuple type", "Literal type"],
    explanation: "An intersection like A & B combines requirements from both types.",
  },
  {
    prompt: "What is a discriminated union useful for?",
    correct: "Modeling related variants with a shared tag",
    distractors: ["Turning off strict mode", "Bundling files", "Changing CSS"],
    explanation:
      "Discriminated unions make state variants explicit and easier to narrow.",
    codeExample: {
      title: "Discriminated union",
      code: `type Result =
  | { status: "success"; data: string }
  | { status: "error"; message: string };`,
    },
  },
  {
    prompt: "Which answers help narrow a discriminated union?",
    corrects: ["Checking a shared status property", "Using a switch statement"],
    distractors: ["Casting to any immediately", "Deleting the tag property"],
    explanation:
      "A shared discriminant lets TypeScript know which variant is active.",
  },
  {
    prompt: "What does satisfies help with?",
    correct: "Checking a value against a type without widening it unnecessarily",
    distractors: ["Running async code", "Creating a CSS class", "Disabling type errors"],
    explanation:
      "satisfies validates shape while preserving useful literal information.",
    codeExample: {
      title: "satisfies",
      code: `const routes = {
  home: "/",
  docs: "/docs",
} satisfies Record<string, string>;`,
    },
  },
  {
    prompt: "Which answers are good uses for as const?",
    corrects: ["Preserving literal values", "Creating readonly tuple-like arrays"],
    distractors: ["Fetching server data", "Turning TypeScript off"],
    explanation:
      "as const narrows literals and marks object or array values readonly.",
  },
  {
    prompt: "What is a type guard?",
    correct: "A runtime check that narrows a type",
    distractors: ["A CSS reset", "A build command", "An npm package lock"],
    explanation:
      "Type guards connect runtime checks to safer static types.",
    codeExample: {
      title: "Type guard",
      code: `function isString(value: unknown): value is string {
  return typeof value === "string";
}`,
    },
  },
  {
    prompt: "Which syntax defines a custom type predicate?",
    correct: "value is User",
    distractors: ["value as User", "value has User", "User(value)"],
    explanation: "A predicate like value is User tells TypeScript how a guard narrows.",
  },
  {
    prompt: "What does NonNullable<T> remove?",
    correct: "null and undefined",
    distractors: ["string and number", "readonly modifiers", "function parameters"],
    explanation: "NonNullable<T> excludes null and undefined from T.",
  },
  {
    prompt: "What does Exclude<Union, Member> do?",
    correct: "Removes members from a union",
    distractors: ["Adds object keys", "Makes properties optional", "Reads runtime values"],
    explanation: "Exclude removes assignable members from a union type.",
  },
  {
    prompt: "What does Extract<Union, Member> do?",
    correct: "Keeps matching members from a union",
    distractors: ["Deletes object fields", "Creates a promise", "Runs a database query"],
    explanation: "Extract keeps union members assignable to another type.",
  },
  {
    prompt: "Which choices are common when typing async fetch results?",
    corrects: ["Define the expected response type", "Validate unknown JSON before trusting it"],
    distractors: ["Assume response.json() is always safe", "Cast everything to any"],
    explanation:
      "External data is untrusted. Use types for intent and validation for safety.",
  },
  {
    prompt: "What is declaration merging associated with?",
    correct: "Interfaces",
    distractors: ["Union types only", "String literals only", "Promise types only"],
    explanation: "Interfaces can merge declarations with the same name.",
  },
  {
    prompt: "What does module augmentation let you do?",
    correct: "Extend types from another module",
    distractors: ["Optimize images", "Start a server", "Create a route group"],
    explanation:
      "Module augmentation is useful when adding or refining third-party library types.",
  },
  {
    prompt: "What does noUncheckedIndexedAccess make safer?",
    correct: "Accessing array or object indexes",
    distractors: ["CSS imports", "Git branches", "Image sizes"],
    explanation:
      "It adds undefined to indexed access results when a key may be missing.",
  },
  {
    prompt: "Which tsconfig option prevents emitting JavaScript?",
    correct: "noEmit",
    distractors: ["strict", "jsx", "paths"],
    explanation: "noEmit lets TypeScript type-check without writing output files.",
  },
  {
    prompt: "Which tsconfig option supports import aliases?",
    correct: "paths",
    distractors: ["strict", "target", "module"],
    explanation: "paths maps import aliases such as @/* to source folders.",
  },
  {
    prompt: "Which answers are good for typing React event handlers?",
    corrects: ["Use React.ChangeEvent<HTMLInputElement>", "Let TypeScript infer inline handlers"],
    distractors: ["Use any for every event", "Use MouseEvent for all events"],
    explanation:
      "React provides event types, and inline handlers often infer their types automatically.",
  },
  {
    prompt: "Which type can represent a fixed pair of values?",
    correct: "Tuple",
    distractors: ["Record", "Union", "Interface only"],
    explanation: "Tuples model arrays with fixed positions and types.",
  },
  {
    prompt: "Which answers are signs of overusing type assertions?",
    corrects: ["Using as any to silence every error", "Casting external data without validation"],
    distractors: ["Writing type guards", "Using discriminated unions"],
    explanation:
      "Assertions bypass checks. They should be used carefully, especially with external data.",
  },
];

const advancedTypeScriptSeeds: TypeScriptQuestionSeed[] = [
  {
    prompt: "What does a conditional type do?",
    correct: "Chooses a type based on whether another type extends a condition",
    distractors: ["Runs an if statement at runtime", "Creates CSS media queries", "Starts a route handler"],
    explanation:
      "Conditional types are type-level branches using extends.",
    codeExample: {
      title: "Conditional type",
      code: `type IsString<T> = T extends string ? true : false;`,
    },
  },
  {
    prompt: "What does infer do inside a conditional type?",
    correct: "Captures part of a type for reuse",
    distractors: ["Imports a module", "Runs a promise", "Creates a React state value"],
    explanation:
      "infer introduces a type variable inside a conditional type pattern.",
    codeExample: {
      title: "infer",
      code: `type UnwrapPromise<T> = T extends Promise<infer Value> ? Value : T;`,
    },
  },
  {
    prompt: "Which answers describe mapped types?",
    corrects: ["They transform properties of another type", "They often iterate over keyof"],
    distractors: ["They map database rows at runtime", "They only work with strings"],
    explanation: "Mapped types create new object types by transforming keys and values.",
  },
  {
    prompt: "What does key remapping in mapped types use?",
    correct: "as",
    distractors: ["from", "into", "with"],
    explanation: "Mapped types can remap keys with an as clause.",
  },
  {
    prompt: "What can template literal types model?",
    correct: "String patterns at the type level",
    distractors: ["Only runtime template strings", "CSS files only", "Database schemas only"],
    explanation:
      "Template literal types compose and constrain string literal patterns.",
    codeExample: {
      title: "Template literal type",
      code: `type Route = \`/docs/\${string}\`;`,
    },
  },
  {
    prompt: "Which answers are advanced uses of template literal types?",
    corrects: ["Typed route strings", "Event names like onUserCreated"],
    distractors: ["Executing SQL", "Loading images"],
    explanation:
      "Template literal types are useful for strongly typed string conventions.",
  },
  {
    prompt: "What does variance describe?",
    correct: "How subtype relationships behave through generic types",
    distractors: ["How CSS cascades", "How routes are sorted", "How npm installs packages"],
    explanation:
      "Variance matters when generic types contain callbacks, arrays, or readonly data.",
  },
  {
    prompt: "Which function parameter setting is important for safer callback types?",
    correct: "strictFunctionTypes",
    distractors: ["skipLibCheck", "baseUrl", "incremental"],
    explanation:
      "strictFunctionTypes improves checking for function parameter compatibility.",
  },
  {
    prompt: "What does exhaustive checking with never help catch?",
    correct: "Missing cases in a union",
    distractors: ["Unused CSS classes", "Slow network requests", "Missing image alt text"],
    explanation:
      "Assigning unhandled variants to never reveals missing cases as unions evolve.",
    codeExample: {
      title: "Exhaustive check",
      code: `function assertNever(value: never): never {
  throw new Error(\`Unexpected value: \${value}\`);
}`,
    },
  },
  {
    prompt: "Which answers help model impossible UI states?",
    corrects: ["Discriminated unions", "Separate variants for loading, success, and error"],
    distractors: ["One object with many unrelated optional fields", "any"],
    explanation:
      "Explicit variants prevent contradictory states like loading and success at the same time.",
  },
  {
    prompt: "What does branded typing help model?",
    correct: "Values with the same runtime shape but different meanings",
    distractors: ["A CSS color palette", "A service worker cache", "A dynamic import"],
    explanation:
      "Brands distinguish values such as UserId and PostId even if both are strings.",
    codeExample: {
      title: "Branded type",
      code: `type UserId = string & { readonly brand: unique symbol };`,
    },
  },
  {
    prompt: "Which answers are good for library API design?",
    corrects: ["Expose helpful generics", "Prefer unknown over any at boundaries", "Model variants explicitly"],
    distractors: ["Require callers to cast everything"],
    explanation:
      "Good public types guide callers and preserve safety without excessive casting.",
  },
  {
    prompt: "What does const type parameter support help preserve?",
    correct: "Literal types passed into generic functions",
    distractors: ["Runtime constants only", "CSS variables", "Environment variables"],
    explanation:
      "const type parameters can preserve literal inference in generic APIs.",
  },
  {
    prompt: "Which answers are useful when typing Next.js route params?",
    corrects: ["Explicit params object shape", "Awaiting params when the framework type expects a Promise"],
    distractors: ["Typing params as any forever", "Reading params from localStorage"],
    explanation:
      "Modern Next.js route params can be typed directly, and current docs may use Promise-shaped params.",
  },
  {
    prompt: "What does skipLibCheck skip?",
    correct: "Type checking declaration files",
    distractors: ["All app type checking", "All build output", "All JSX checking"],
    explanation:
      "skipLibCheck can speed builds by skipping .d.ts checking, but app code is still checked.",
  },
  {
    prompt: "Which answers are risks of skipLibCheck?",
    corrects: ["Hidden incompatibilities in dependency types", "Less confidence in declaration files"],
    distractors: ["It disables JavaScript runtime", "It removes React"],
    explanation:
      "skipLibCheck is common, but it can hide issues in type declarations.",
  },
  {
    prompt: "What does isolatedModules require?",
    correct: "Files must be safe to transpile independently",
    distractors: ["All files must be Client Components", "No imports can be used", "Every file must export metadata"],
    explanation:
      "isolatedModules catches patterns that single-file transpilers cannot safely compile.",
  },
  {
    prompt: "Which answers help type external API data robustly?",
    corrects: ["Treat JSON as unknown first", "Validate at runtime", "Convert validated data to app types"],
    distractors: ["Trust all network responses"],
    explanation:
      "TypeScript does not validate runtime data. Runtime validation closes that gap.",
  },
  {
    prompt: "What does a recursive type model?",
    correct: "A shape that contains itself",
    distractors: ["A runtime loop only", "A CSS cascade", "A Next.js redirect"],
    explanation:
      "Recursive types can model trees, nested comments, and JSON-like structures.",
  },
  {
    prompt: "Which answers are useful when designing form state types?",
    corrects: ["Discriminated variants for status", "Typed field errors", "Server response types"],
    distractors: ["A single any object"],
    explanation:
      "Typed form state makes loading, validation, success, and errors easier to reason about.",
  },
  {
    prompt: "What does satisfies often improve compared with as?",
    correct: "It checks compatibility without forcing an assertion",
    distractors: ["It runs faster at runtime", "It imports modules", "It creates a service worker"],
    explanation:
      "satisfies validates the value while keeping its specific inferred type.",
  },
  {
    prompt: "Which choices can make advanced types too costly?",
    corrects: ["Deep recursive conditional types", "Overly clever public utility types"],
    distractors: ["Clear interfaces", "Simple unions"],
    explanation:
      "Advanced type tricks can slow tooling and confuse users when overused.",
  },
  {
    prompt: "Which answers are good interview explanations for any vs unknown?",
    corrects: ["any opts out of checking", "unknown requires narrowing before use"],
    distractors: ["unknown disables strict mode", "any is always safer"],
    explanation:
      "unknown is the safer boundary type; any should be an intentional escape hatch.",
  },
  {
    prompt: "What is a type-level test useful for?",
    correct: "Verifying that complex types behave as expected",
    distractors: ["Testing browser clicks", "Checking image loading", "Running Lighthouse"],
    explanation:
      "Type-level tests can protect library and utility types from regressions.",
  },
  {
    prompt: "Which answers belong in a senior TypeScript code review?",
    corrects: ["Question unnecessary assertions", "Check runtime validation at boundaries", "Look for impossible states"],
    distractors: ["Demand every variable has an explicit type"],
    explanation:
      "Senior TypeScript review focuses on safety, clarity, and boundary correctness.",
  },
  {
    prompt: "What does moduleResolution influence?",
    correct: "How TypeScript resolves imported modules",
    distractors: ["How React renders state", "How CSS colors compile", "How Git merges branches"],
    explanation:
      "moduleResolution controls how import paths map to files and package exports.",
  },
  {
    prompt: "Which answers are important for monorepo TypeScript setups?",
    corrects: ["Project references", "Path aliases", "Consistent tsconfig bases"],
    distractors: ["One global any type"],
    explanation:
      "Monorepos often need coordinated TypeScript configuration and references.",
  },
  {
    prompt: "What do project references help with?",
    correct: "Composing and incrementally building TypeScript projects",
    distractors: ["Changing browser storage", "Creating icons", "Disabling lint"],
    explanation:
      "Project references let larger TypeScript codebases build in parts.",
  },
  {
    prompt: "Which answers indicate type design is helping product work?",
    corrects: ["Fewer invalid states", "Safer refactors", "Clearer API contracts"],
    distractors: ["More casts than logic"],
    explanation:
      "Good types make product changes safer and easier to understand.",
  },
  {
    prompt: "What is the best advanced TypeScript instinct?",
    correct: "Use powerful types only when they clarify real behavior",
    distractors: ["Always write the most complex type possible", "Replace all tests with types", "Avoid runtime validation"],
    explanation:
      "Great TypeScript balances precision, maintainability, and runtime truth.",
  },
];

export const typescriptSections = [
  {
    id: "typescript-beginner",
    title: "TypeScript Beginner",
    focus: "Core TypeScript syntax, primitives, functions, props, and safe basics",
    accent: "bg-amber-500",
    questions: createTypeScriptQuestions("beginner", beginnerTypeScriptSeeds),
  },
  {
    id: "typescript-intermediate",
    title: "TypeScript Intermediate",
    focus: "Generics, utilities, narrowing, tsconfig, and React typing patterns",
    accent: "bg-cyan-500",
    questions: createTypeScriptQuestions(
      "intermediate",
      intermediateTypeScriptSeeds,
    ),
  },
  {
    id: "typescript-advanced",
    title: "TypeScript Advanced",
    focus: "Conditional types, inference, robust boundaries, and senior tradeoffs",
    accent: "bg-fuchsia-500",
    questions: createTypeScriptQuestions("advanced", advancedTypeScriptSeeds),
  },
];
