import { randomBytes } from 'crypto';

export class ObjectId {
  private data: Buffer;

  private static readonly RANDOM: Buffer = randomBytes(4);

  private static counter: number = Math.floor(Math.random() * 0x1000000);

  constructor(type: number, timestamp: number) {
    const buffer = Buffer.alloc(14);

    buffer[0] = type & 0xff;

    let ts = timestamp;
    for (let i = 6; i >= 1; i--) {
      buffer[i] = ts % 256;
      ts = Math.floor(ts / 256);
    }

    for (let i = 0; i < 4; i++) {
      buffer[7 + i] = ObjectId.RANDOM[i];
    }

    ObjectId.counter = (ObjectId.counter + 1) & 0xFFFFFF;
    buffer[11] = (ObjectId.counter >> 16) & 0xff;
    buffer[12] = (ObjectId.counter >> 8) & 0xff;
    buffer[13] = ObjectId.counter & 0xff;

    this.data = buffer;
  }

  static generate(type?: number): ObjectId {
    return new ObjectId(type ?? 0, Date.now());
  }
  
  toString(encoding?: 'hex' | 'base64'): string {
    return this.data.toString(encoding ?? 'hex');
  }
}