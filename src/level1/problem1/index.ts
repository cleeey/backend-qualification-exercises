export type Value = string | number | boolean | null | undefined |
  Date | Buffer | Map<unknown, unknown> | Set<unknown> |
  Array<Value> | { [key: string]: Value };

export function serialize(value: Value): unknown {
  
  if (value === null) {
    return null;
  }

  if (value === undefined) {
    return undefined;
  }

  if (value instanceof Date) {
    return { __t: 'Date', __v: value.getTime() };
  }

  if (Buffer.isBuffer(value)) {
    return { __t: 'Buffer', __v: Array.from(value) };
  }

  if (value instanceof Map) {
    return { __t: 'Map', __v: Array.from(value.entries()).map(([k, v]) => [k, serialize(v as Value)]) };
  }

  if (value instanceof Set) {
    return { __t: 'Set', __v: Array.from(value).map(v => serialize(v as Value)) };
  }

  if (Array.isArray(value)) {
    return value.map(item => serialize(item));
  }

  if (typeof value === 'object') {
    const result: { [key: string]: unknown } = {};
    for (const key in value) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        result[key] = serialize(value[key]);
      }
    }
    return result;
  }

  return value;
}

export function deserialize<T = unknown>(value: unknown): T {

  if (value === null) {
    return null as T;
  }

  if (value === undefined) {
    return undefined as T;
  }

  if (typeof value === 'object' && value !== null && '__t' in value && '__v' in value) {
    const typedValue = value as { __t: string; __v: unknown };
    
    switch (typedValue.__t) {
      case 'Date':
        return new Date(typedValue.__v as number) as T;
      
      case 'Buffer':
        return Buffer.from(typedValue.__v as number[]) as T;
      
      case 'Set':
        return new Set((typedValue.__v as unknown[]).map(v => deserialize(v))) as T;
      
      case 'Map':
        const entries = (typedValue.__v as [unknown, unknown][]).map(([k, v]) => [k, deserialize(v)] as [unknown, unknown]);
        return new Map(entries) as T;
    }
  }

  if (Array.isArray(value)) {
    return value.map(item => deserialize(item)) as T;
  }

  if (typeof value === 'object' && value !== null) {
    const result: { [key: string]: unknown } = {};
    for (const key in value) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        result[key] = deserialize((value as { [key: string]: unknown })[key]);
      }
    }
    return result as T;
  }

  return value as T;
}
