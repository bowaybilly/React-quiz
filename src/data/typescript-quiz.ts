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

type TypeScriptTopic = {
  name: string;
  use: string;
  habit: string;
  pitfall: string;
  snippet: string;
};

function createTopicSeeds(
  level: "beginner" | "intermediate" | "advanced",
  topics: TypeScriptTopic[],
): TypeScriptQuestionSeed[] {
  return topics.flatMap((topic) => [
    {
      prompt: `In TypeScript, what is ${topic.name} mainly used for?`,
      correct: topic.use,
      distractors: [
        "Styling components at runtime",
        "Changing the browser event loop",
        "Replacing JavaScript execution",
      ],
      explanation: `${topic.name} helps with ${topic.use.toLowerCase()}.`,
      codeExample: {
        title: `${level} example: ${topic.name}`,
        code: topic.snippet,
      },
    },
    {
      prompt: `Which choices are good habits when working with ${topic.name}?`,
      corrects: [topic.habit, "Keep the type close to the real data shape"],
      distractors: [topic.pitfall, "Use any whenever TypeScript asks a question"],
      explanation: `${topic.name} is most useful when the type expresses real intent without hiding unsafe assumptions.`,
      codeExample: {
        title: `${level} habit: ${topic.name}`,
        code: topic.snippet,
      },
    },
  ]);
}

