// The offline edition maps the same paths to local in-memory URLs.
export const asset=path=>globalThis.__birthdayFiles?.[path]||path
