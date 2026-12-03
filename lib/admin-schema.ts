// jgnext:admin-data — gerado do prisma/schema.prisma. Não edite à mão: é recriado a cada geração.
export type FieldMeta = {
  name: string; label: string; kind: 'text' | 'int' | 'float' | 'decimal' | 'bool' | 'datetime' | 'json' | 'enum';
  optional: boolean; required: boolean; writable: boolean; hidden: boolean; long?: boolean; options?: string[];
  relation?: string; defaultBool?: boolean; defaultValue?: string;
};
export type ModelMeta = {
  name: string; delegate: string; label: string; idField: string; idKind: 'string' | 'int'; labelField: string;
  optionsOnly?: boolean; select: Record<string, true>; fields: FieldMeta[];
};
export const MODELS: Record<string, ModelMeta> = {
  "User": {
    "name": "User",
    "delegate": "user",
    "label": "Usuários",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "optionsOnly": true,
    "select": {
      "id": true,
      "name": true,
      "email": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "email",
        "label": "E-mail",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Project": {
    "name": "Project",
    "delegate": "project",
    "label": "Projetos",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "ownerId": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "ownerId",
        "label": "Dono",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Client": {
    "name": "Client",
    "delegate": "client",
    "label": "Clientes",
    "idField": "id",
    "idKind": "string",
    "labelField": "email",
    "select": {
      "id": true,
      "userId": true,
      "razaoSocial": true,
      "nomeFantasia": true,
      "cnpj": true,
      "email": true,
      "phone": true,
      "whatsapp": true,
      "addressStreet": true,
      "addressNumber": true,
      "addressComplement": true,
      "addressDistrict": true,
      "addressCity": true,
      "addressState": true,
      "addressZip": true,
      "latitude": true,
      "longitude": true,
      "notes": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true,
      "insurancePlanId": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "userId",
        "label": "Usuário",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "razaoSocial",
        "label": "Razao social",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "nomeFantasia",
        "label": "Nome fantasia",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "cnpj",
        "label": "CNPJ",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "E-mail",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Telefone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "whatsapp",
        "label": "WhatsApp",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressStreet",
        "label": "Rua",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressNumber",
        "label": "Número",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressComplement",
        "label": "Complemento",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressDistrict",
        "label": "Bairro",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressCity",
        "label": "Cidade",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressState",
        "label": "Estado",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "RJ"
      },
      {
        "name": "addressZip",
        "label": "CEP",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "latitude",
        "label": "Latitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "longitude",
        "label": "Longitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      },
      {
        "name": "insurancePlanId",
        "label": "Plano de convênio",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "InsurancePlan"
      }
    ]
  },
  "Technician": {
    "name": "Technician",
    "delegate": "technician",
    "label": "Técnicos",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "userId": true,
      "name": true,
      "phone": true,
      "email": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "userId",
        "label": "Usuário",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Telefone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "E-mail",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Equipment": {
    "name": "Equipment",
    "delegate": "equipment",
    "label": "Equipamentos",
    "idField": "id",
    "idKind": "string",
    "labelField": "clientId",
    "select": {
      "id": true,
      "clientId": true,
      "category": true,
      "brand": true,
      "model": true,
      "serialNumber": true,
      "installationDate": true,
      "warrantyUntil": true,
      "location": true,
      "notes": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "category",
        "label": "Categoria",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "brand",
        "label": "Marca",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "model",
        "label": "Modelo",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serialNumber",
        "label": "Número de série",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "installationDate",
        "label": "Data de instalação",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "warrantyUntil",
        "label": "Warranty until",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "location",
        "label": "Local",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "ServiceOrder": {
    "name": "ServiceOrder",
    "delegate": "serviceOrder",
    "label": "Ordens de serviço",
    "idField": "id",
    "idKind": "string",
    "labelField": "description",
    "select": {
      "id": true,
      "code": true,
      "clientId": true,
      "equipmentId": true,
      "technicianId": true,
      "createdById": true,
      "assignedToId": true,
      "type": true,
      "status": true,
      "priority": true,
      "description": true,
      "diagnosis": true,
      "solution": true,
      "scheduledAt": true,
      "startedAt": true,
      "finishedAt": true,
      "city": true,
      "address": true,
      "travelFee": true,
      "totalValue": true,
      "clientApprovedAt": true,
      "materialsPlanned": true,
      "materialsUsed": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "code",
        "label": "Código",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "equipmentId",
        "label": "Equipamento",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Equipment"
      },
      {
        "name": "technicianId",
        "label": "Técnico",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Technician"
      },
      {
        "name": "createdById",
        "label": "Created by",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "assignedToId",
        "label": "Assigned to",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "type",
        "label": "Tipo",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "aberta"
      },
      {
        "name": "priority",
        "label": "Prioridade",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "normal"
      },
      {
        "name": "description",
        "label": "Descrição",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "diagnosis",
        "label": "Diagnóstico",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "solution",
        "label": "Solution",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "scheduledAt",
        "label": "Agendado em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "startedAt",
        "label": "Iniciado em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "finishedAt",
        "label": "Concluído em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "Cidade",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Endereço",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "travelFee",
        "label": "Travel fee",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "totalValue",
        "label": "Valor de total",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientApprovedAt",
        "label": "Client approved at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "materialsPlanned",
        "label": "Materials planned",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "materialsUsed",
        "label": "Materials used",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Review": {
    "name": "Review",
    "delegate": "review",
    "label": "Avaliações",
    "idField": "id",
    "idKind": "string",
    "labelField": "serviceOrderId",
    "select": {
      "id": true,
      "serviceOrderId": true,
      "clientId": true,
      "rating": true,
      "comment": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "serviceOrderId",
        "label": "Ordem de serviço",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "rating",
        "label": "Nota",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "comment",
        "label": "Comentário",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "ServiceOrderChecklist": {
    "name": "ServiceOrderChecklist",
    "delegate": "serviceOrderChecklist",
    "label": "Checklists de ordem de serviço",
    "idField": "id",
    "idKind": "string",
    "labelField": "serviceOrderId",
    "select": {
      "id": true,
      "serviceOrderId": true,
      "itemKey": true,
      "itemLabel": true,
      "itemGroup": true,
      "done": true,
      "notes": true,
      "order": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "serviceOrderId",
        "label": "Ordem de serviço",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "itemKey",
        "label": "Item key",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "itemLabel",
        "label": "Rótulo de item",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "itemGroup",
        "label": "Grupo de item",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "done",
        "label": "Done",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "order",
        "label": "Ordem",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Contract": {
    "name": "Contract",
    "delegate": "contract",
    "label": "Contratos",
    "idField": "id",
    "idKind": "string",
    "labelField": "title",
    "select": {
      "id": true,
      "code": true,
      "clientId": true,
      "equipmentId": true,
      "createdById": true,
      "title": true,
      "description": true,
      "periodicity": true,
      "value": true,
      "startDate": true,
      "endDate": true,
      "nextVisitAt": true,
      "alertDaysBefore": true,
      "status": true,
      "autoRenew": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "code",
        "label": "Código",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "equipmentId",
        "label": "Equipamento",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Equipment"
      },
      {
        "name": "createdById",
        "label": "Created by",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "title",
        "label": "Título",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Descrição",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "periodicity",
        "label": "Periodicity",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "value",
        "label": "Valor",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "startDate",
        "label": "Data de início",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "endDate",
        "label": "Data de fim",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "nextVisitAt",
        "label": "Next visit at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "alertDaysBefore",
        "label": "Alert days before",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "7"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "ativo"
      },
      {
        "name": "autoRenew",
        "label": "Auto renew",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Visit": {
    "name": "Visit",
    "delegate": "visit",
    "label": "Visitas",
    "idField": "id",
    "idKind": "string",
    "labelField": "clientId",
    "select": {
      "id": true,
      "clientId": true,
      "contractId": true,
      "technicianId": true,
      "createdById": true,
      "assignedToId": true,
      "scheduledAt": true,
      "durationMin": true,
      "travelFee": true,
      "city": true,
      "address": true,
      "status": true,
      "confirmedAt": true,
      "confirmedVia": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "contractId",
        "label": "Contrato",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Contract"
      },
      {
        "name": "technicianId",
        "label": "Técnico",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Technician"
      },
      {
        "name": "createdById",
        "label": "Created by",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "assignedToId",
        "label": "Assigned to",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "scheduledAt",
        "label": "Agendado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "durationMin",
        "label": "Duration min",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "40"
      },
      {
        "name": "travelFee",
        "label": "Travel fee",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "Cidade",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Endereço",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "agendada"
      },
      {
        "name": "confirmedAt",
        "label": "Confirmed at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "confirmedVia",
        "label": "Confirmed via",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Invoice": {
    "name": "Invoice",
    "delegate": "invoice",
    "label": "Faturas",
    "idField": "id",
    "idKind": "string",
    "labelField": "number",
    "select": {
      "id": true,
      "number": true,
      "clientId": true,
      "contractId": true,
      "issueDate": true,
      "dueDate": true,
      "paidAt": true,
      "subtotal": true,
      "discount": true,
      "total": true,
      "status": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "number",
        "label": "Número",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "contractId",
        "label": "Contrato",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Contract"
      },
      {
        "name": "issueDate",
        "label": "Issue date",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "dueDate",
        "label": "Data de mensalidade",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "paidAt",
        "label": "Pago em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "subtotal",
        "label": "Subtotal",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "discount",
        "label": "Desconto",
        "kind": "decimal",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "total",
        "label": "Total",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "pendente"
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "InvoiceItem": {
    "name": "InvoiceItem",
    "delegate": "invoiceItem",
    "label": "Itens de fatura",
    "idField": "id",
    "idKind": "string",
    "labelField": "description",
    "select": {
      "id": true,
      "invoiceId": true,
      "serviceOrderId": true,
      "description": true,
      "quantity": true,
      "unitPrice": true,
      "total": true,
      "kind": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "invoiceId",
        "label": "Fatura",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Invoice"
      },
      {
        "name": "serviceOrderId",
        "label": "Ordem de serviço",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "description",
        "label": "Descrição",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "quantity",
        "label": "Quantidade",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "1"
      },
      {
        "name": "unitPrice",
        "label": "Preço de unidade",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "total",
        "label": "Total",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "kind",
        "label": "Kind",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "servico"
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Part": {
    "name": "Part",
    "delegate": "part",
    "label": "Peças",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "sku": true,
      "name": true,
      "description": true,
      "category": true,
      "brand": true,
      "costPrice": true,
      "salePrice": true,
      "weightGrams": true,
      "stockQty": true,
      "minStockQty": true,
      "unit": true,
      "imageUrl": true,
      "publicVisible": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "sku",
        "label": "SKU",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Descrição",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "category",
        "label": "Categoria",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "brand",
        "label": "Marca",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "costPrice",
        "label": "Preço de custo",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "salePrice",
        "label": "Preço de venda",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "weightGrams",
        "label": "Peso (g)",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "500"
      },
      {
        "name": "stockQty",
        "label": "Quantidade de estoque",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "minStockQty",
        "label": "Quantidade de estoque (mínimo)",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "unit",
        "label": "Unidade",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "un"
      },
      {
        "name": "imageUrl",
        "label": "Imagem (link)",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "publicVisible",
        "label": "Visível ao público",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "PartReview": {
    "name": "PartReview",
    "delegate": "partReview",
    "label": "Avaliações de peças",
    "idField": "id",
    "idKind": "string",
    "labelField": "partId",
    "select": {
      "id": true,
      "partId": true,
      "authorName": true,
      "rating": true,
      "comment": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "partId",
        "label": "Peça",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "authorName",
        "label": "Nome de autor",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "rating",
        "label": "Nota",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "comment",
        "label": "Comentário",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "PartOrder": {
    "name": "PartOrder",
    "delegate": "partOrder",
    "label": "Pedidos de peças",
    "idField": "id",
    "idKind": "string",
    "labelField": "code",
    "select": {
      "id": true,
      "code": true,
      "clientId": true,
      "customerName": true,
      "customerPhone": true,
      "customerEmail": true,
      "addressStreet": true,
      "addressNumber": true,
      "addressDistrict": true,
      "addressCity": true,
      "addressState": true,
      "addressZip": true,
      "notes": true,
      "subtotal": true,
      "total": true,
      "status": true,
      "mpPaymentRef": true,
      "paidAt": true,
      "shippingMethod": true,
      "shippingCost": true,
      "carrier": true,
      "trackingCode": true,
      "estimatedDelivery": true,
      "shippedAt": true,
      "deliveredAt": true,
      "cancelledAt": true,
      "stockReleased": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "code",
        "label": "Código",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "customerName",
        "label": "Nome de cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "customerPhone",
        "label": "Telefone de cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "customerEmail",
        "label": "E-mail de cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressStreet",
        "label": "Rua",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressNumber",
        "label": "Número",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressDistrict",
        "label": "Bairro",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressCity",
        "label": "Cidade",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressState",
        "label": "Estado",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "RJ"
      },
      {
        "name": "addressZip",
        "label": "CEP",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "subtotal",
        "label": "Subtotal",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "total",
        "label": "Total",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "aguardando_pagamento"
      },
      {
        "name": "mpPaymentRef",
        "label": "Mp payment ref",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "paidAt",
        "label": "Pago em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "shippingMethod",
        "label": "Shipping method",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "shippingCost",
        "label": "Shipping cost",
        "kind": "decimal",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "carrier",
        "label": "Carrier",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "trackingCode",
        "label": "Tracking code",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "estimatedDelivery",
        "label": "Estimated delivery",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "shippedAt",
        "label": "Shipped at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "deliveredAt",
        "label": "Delivered at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "cancelledAt",
        "label": "Cancelled at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "stockReleased",
        "label": "Stock released",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "PartOrderEvent": {
    "name": "PartOrderEvent",
    "delegate": "partOrderEvent",
    "label": "Eventos dos pedidos de peças",
    "idField": "id",
    "idKind": "string",
    "labelField": "orderId",
    "select": {
      "id": true,
      "orderId": true,
      "status": true,
      "note": true,
      "createdBy": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "orderId",
        "label": "Ordem",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "PartOrder"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "note",
        "label": "Observação",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdBy",
        "label": "Created by",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "PartOrderItem": {
    "name": "PartOrderItem",
    "delegate": "partOrderItem",
    "label": "Itens dos pedidos de peças",
    "idField": "id",
    "idKind": "string",
    "labelField": "orderId",
    "select": {
      "id": true,
      "orderId": true,
      "partId": true,
      "quantity": true,
      "unitPrice": true,
      "subtotal": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "orderId",
        "label": "Ordem",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "PartOrder"
      },
      {
        "name": "partId",
        "label": "Peça",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "quantity",
        "label": "Quantidade",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "unitPrice",
        "label": "Preço de unidade",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "subtotal",
        "label": "Subtotal",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      }
    ]
  },
  "StockMovement": {
    "name": "StockMovement",
    "delegate": "stockMovement",
    "label": "Movimentações de estoque",
    "idField": "id",
    "idKind": "string",
    "labelField": "partId",
    "select": {
      "id": true,
      "partId": true,
      "serviceOrderId": true,
      "userId": true,
      "kind": true,
      "quantity": true,
      "unitCost": true,
      "reason": true,
      "createdAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "partId",
        "label": "Peça",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "serviceOrderId",
        "label": "Ordem de serviço",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "userId",
        "label": "Usuário",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "kind",
        "label": "Kind",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "quantity",
        "label": "Quantidade",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "unitCost",
        "label": "Custo de unidade",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "reason",
        "label": "Motivo",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Lead": {
    "name": "Lead",
    "delegate": "lead",
    "label": "Contatos",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "email": true,
      "phone": true,
      "city": true,
      "source": true,
      "subject": true,
      "message": true,
      "photoUrl": true,
      "partId": true,
      "clientId": true,
      "assignedToId": true,
      "status": true,
      "notes": true,
      "preferredAt": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "E-mail",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Telefone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "Cidade",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "source",
        "label": "Origem",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "subject",
        "label": "Subject",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "message",
        "label": "Mensagem",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "photoUrl",
        "label": "Foto (link)",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "partId",
        "label": "ID de peça",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "assignedToId",
        "label": "Assigned to",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "novo"
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "preferredAt",
        "label": "Preferred at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "InsurancePlan": {
    "name": "InsurancePlan",
    "delegate": "insurancePlan",
    "label": "Convênios",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "provider": true,
      "code": true,
      "coverageNotes": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "provider",
        "label": "Provider",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "code",
        "label": "Código",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "coverageNotes",
        "label": "Coverage notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Specialty": {
    "name": "Specialty",
    "delegate": "specialty",
    "label": "Especialidades",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "name": true,
      "description": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Descrição",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Professional": {
    "name": "Professional",
    "delegate": "professional",
    "label": "Profissionais",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "userId": true,
      "specialtyId": true,
      "name": true,
      "registration": true,
      "phone": true,
      "email": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "userId",
        "label": "Usuário",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "specialtyId",
        "label": "Especialidade",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Specialty"
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "registration",
        "label": "Registration",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Telefone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "E-mail",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Patient": {
    "name": "Patient",
    "delegate": "patient",
    "label": "Pacientes",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "clientId": true,
      "name": true,
      "species": true,
      "breed": true,
      "birthDate": true,
      "tutorName": true,
      "tutorPhone": true,
      "notes": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "species",
        "label": "Species",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "breed",
        "label": "Breed",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "birthDate",
        "label": "Data de nascimento",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "tutorName",
        "label": "Tutor name",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "tutorPhone",
        "label": "Tutor phone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Appointment": {
    "name": "Appointment",
    "delegate": "appointment",
    "label": "Agendamentos",
    "idField": "id",
    "idKind": "string",
    "labelField": "clientId",
    "select": {
      "id": true,
      "clientId": true,
      "patientId": true,
      "professionalId": true,
      "scheduledAt": true,
      "durationMin": true,
      "status": true,
      "reason": true,
      "notes": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "clientId",
        "label": "Cliente",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "patientId",
        "label": "Paciente",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Patient"
      },
      {
        "name": "professionalId",
        "label": "Profissional",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Professional"
      },
      {
        "name": "scheduledAt",
        "label": "Agendado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "durationMin",
        "label": "Duration min",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "30"
      },
      {
        "name": "status",
        "label": "Situação",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "agendado"
      },
      {
        "name": "reason",
        "label": "Motivo",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Observações",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "BlogPost": {
    "name": "BlogPost",
    "delegate": "blogPost",
    "label": "Posts do blog",
    "idField": "id",
    "idKind": "string",
    "labelField": "title",
    "select": {
      "id": true,
      "slug": true,
      "title": true,
      "excerpt": true,
      "content": true,
      "coverImageUrl": true,
      "serviceSlug": true,
      "citySlug": true,
      "metaTitle": true,
      "metaDescription": true,
      "published": true,
      "publishedAt": true,
      "authorId": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "slug",
        "label": "Endereço curto",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "title",
        "label": "Título",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "excerpt",
        "label": "Excerpt",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "content",
        "label": "Conteúdo",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "coverImageUrl",
        "label": "Capa (link)",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serviceSlug",
        "label": "Endereço curto de serviço",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "citySlug",
        "label": "Endereço curto de cidade",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "metaTitle",
        "label": "Meta title",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "metaDescription",
        "label": "Meta description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "published",
        "label": "Publicado",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": false
      },
      {
        "name": "publishedAt",
        "label": "Publicado em",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "authorId",
        "label": "Autor",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "Service": {
    "name": "Service",
    "delegate": "service",
    "label": "Serviços",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "slug": true,
      "name": true,
      "shortDescription": true,
      "longDescription": true,
      "icon": true,
      "order": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "slug",
        "label": "Endereço curto",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "shortDescription",
        "label": "Short description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "longDescription",
        "label": "Long description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "icon",
        "label": "Ícone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "order",
        "label": "Ordem",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  },
  "City": {
    "name": "City",
    "delegate": "city",
    "label": "Cidades",
    "idField": "id",
    "idKind": "string",
    "labelField": "name",
    "select": {
      "id": true,
      "slug": true,
      "name": true,
      "state": true,
      "latitude": true,
      "longitude": true,
      "active": true,
      "createdAt": true,
      "updatedAt": true
    },
    "fields": [
      {
        "name": "id",
        "label": "ID",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": true
      },
      {
        "name": "slug",
        "label": "Endereço curto",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Nome",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "state",
        "label": "Estado",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "RJ"
      },
      {
        "name": "latitude",
        "label": "Latitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "longitude",
        "label": "Longitude",
        "kind": "float",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Ativo",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Criado em",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Atualizado em",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  }
};