const beginnerTypeScriptExtraSeeds = createTopicSeeds("beginner", [
  {
    name: "string annotations",
    use: "describing text values",
    habit: "Let obvious string literals infer when the type is clear",
    pitfall: "Annotate every literal even when it adds noise",
    snippet: `const title: string = "Next.js Quiz";`,
  },
  {
    name: "number annotations",
    use: "describing numeric values",
    habit: "Use number for counts, indexes, and measurements",
    pitfall: "Use string for values that need numeric comparison",
    snippet: `const score: number = 27;`,
  },
  {
    name: "boolean annotations",
    use: "describing true or false values",
    habit: "Name booleans like isOpen or hasAccess",
    pitfall: "Use vague names like data for boolean state",
    snippet: `const isComplete: boolean = false;`,
  },
  {
    name: "array types",
    use: "describing lists of similar values",
    habit: "Type the item shape rather than the array as any[]",
    pitfall: "Use any[] for mixed values without a reason",
    snippet: `const categories: string[] = ["Beginner", "Advanced"];`,
  },
  {
    name: "object types",
    use: "describing named properties on an object",
    habit: "Model required and optional properties intentionally",
    pitfall: "Use object when the property shape is known",
    snippet: `type Question = { prompt: string; choices: string[] };`,
  },
  {
    name: "optional properties",
    use: "describing values that may be missing",
    habit: "Handle undefined before using optional values",
    pitfall: "Assume optional values always exist",
    snippet: `type User = { name: string; avatarUrl?: string };`,
  },
  {
    name: "function parameter types",
    use: "documenting function inputs",
    habit: "Annotate reusable function boundaries",
    pitfall: "Leave public function parameters as implicit any",
    snippet: `function greet(name: string) {
  return \`Hello, \${name}\`;
}`,
  },
  {
    name: "function return types",
    use: "documenting function outputs",
    habit: "Add return types to exported utilities",
    pitfall: "Hide unexpected return changes in shared functions",
    snippet: `function percent(score: number, total: number): number {
  return Math.round((score / total) * 100);
}`,
  },
  {
    name: "literal unions",
    use: "limiting values to known strings",
    habit: "Use literal unions for status and mode values",
    pitfall: "Use a broad string when only a few values are allowed",
    snippet: `type Level = "beginner" | "intermediate" | "advanced";`,
  },
  {
    name: "null unions",
    use: "modeling an intentionally empty value",
    habit: "Check for null before reading properties",
    pitfall: "Pretend null cannot happen in UI state",
    snippet: `type CurrentUser = { id: string } | null;`,
  },
  {
    name: "undefined checks",
    use: "handling values that may not be assigned",
    habit: "Narrow undefined before rendering or calling methods",
    pitfall: "Use non-null assertions before understanding the data flow",
    snippet: `const first = questions[0];
if (first) console.log(first.prompt);`,
  },
  {
    name: "type aliases",
    use: "naming reusable type expressions",
    habit: "Use aliases for unions, objects, and shared shapes",
    pitfall: "Duplicate the same object type in many files",
    snippet: `type AnswerId = string;`,
  },
  {
    name: "interfaces",
    use: "naming object contracts",
    habit: "Use interfaces when an object shape may be extended",
    pitfall: "Use interfaces for primitive unions",
    snippet: `interface Course {
  title: string;
  lessons: number;
}`,
  },
  {
    name: "React prop types",
    use: "describing component inputs",
    habit: "Keep prop types beside the component that owns them",
    pitfall: "Accept props as any in reusable components",
    snippet: `type BadgeProps = { label: string };
function Badge({ label }: BadgeProps) {
  return <span>{label}</span>;
}`,
  },
  {
    name: "React children types",
    use: "typing renderable child content",
    habit: "Use React.ReactNode for flexible children",
    pitfall: "Type children as string when elements are allowed",
    snippet: `type PanelProps = { children: React.ReactNode };`,
  },
  {
    name: "event handler inference",
    use: "letting JSX infer event types",
    habit: "Use inline handlers when inference is obvious",
    pitfall: "Type every event as any",
    snippet: `<input onChange={(event) => setValue(event.target.value)} />`,
  },
  {
    name: "ChangeEvent types",
    use: "typing extracted input handlers",
    habit: "Use the matching element type for extracted handlers",
    pitfall: "Use HTMLDivElement for input change events",
    snippet: `function onChange(event: React.ChangeEvent<HTMLInputElement>) {
  setValue(event.target.value);
}`,
  },
  {
    name: "MouseEvent types",
    use: "typing extracted mouse handlers",
    habit: "Use button-specific event types for button handlers",
    pitfall: "Use a generic any event for all clicks",
    snippet: `function onClick(event: React.MouseEvent<HTMLButtonElement>) {
  event.currentTarget.blur();
}`,
  },
  {
    name: "useState inference",
    use: "inferring state from an initial value",
    habit: "Let simple initial values infer state type",
    pitfall: "Over-annotate simple useState calls",
    snippet: `const [count, setCount] = useState(0);`,
  },
  {
    name: "useState explicit generics",
    use: "typing state that starts empty",
    habit: "Add a generic when initial state is null or empty",
    pitfall: "Let empty arrays infer never[] by accident",
    snippet: `const [user, setUser] = useState<User | null>(null);`,
  },
  {
    name: "readonly properties",
    use: "preventing reassignment to object fields",
    habit: "Use readonly for ids and immutable data",
    pitfall: "Mark everything readonly without considering updates",
    snippet: `type User = { readonly id: string; name: string };`,
  },
  {
    name: "readonly arrays",
    use: "preventing array mutation through a type",
    habit: "Use readonly arrays for inputs that should not be changed",
    pitfall: "Mutate props passed into a component",
    snippet: `function List({ items }: { items: readonly string[] }) {
  return items.map((item) => <p key={item}>{item}</p>);
}`,
  },
  {
    name: "Promise types",
    use: "describing asynchronous results",
    habit: "Type async functions by their resolved value",
    pitfall: "Forget that async functions return Promise values",
    snippet: `async function loadUser(): Promise<User> {
  return fetchUser();
}`,
  },
  {
    name: "unknown at boundaries",
    use: "safely representing untrusted values",
    habit: "Narrow unknown before reading properties",
    pitfall: "Cast unknown to a specific type without checks",
    snippet: `function print(value: unknown) {
  if (typeof value === "string") console.log(value.toUpperCase());
}`,
  },
  {
    name: "basic narrowing",
    use: "refining unions with runtime checks",
    habit: "Use typeof, equality, and truthiness checks intentionally",
    pitfall: "Access union-specific properties before narrowing",
    snippet: `function format(value: string | number) {
  return typeof value === "number" ? value.toFixed(2) : value.trim();
}`,
  },
  {
    name: "truthiness checks",
    use: "filtering absent values",
    habit: "Be careful when empty string or zero are valid",
    pitfall: "Treat all falsy values as missing",
    snippet: `if (message !== undefined) {
  show(message);
}`,
  },
  {
    name: "enum alternatives",
    use: "modeling named options with unions",
    habit: "Prefer literal unions for simple app modes",
    pitfall: "Reach for enums before a union would do",
    snippet: `type Theme = "light" | "dark" | "system";`,
  },
  {
    name: "basic tuples",
    use: "describing fixed-position arrays",
    habit: "Use tuples when positions have meaning",
    pitfall: "Use tuples for arbitrary growing lists",
    snippet: `type Coordinate = [x: number, y: number];`,
  },
  {
    name: "imported types",
    use: "sharing type definitions across files",
    habit: "Use import type for type-only imports",
    pitfall: "Create circular runtime imports for types",
    snippet: `import type { QuizQuestion } from "./quiz";`,
  },
  {
    name: "exported types",
    use: "making shared contracts available",
    habit: "Export app-level contracts from clear modules",
    pitfall: "Hide shared types inside unrelated components",
    snippet: `export type QuizLevel = "beginner" | "advanced";`,
  },
  {
    name: "compiler errors",
    use: "finding type mistakes before runtime",
    habit: "Read the first error closely before changing many files",
    pitfall: "Silence errors with broad assertions first",
    snippet: `// Type 'number' is not assignable to type 'string'.`,
  },
  {
    name: "strict mode",
    use: "enabling stronger type checking",
    habit: "Keep strict mode on for new projects",
    pitfall: "Disable strict mode to avoid learning the error",
    snippet: `{
  "compilerOptions": {
    "strict": true
  }
}`,
  },
  {
    name: "optional chaining",
    use: "safely reading nested optional values",
    habit: "Use it when a middle value may be nullish",
    pitfall: "Use it to hide unclear data modeling",
    snippet: `const city = user.address?.city;`,
  },
  {
    name: "nullish coalescing",
    use: "providing defaults only for null or undefined",
    habit: "Use ?? when zero and empty string are valid",
    pitfall: "Use || when falsy values should be preserved",
    snippet: `const pageSize = input.pageSize ?? 20;`,
  },
  {
    name: "type-only imports",
    use: "separating type imports from runtime imports",
    habit: "Use import type for types in shared modules",
    pitfall: "Accidentally import runtime code just for a type",
    snippet: `import type { Metadata } from "next";`,
  },
]);

