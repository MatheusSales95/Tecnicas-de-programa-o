import { IObserver } from "./Observer";
import { Lead } from "../../models/Lead";

export class LogObserver implements IObserver {
    update(lead: Lead): void {
        console.log(`[LOG] Lead ID: ${lead.id} | Novo Estágio: ${lead.estagio} | Novo Status: ${lead.status} [cite: 21, 27]`);
    }
}