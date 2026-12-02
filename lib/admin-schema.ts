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
        "label": "Name",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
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
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "ownerId",
        "label": "Owner",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Created at",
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
    "label": "Clients",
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
        "label": "User",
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
        "label": "Cnpj",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Phone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "whatsapp",
        "label": "Whatsapp",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressStreet",
        "label": "Address street",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressNumber",
        "label": "Address number",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressComplement",
        "label": "Address complement",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressDistrict",
        "label": "Address district",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressCity",
        "label": "Address city",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressState",
        "label": "Address state",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "RJ"
      },
      {
        "name": "addressZip",
        "label": "Address zip",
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
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      },
      {
        "name": "insurancePlanId",
        "label": "Insurance plan",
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
    "label": "Technicians",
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
        "label": "User",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Phone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Equipments",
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
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "category",
        "label": "Category",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "brand",
        "label": "Brand",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "model",
        "label": "Model",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serialNumber",
        "label": "Serial number",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "installationDate",
        "label": "Installation date",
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
        "label": "Location",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Service orders",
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
        "label": "Code",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "equipmentId",
        "label": "Equipment",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Equipment"
      },
      {
        "name": "technicianId",
        "label": "Technician",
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
        "label": "Type",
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
        "label": "Priority",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "normal"
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "diagnosis",
        "label": "Diagnosis",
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
        "label": "Scheduled at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "startedAt",
        "label": "Started at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "finishedAt",
        "label": "Finished at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "City",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Address",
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
        "label": "Total value",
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
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
        "label": "Service order",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "rating",
        "label": "Rating",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "comment",
        "label": "Comment",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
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
    "label": "Service order checklists",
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
        "label": "Service order",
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
        "label": "Item label",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "itemGroup",
        "label": "Item group",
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
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "order",
        "label": "Order",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Contracts",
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
        "label": "Code",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "equipmentId",
        "label": "Equipment",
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
        "label": "Title",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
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
        "label": "Value",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "startDate",
        "label": "Start date",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "endDate",
        "label": "End date",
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
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Visits",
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
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "contractId",
        "label": "Contract",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Contract"
      },
      {
        "name": "technicianId",
        "label": "Technician",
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
        "label": "Scheduled at",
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
        "label": "City",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "address",
        "label": "Address",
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
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Invoices",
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
        "label": "Number",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "contractId",
        "label": "Contract",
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
        "label": "Due date",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "paidAt",
        "label": "Paid at",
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
        "label": "Discount",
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
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Invoice items",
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
        "label": "Invoice",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Invoice"
      },
      {
        "name": "serviceOrderId",
        "label": "Service order",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "quantity",
        "label": "Quantity",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "1"
      },
      {
        "name": "unitPrice",
        "label": "Unit price",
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
        "label": "Created at",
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
    "label": "Parts",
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
        "label": "Sku",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "category",
        "label": "Category",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "brand",
        "label": "Brand",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "costPrice",
        "label": "Cost price",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "salePrice",
        "label": "Sale price",
        "kind": "decimal",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "weightGrams",
        "label": "Weight grams",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "500"
      },
      {
        "name": "stockQty",
        "label": "Stock qty",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "minStockQty",
        "label": "Min stock qty",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "unit",
        "label": "Unit",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "un"
      },
      {
        "name": "imageUrl",
        "label": "Image url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "publicVisible",
        "label": "Public visible",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Part reviews",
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
        "label": "Part",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "authorName",
        "label": "Author name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "rating",
        "label": "Rating",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "comment",
        "label": "Comment",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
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
    "label": "Part orders",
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
        "label": "Code",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "customerName",
        "label": "Customer name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "customerPhone",
        "label": "Customer phone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "customerEmail",
        "label": "Customer email",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressStreet",
        "label": "Address street",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressNumber",
        "label": "Address number",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressDistrict",
        "label": "Address district",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressCity",
        "label": "Address city",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "addressState",
        "label": "Address state",
        "kind": "text",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "RJ"
      },
      {
        "name": "addressZip",
        "label": "Address zip",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Notes",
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
        "label": "Paid at",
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
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Part order events",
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
        "label": "Order",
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
        "label": "Note",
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
        "label": "Created at",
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
    "label": "Part order items",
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
        "label": "Order",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "PartOrder"
      },
      {
        "name": "partId",
        "label": "Part",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "quantity",
        "label": "Quantity",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "unitPrice",
        "label": "Unit price",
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
    "label": "Stock movements",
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
        "label": "Part",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Part"
      },
      {
        "name": "serviceOrderId",
        "label": "Service order",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "ServiceOrder"
      },
      {
        "name": "userId",
        "label": "User",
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
        "label": "Quantity",
        "kind": "int",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "unitCost",
        "label": "Unit cost",
        "kind": "decimal",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "reason",
        "label": "Reason",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "createdAt",
        "label": "Created at",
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
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "phone",
        "label": "Phone",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "city",
        "label": "City",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "source",
        "label": "Source",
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
        "label": "Message",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "photoUrl",
        "label": "Photo url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "partId",
        "label": "Part id",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "clientId",
        "label": "Client",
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
        "label": "Notes",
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
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Insurance plans",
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
        "label": "Name",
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
        "label": "Code",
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
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Specialtys",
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
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "description",
        "label": "Description",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
        "label": "User",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "specialtyId",
        "label": "Specialty",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Specialty"
      },
      {
        "name": "name",
        "label": "Name",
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
        "label": "Phone",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "email",
        "label": "Email",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Patients",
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
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "name",
        "label": "Name",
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
        "label": "Birth date",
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
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
        "label": "Client",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false,
        "relation": "Client"
      },
      {
        "name": "patientId",
        "label": "Patient",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Patient"
      },
      {
        "name": "professionalId",
        "label": "Professional",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "Professional"
      },
      {
        "name": "scheduledAt",
        "label": "Scheduled at",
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
        "label": "Reason",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "notes",
        "label": "Notes",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "long": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Blog posts",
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
        "label": "Slug",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "title",
        "label": "Title",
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
        "label": "Content",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "coverImageUrl",
        "label": "Cover image url",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "serviceSlug",
        "label": "Service slug",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "citySlug",
        "label": "City slug",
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
        "label": "Published",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": false
      },
      {
        "name": "publishedAt",
        "label": "Published at",
        "kind": "datetime",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "authorId",
        "label": "Author",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false,
        "relation": "User"
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
        "label": "Slug",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Name",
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
        "label": "Icon",
        "kind": "text",
        "optional": true,
        "required": false,
        "writable": true,
        "hidden": false
      },
      {
        "name": "order",
        "label": "Order",
        "kind": "int",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultValue": "0"
      },
      {
        "name": "active",
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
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
    "label": "Citys",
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
        "label": "Slug",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "name",
        "label": "Name",
        "kind": "text",
        "optional": false,
        "required": true,
        "writable": true,
        "hidden": false
      },
      {
        "name": "state",
        "label": "State",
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
        "label": "Active",
        "kind": "bool",
        "optional": false,
        "required": false,
        "writable": true,
        "hidden": false,
        "defaultBool": true
      },
      {
        "name": "createdAt",
        "label": "Created at",
        "kind": "datetime",
        "optional": false,
        "required": false,
        "writable": false,
        "hidden": false
      },
      {
        "name": "updatedAt",
        "label": "Updated at",
        "kind": "datetime",
        "optional": false,
        "required": true,
        "writable": false,
        "hidden": false
      }
    ]
  }
};
