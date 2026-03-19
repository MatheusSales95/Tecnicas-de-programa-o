import { InMemoryDatabase } from "../../database/InMemoryDatabase";

export class LeadFacade {
    private db = InMemoryDatabase.getInstance();

    evoluirLead(id: string) {
        const lead = this.db.leads.find(l => l.id === id);
        if (!lead) throw new Error("Lead não encontrada");
        
        lead.avancar();
        return lead;
    }
}