const intermediateTypeScriptExtraSeeds = createTopicSeeds("intermediate", [
  {
    name: "generic React components",
    use: "preserving item types in reusable components",
    habit: "Let callers provide strongly typed data and render functions",
    pitfall: "Collapse reusable component data to any",
    snippet: `type ListProps<T> = {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
};`,
  },
  {
    name: "generic constraints",
    use: "requiring a minimum shape while keeping flexibility",
    habit: "Constrain only the properties you actually need",
    pitfall: "Over-constrain generics with unrelated fields",
    snippet: `function byId<T extends { id: string }>(items: T[]) {
  return new Map(items.map((item) => [item.id, item]));
}`,
  },
  {
    name: "keyof constraints",
    use: "safely selecting object properties",
    habit: "Use keyof when callers choose property names",
    pitfall: "Accept arbitrary strings for known object keys",
    snippet: `function get<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}`,
  },
  {
    name: "indexed access types",
    use: "reusing the type of a property",
    habit: "Use T[K] to keep property access type-safe",
    pitfall: "Duplicate property types manually",
    snippet: `type UserName = User["name"];`,
  },
  {
    name: "mapped optional types",
    use: "transforming every property in an object type",
    habit: "Use mapped types for systematic transformations",
    pitfall: "Write repetitive property-by-property variants",
    snippet: `type Optional<T> = { [K in keyof T]?: T[K] };`,
  },
  {
    name: "mapped readonly types",
    use: "making a whole object immutable by type",
    habit: "Use mapped types for consistent readonly transforms",
    pitfall: "Mark only some fields readonly by accident",
    snippet: `type Immutable<T> = { readonly [K in keyof T]: T[K] };`,
  },
  {
    name: "Record for lookup tables",
    use: "typing objects keyed by known values",
    habit: "Use Record for complete maps from a union",
    pitfall: "Use loose string keys when keys are known",
    snippet: `type Level = "beginner" | "advanced";
const labels: Record<Level, string> = {
  beginner: "Beginner",
  advanced: "Advanced",
};`,
  },
  {
    name: "Pick for view models",
    use: "selecting fields needed by a UI",
    habit: "Pick only the fields a component needs",
    pitfall: "Pass full database models everywhere",
    snippet: `type UserCard = Pick<User, "id" | "name" | "avatarUrl">;`,
  },
  {
    name: "Omit for safe API responses",
    use: "removing fields that should not leave a boundary",
    habit: "Omit secret fields from public response types",
    pitfall: "Expose passwordHash in shared user types",
    snippet: `type PublicUser = Omit<User, "passwordHash">;`,
  },
  {
    name: "Partial for patch payloads",
    use: "modeling updates where only some fields are sent",
    habit: "Use Partial for patch-like updates",
    pitfall: "Use Partial for data that must be complete",
    snippet: `type UserPatch = Partial<Pick<User, "name" | "email">>;`,
  },
  {
    name: "Required for normalized data",
    use: "making optional properties required after processing",
    habit: "Use Required after defaults are filled",
    pitfall: "Claim fields are required before validation",
    snippet: `type CompleteSettings = Required<Settings>;`,
  },
  {
    name: "ReturnType for derived types",
    use: "reusing a function's output type",
    habit: "Use ReturnType when a helper is the source of truth",
    pitfall: "Manually duplicate complex returned object types",
    snippet: `type Config = ReturnType<typeof createConfig>;`,
  },
  {
    name: "Parameters for wrappers",
    use: "reusing a function's input tuple",
    habit: "Use Parameters when wrapping an existing function",
    pitfall: "Let wrapper signatures drift from wrapped functions",
    snippet: `type LogArgs = Parameters<typeof console.log>;`,
  },
  {
    name: "Awaited for async helpers",
    use: "getting the resolved type of async work",
    habit: "Use Awaited with ReturnType for async helpers",
    pitfall: "Forget to unwrap Promise types in data models",
    snippet: `type User = Awaited<ReturnType<typeof getUser>>;`,
  },
  {
    name: "custom type guards",
    use: "narrowing unknown values with reusable checks",
    habit: "Return a type predicate from guard functions",
    pitfall: "Return boolean and expect TypeScript to infer the predicate",
    snippet: `function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "id" in value;
}`,
  },
  {
    name: "assertion functions",
    use: "throwing when a value does not match a type",
    habit: "Use asserts for guard utilities that stop execution",
    pitfall: "Assert success without checking anything",
    snippet: `function assertUser(value: unknown): asserts value is User {
  if (!isUser(value)) throw new Error("Invalid user");
}`,
  },
  {
    name: "discriminated async state",
    use: "modeling loading, success, and error states safely",
    habit: "Use a status tag with variant-specific data",
    pitfall: "Use optional data and optional error on one loose object",
    snippet: `type AsyncState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };`,
  },
  {
    name: "exhaustive switch checks",
    use: "catching missing union cases",
    habit: "Use never in the default branch",
    pitfall: "Ignore new union variants silently",
    snippet: `default: {
  const _exhaustive: never = state;
  return _exhaustive;
}`,
  },
  {
    name: "satisfies for configs",
    use: "checking object shape while preserving literals",
    habit: "Use satisfies for config-like objects",
    pitfall: "Use as to force incompatible config through",
    snippet: `const routes = {
  home: "/",
  quiz: "/quiz",
} satisfies Record<string, \`/\${string}\`>;`,
  },
  {
    name: "as const for constants",
    use: "preserving exact literal values",
    habit: "Use as const for fixed option lists",
    pitfall: "Use as const on data that should be mutable",
    snippet: `const levels = ["beginner", "advanced"] as const;
type Level = (typeof levels)[number];`,
  },
  {
    name: "const assertions for routes",
    use: "creating unions from arrays of constants",
    habit: "Derive types from single-source constant arrays",
    pitfall: "Maintain route strings and route types separately",
    snippet: `const routes = ["/", "/quiz", "/settings"] as const;
type Route = (typeof routes)[number];`,
  },
  {
    name: "React ComponentProps",
    use: "extracting props from an existing component",
    habit: "Use ComponentProps when wrapping components",
    pitfall: "Rewrite third-party component props manually",
    snippet: `type ButtonProps = React.ComponentProps<"button">;`,
  },
  {
    name: "React ElementRef",
    use: "typing refs to intrinsic or component elements",
    habit: "Use ElementRef for forwarded refs",
    pitfall: "Guess DOM ref types by hand",
    snippet: `type ButtonRef = React.ElementRef<"button">;`,
  },
  {
    name: "typed reducer actions",
    use: "modeling reducer events as a union",
    habit: "Use discriminated action unions",
    pitfall: "Use action: any in reducers",
    snippet: `type Action =
  | { type: "answer"; id: string }
  | { type: "reset" };`,
  },
  {
    name: "typed context values",
    use: "sharing data through React context safely",
    habit: "Include null checks or a safe custom hook",
    pitfall: "Create context with {} as any",
    snippet: `const QuizContext = createContext<QuizContextValue | null>(null);`,
  },
  {
    name: "API response unions",
    use: "modeling success and failure responses",
    habit: "Use explicit ok true or false variants",
    pitfall: "Return one loose object with optional everything",
    snippet: `type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };`,
  },
  {
    name: "form error maps",
    use: "typing field-level validation errors",
    habit: "Key errors by known form fields",
    pitfall: "Use any for validation results",
    snippet: `type FieldErrors<T> = Partial<Record<keyof T, string>>;`,
  },
  {
    name: "noUncheckedIndexedAccess",
    use: "making indexed reads include undefined",
    habit: "Handle missing values after array or map access",
    pitfall: "Assume every lookup succeeds",
    snippet: `const choice = choices[index];
if (!choice) return null;`,
  },
  {
    name: "exactOptionalPropertyTypes",
    use: "making optional properties more precise",
    habit: "Differentiate missing from explicitly undefined",
    pitfall: "Treat optional and undefined as identical everywhere",
    snippet: `type Options = { theme?: "light" | "dark" };`,
  },
  {
    name: "path aliases",
    use: "simplifying stable import paths",
    habit: "Keep aliases consistent with tsconfig paths",
    pitfall: "Create too many aliases for nearby files",
    snippet: `{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}`,
  },
  {
    name: "type-only exports",
    use: "sharing types without runtime imports",
    habit: "Use export type for type-only barrels",
    pitfall: "Mix runtime side effects into type barrels",
    snippet: `export type { QuizQuestion } from "./quiz";`,
  },
  {
    name: "module augmentation",
    use: "extending third-party module types",
    habit: "Keep augmentations narrow and documented",
    pitfall: "Patch library types globally without reason",
    snippet: `declare module "next-auth" {
  interface Session {
    userId: string;
  }
}`,
  },
  {
    name: "declaration files",
    use: "declaring types for untyped modules",
    habit: "Add minimal .d.ts files for untyped imports",
    pitfall: "Declare everything as any forever",
    snippet: `declare module "*.md" {
  const content: string;
  export default content;
}`,
  },
  {
    name: "runtime validation pairing",
    use: "bridging TypeScript types and untrusted data",
    habit: "Validate JSON at runtime before using it as typed data",
    pitfall: "Assume TypeScript validates API responses at runtime",
    snippet: `const payload: unknown = await response.json();
if (!isUser(payload)) throw new Error("Invalid user");`,
  },
  {
    name: "typed fetch helpers",
    use: "centralizing response typing for repeated requests",
    habit: "Return typed data from one small helper after validation",
    pitfall: "Repeat unsafe response.json() casts at every call site",
    snippet: `async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json() as Promise<T>;
}`,
  },
]);

