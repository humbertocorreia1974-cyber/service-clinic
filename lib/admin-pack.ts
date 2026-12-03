// jgnext:admin-pack — gerado do schema. Não edite à mão.
export type AgendaCfg = { model: string; dateField: string; timeField: string | null; clientNameField: string | null; statusField: string | null; statusOptions: string[]; relations: { field: string; model: string; label: string; person?: boolean }[] };
export const PACK: { agenda: AgendaCfg | null } = {
  "agenda": {
    "model": "Appointment",
    "dateField": "scheduledAt",
    "timeField": null,
    "clientNameField": null,
    "statusField": "status",
    "statusOptions": [
      "aberta",
      "em_andamento",
      "concluida",
      "cancelada"
    ],
    "relations": [
      {
        "field": "clientId",
        "model": "Client",
        "label": "Cliente",
        "person": false
      },
      {
        "field": "patientId",
        "model": "Patient",
        "label": "Paciente",
        "person": false
      },
      {
        "field": "professionalId",
        "model": "Professional",
        "label": "Profissional",
        "person": true
      }
    ]
  }
};
