import { Request, Response } from 'express';
import { LeadFactory } from '../core/factories/LeadFactory';
import { InMemoryDatabase } from '../database/InMemoryDatabase';
import { LeadFacade } from '../core/services/LeadFacade';

export class LeadController {
    private db = InMemoryDatabase.getInstance(); // Padrão Singleton 
    private facade = new LeadFacade(); // Padrão Facade

    // 1. Cadastro de lead
    create(req: Request, res: Response) {
        try {
            const { nome, telefone, origem, veiculo } = req.body;
            const newLead = LeadFactory.create(nome, telefone, origem, veiculo);
            this.db.leads.push(newLead);
            return res.status(201).json(newLead);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // 3. Evolução da negociação
    update(req: Request, res: Response) {
        try {
            const updatedLead = this.facade.evoluirLead(req.params.id);
            return res.json(updatedLead);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // 2. Listagem de leads 
    list(req: Request, res: Response) {
        return res.json(this.db.leads);
    }

    // 4. Visualização de detalhes
    show(req: Request, res: Response) {
        const { id } = req.params;
        const lead = this.db.leads.find(l => l.id === id);

        if (!lead) {
            return res.status(404).json({ error: "Lead não encontrada" });
        }

        return res.json(lead);
    }
}