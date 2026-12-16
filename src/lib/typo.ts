// Tipografia: converte gli apostrofi dritti (') in apostrofi tipografici (’)
// in tutti i testi di un oggetto, così nei file dei contenuti si può scrivere
// normalmente con la tastiera.
export function typo<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/'/g, '’') as T;
  if (Array.isArray(value)) return value.map((item) => typo(item)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typo(item)])) as T;
  }
  return value;
}
