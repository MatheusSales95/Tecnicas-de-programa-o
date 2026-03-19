import { Lead } from "../models/Lead";

export class InMemoryDatabase {
    private static instance: InMemoryDatabase;
    public leads: Lead[] = [];

    private constructor() {}

    static getInstance(): InMemoryDatabase {
        if (!InMemoryDatabase.instance) {
            InMemoryDatabase.instance = new InMemoryDatabase();
        }
        return InMemoryDatabase.instance;
    }
}