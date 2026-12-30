const NOTES = ["$schema", "$defs", "title"];
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const TYPES = {
  object: isObject,
  array: Array.isArray,
  string: (value) => typeof value === "string",
  number: (value) => typeof value === "number",
  integer: Number.isInteger,
  boolean: (value) => typeof value === "boolean",
};
const quoted = (keys) => keys.map((key) => `"${key}"`).join(", ");
const notOneOf = (options, value) => !options.includes(value) && `is ${JSON.stringify(value)}, not one of ${options.join(", ")}`;

const OF_THE_VALUE = {
  type: (type, value) => !TYPES[type](value) && `is not of type ${type}`,
  enum: notOneOf,
  minimum: (least, value) => value < least && `is ${value}, below ${least}`,
  maximum: (most, value) => value > most && `is ${value}, above ${most}`,
  maxLength: (longest, value) => TYPES.string(value) && value.length > longest && `is longer than ${longest} characters`,
  pattern: (pattern, value) => TYPES.string(value) && !new RegExp(pattern).test(value) && `is ${JSON.stringify(value)}, which does not match ${pattern}`,
  required(keys, value) {
    const missing = isObject(value) ? keys.filter((key) => !Object.hasOwn(value, key)) : [];
    return missing.length > 0 && `has no ${quoted(missing)}`;
  },
};

const othersIn = (value, known) => (isObject(value) ? Object.keys(value).filter((key) => !known.includes(key)) : []);
const OF_ITS_PARTS = {
  properties: (properties, value, check) => (isObject(value) ? Object.keys(properties).filter((key) => Object.hasOwn(value, key)).flatMap((key) => check(value[key], properties[key], key)) : []),
  additionalProperties: (rest, value, check, { properties = {} }) => othersIn(value, Object.keys(properties)).flatMap((key) => check(value[key], rest, key)),
  unevaluatedProperties: (rest, value, check, { allOf }) => othersIn(value, allOf.flatMap(({ properties }) => Object.keys(properties))).flatMap((key) => check(value[key], rest, key)),
  items: (items, value, check) => (Array.isArray(value) ? value.flatMap((item, i) => check(item, items, String(i + 1))) : []),
  allOf: (parts, value, check) => parts.flatMap((part) => check(value, part)),
  anyOf(choices, value, check) {
    const found = choices.map((choice) => check(value, choice));
    return found.every((mistakes) => mistakes.length) ? [found.map((mistakes) => mistakes.join(" and ")).join(", or ")] : [];
  },
};

const isOption = (choice) => Object.hasOwn(choice, "const");
const asEnum = ({ anyOf, ...rest }) => (anyOf?.every(isOption) ? { ...rest, enum: anyOf.map((option) => option.const) } : { ...rest, ...(anyOf && { anyOf }) });

/**
 * @param {unknown} value
 * @param {Record<string, any> | false} schema
 * @param {string[]} [path]
 * @returns {string[]}
 */
export function mistakesAgainst(value, schema, path = []) {
  const where = path.join(" › ") || "it";
  if (schema === false) return [`${where} is an unknown field`];
  const check = (part, partSchema, ...step) => mistakesAgainst(part, partSchema, [...path, ...step]);
  return Object.entries(asEnum(schema)).filter(([keyword]) => !NOTES.includes(keyword)).flatMap(([keyword, rule]) => {
    if (OF_THE_VALUE[keyword]) return [OF_THE_VALUE[keyword](rule, value)].filter(Boolean).map((mistake) => `${where} ${mistake}`);
    if (OF_ITS_PARTS[keyword]) return OF_ITS_PARTS[keyword](rule, value, check, schema);
    throw new Error(`tests/schema.js cannot check "${keyword}"`);
  });
}
