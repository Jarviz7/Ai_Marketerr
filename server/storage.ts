import { randomUUID } from "crypto";

export interface IStorage {
  // Keep for future use if needed
}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
