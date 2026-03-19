import { Lead } from "../../models/Lead";
import { LogObserver } from "../observers/LogObserver";
import { v4 as uuidv4 } from 'uuid';

export class LeadFactory {
    static create(nome: string, telefone: string, origem: string, veiculo: string): Lead {
        // Validação das origens permitidas
        const origensValidas = ['visita presencial', 'telefone', 'WhatsApp', 'Instagram'];
        
        if (!origensValidas.includes(origem)) {
            throw new Error(`Origem inválida: ${origem}. Origens aceitas: ${origensValidas.join(', ')} [cite: 73]`);
        }

        const lead = new Lead({
            id: uuidv4(),
            nomeCliente: nome,
            telefone: telefone,
            origem: origem,
            veiculoInteresse: veiculo
        });

        // Padrão Observer: Acopla o LogObserver no momento da criação
        lead.addObserver(new LogObserver()); 
        
        return lead;
    }
}