const advancedTypeScriptExtraSeeds = createTopicSeeds("advanced", [
  {
    name: "distributive conditional types",
    use: "applying conditional logic to each union member",
    habit: "Use distribution intentionally with union inputs",
    pitfall: "Accidentally distribute when you need whole-union checks",
    snippet: `type ToArray<T> = T extends unknown ? T[] : never;`,
  },
  {
    name: "non-distributive conditionals",
    use: "checking a whole union as one type",
    habit: "Wrap both sides in tuples to stop distribution",
    pitfall: "Debug a union result without checking distribution",
    snippet: `type IsString<T> = [T] extends [string] ? true : false;`,
  },
  {
    name: "infer with tuples",
    use: "extracting parts of tuple types",
    habit: "Use infer to name head or tail pieces",
    pitfall: "Write many overloads for simple tuple extraction",
    snippet: `type Head<T extends readonly unknown[]> =
  T extends readonly [infer First, ...unknown[]] ? First : never;`,
  },
  {
    name: "infer with functions",
    use: "extracting function input or output types",
    habit: "Use infer to simplify reusable type utilities",
    pitfall: "Duplicate function signatures manually",
    snippet: `type FnReturn<T> = T extends (...args: any[]) => infer R ? R : never;`,
  },
  {
    name: "template literal route types",
    use: "constraining string route patterns",
    habit: "Use template literals for predictable string contracts",
    pitfall: "Use broad string for every route-like value",
    snippet: `type BlogRoute = \`/blog/\${string}\`;`,
  },
  {
    name: "template literal event names",
    use: "deriving event names from object keys",
    habit: "Generate event strings from source object keys",
    pitfall: "Maintain event names separately from the model",
    snippet: `type ChangedEvent<T> = \`\${Extract<keyof T, string>}Changed\`;`,
  },
  {
    name: "key remapping",
    use: "renaming keys in mapped types",
    habit: "Use as clauses for systematic key transforms",
    pitfall: "Manually rewrite every transformed property",
    snippet: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};`,
  },
  {
    name: "deep readonly types",
    use: "making nested structures immutable by type",
    habit: "Use deep transforms only where mutation must be impossible",
    pitfall: "Make all app data deeply readonly without need",
    snippet: `type DeepReadonly<T> = {
  readonly [K in keyof T]: DeepReadonly<T[K]>;
};`,
  },
  {
    name: "recursive JSON types",
    use: "modeling nested JSON data",
    habit: "Keep recursive types small and understandable",
    pitfall: "Pretend all JSON is already trusted app data",
    snippet: `type Json =
  | string | number | boolean | null
  | Json[]
  | { [key: string]: Json };`,
  },
  {
    name: "branded identifiers",
    use: "preventing mixups between same-shaped ids",
    habit: "Brand ids when confusing them would be dangerous",
    pitfall: "Brand every string without a real safety benefit",
    snippet: `type Brand<T, Name extends string> = T & { readonly __brand: Name };
type UserId = Brand<string, "UserId">;`,
  },
  {
    name: "opaque public types",
    use: "hiding implementation details behind exported types",
    habit: "Expose only the operations callers should use",
    pitfall: "Leak internal representation through public APIs",
    snippet: `export type Token = string & { readonly __token: unique symbol };`,
  },
  {
    name: "const type parameters",
    use: "preserving literals in generic calls",
    habit: "Use const generics for helper APIs that should keep literal values",
    pitfall: "Force callers to add as const everywhere",
    snippet: `function tuple<const T extends readonly unknown[]>(value: T) {
  return value;
}`,
  },
  {
    name: "higher-order type helpers",
    use: "building reusable type transformations",
    habit: "Name helpers by the business concept they protect",
    pitfall: "Create clever helpers that obscure simple shapes",
    snippet: `type NullableFields<T> = { [K in keyof T]: T[K] | null };`,
  },
  {
    name: "type-level performance",
    use: "keeping editor and build feedback fast",
    habit: "Prefer simple types when complex recursion adds little value",
    pitfall: "Nest conditional types until tooling slows down",
    snippet: `// Prefer clear object types over clever deep transforms when possible.`,
  },
  {
    name: "public generic defaults",
    use: "making generic APIs easier to call",
    habit: "Provide defaults when most callers use the same type",
    pitfall: "Force every caller to pass obvious generic arguments",
    snippet: `type ApiResponse<TData = unknown> = {
  data: TData;
};`,
  },
  {
    name: "overload alternatives",
    use: "modeling multiple call signatures",
    habit: "Prefer unions or generics when they model the API clearly",
    pitfall: "Add overloads for every minor variation",
    snippet: `function toArray<T>(value: T | T[]): T[] {
  return Array.isArray(value) ? value : [value];
}`,
  },
  {
    name: "function overloads",
    use: "describing APIs with distinct call forms",
    habit: "Keep overload implementation compatible with every signature",
    pitfall: "Expose overloads that return unrelated surprise types",
    snippet: `function parse(value: string): string;
function parse(value: string[]): string[];
function parse(value: string | string[]) {
  return value;
}`,
  },
  {
    name: "library boundary unknown",
    use: "accepting untrusted caller input safely",
    habit: "Use unknown at boundaries and narrow internally",
    pitfall: "Export any-heavy APIs from shared packages",
    snippet: `export function parsePayload(payload: unknown): ParsedPayload {
  assertPayload(payload);
  return payload;
}`,
  },
  {
    name: "schema-inferred types",
    use: "deriving TypeScript types from runtime schemas",
    habit: "Keep runtime validation and static types in sync",
    pitfall: "Maintain separate schema and type definitions manually",
    snippet: `// Example shape:
// const UserSchema = z.object({ id: z.string() });
// type User = z.infer<typeof UserSchema>;`,
  },
  {
    name: "typed server action results",
    use: "modeling mutation outcomes explicitly",
    habit: "Return success and error variants from actions",
    pitfall: "Throw strings or return loose objects from every action",
    snippet: `type ActionResult =
  | { ok: true }
  | { ok: false; fieldErrors: Record<string, string> };`,
  },
  {
    name: "typed cache keys",
    use: "preventing malformed cache identifiers",
    habit: "Use tuples or template literals for structured cache keys",
    pitfall: "Concatenate arbitrary strings for important keys",
    snippet: `type CacheKey = ["user", UserId] | ["post", PostId];`,
  },
  {
    name: "typed feature flags",
    use: "restricting flag names and values",
    habit: "Use Record over known flag keys",
    pitfall: "Read flags through arbitrary strings everywhere",
    snippet: `type Flag = "newQuiz" | "pwaInstall";
type Flags = Record<Flag, boolean>;`,
  },
  {
    name: "typed environment variables",
    use: "documenting required configuration",
    habit: "Validate env at startup before trusting values",
    pitfall: "Assume process.env values are always present",
    snippet: `type Env = {
  NEXT_PUBLIC_APP_URL: string;
};`,
  },
  {
    name: "typed design tokens",
    use: "constraining token names in UI code",
    habit: "Generate unions from token objects",
    pitfall: "Use unrestricted strings for token names",
    snippet: `const colors = { primary: "#25312b", accent: "#22c55e" } as const;
type ColorToken = keyof typeof colors;`,
  },
  {
    name: "typed API clients",
    use: "centralizing request and response contracts",
    habit: "Give each endpoint a typed input and output",
    pitfall: "Scatter fetch calls with any responses",
    snippet: `async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json() as Promise<T>;
}`,
  },
  {
    name: "safe parse results",
    use: "returning validation results without throwing",
    habit: "Model parse success and failure as a discriminated union",
    pitfall: "Return null for every validation problem",
    snippet: `type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };`,
  },
  {
    name: "typed state machines",
    use: "making allowed state transitions explicit",
    habit: "Model state and events with discriminated unions",
    pitfall: "Represent every state as boolean flags",
    snippet: `type QuizState =
  | { status: "answering" }
  | { status: "reviewing" }
  | { status: "complete" };`,
  },
  {
    name: "impossible state elimination",
    use: "preventing contradictory state combinations",
    habit: "Choose variants instead of many optional fields",
    pitfall: "Allow data and error to both exist accidentally",
    snippet: `type LoadState<T> =
  | { status: "idle" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };`,
  },
  {
    name: "type tests with expectType",
    use: "locking down complex helper behavior",
    habit: "Add type tests for exported type utilities",
    pitfall: "Rely on visual inspection for complex generic types",
    snippet: `// expectType<Equal<Result, Expected>>(true);`,
  },
  {
    name: "declaration map debugging",
    use: "helping consumers navigate library types",
    habit: "Enable declaration maps for published TypeScript packages",
    pitfall: "Publish opaque declarations that are hard to inspect",
    snippet: `{
  "compilerOptions": {
    "declaration": true,
    "declarationMap": true
  }
}`,
  },
  {
    name: "project references in libraries",
    use: "building large TypeScript workspaces incrementally",
    habit: "Split packages with clear references",
    pitfall: "Make every package depend on every other package",
    snippet: `{
  "references": [{ "path": "../ui" }]
}`,
  },
  {
    name: "strict library exports",
    use: "keeping package public APIs stable",
    habit: "Export deliberate types from one public surface",
    pitfall: "Expose internal helper types accidentally",
    snippet: `export type { PublicUser, ApiResult } from "./public-types";`,
  },
  {
    name: "type-safe refactors",
    use: "letting the compiler guide broad changes",
    habit: "Rename through types and fix every compile error deliberately",
    pitfall: "Patch refactors with assertions until the build passes",
    snippet: `// Change the contract, then follow the compiler errors.`,
  },
  {
    name: "advanced type restraint",
    use: "choosing clarity over cleverness",
    habit: "Reach for advanced types only when they remove real ambiguity",
    pitfall: "Use conditional type puzzles where an interface is clearer",
    snippet: `type ClearContract = {
  id: string;
  title: string;
};`,
  },
  {
    name: "framework type alignment",
    use: "matching app types to framework expectations",
    habit: "Read current framework types when APIs change",
    pitfall: "Assume old route prop types still apply forever",
    snippet: `type PageProps = {
  params: Promise<{ slug: string }>;
};`,
  },
]);

export const typescriptSections = [
  {
    id: "typescript-beginner",
    title: "TypeScript Beginner",
    focus: "Core TypeScript syntax, primitives, functions, props, and safe basics",
    accent: "bg-amber-500",
    questions: createTypeScriptQuestions("beginner", [
      ...beginnerTypeScriptSeeds,
      ...beginnerTypeScriptExtraSeeds,
    ]).slice(0, 100),
  },
  {
    id: "typescript-intermediate",
    title: "TypeScript Intermediate",
    focus: "Generics, utilities, narrowing, tsconfig, and React typing patterns",
    accent: "bg-cyan-500",
    questions: createTypeScriptQuestions(
      "intermediate",
      [...intermediateTypeScriptSeeds, ...intermediateTypeScriptExtraSeeds],
    ).slice(0, 100),
  },
  {
    id: "typescript-advanced",
    title: "TypeScript Advanced",
    focus: "Conditional types, inference, robust boundaries, and senior tradeoffs",
    accent: "bg-fuchsia-500",
    questions: createTypeScriptQuestions("advanced", [
      ...advancedTypeScriptSeeds,
      ...advancedTypeScriptExtraSeeds,
    ]).slice(0, 100),
  },
];
