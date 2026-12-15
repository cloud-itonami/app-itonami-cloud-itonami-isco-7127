import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7127 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceCall = defineObject({
  apiName: "ServiceCall",
  displayName: "Service Call",
  pluralDisplayName: "Service Calls",
  description: "A customer-initiated HVAC or refrigeration service request tracked from intake through diagnosis, repair, and closure.",
  primaryKeyPropertyApiName: "serviceCallId",
  titlePropertyApiName: "serviceCallId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceCallId: str(),
    customerName: str(),
    facilityAddress: str(),
    callTimestamp: ts(),
    priorityLevel: int(),
    status: str(),
    estimatedDurationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnician = defineObject({
  apiName: "Technician",
  displayName: "Technician",
  pluralDisplayName: "Technicians",
  description: "A licensed HVAC/refrigeration mechanic with certification records, availability windows, and safety credentials.",
  primaryKeyPropertyApiName: "technicianId",
  titlePropertyApiName: "technicianId",
  implementsInterfaces: interfaceMapping,
  properties: {
    technicianId: str(),
    displayName: str(),
    licenseNumber: str(),
    certificationExpiry: ts(),
    safetyScore: dbl(),
    active: bool(),
    lastInspectionDate: ts(),
    serviceCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefrigerantSupply = defineObject({
  apiName: "RefrigerantSupply",
  displayName: "Refrigerant Supply Order",
  pluralDisplayName: "Refrigerant Supply Orders",
  description: "A supply coordination record for refrigerant cylinders, filters, and consumable parts needed to complete a service call.",
  primaryKeyPropertyApiName: "supplyOrderId",
  titlePropertyApiName: "supplyOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyOrderId: str(),
    refrigerantType: str(),
    quantity: int(),
    orderedAt: ts(),
    deliveredAt: ts(),
    costUsd: dbl(),
    supplyStatus: str(),
    serviceCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAsset = defineObject({
  apiName: "EquipmentAsset",
  displayName: "Equipment Asset",
  pluralDisplayName: "Equipment Assets",
  description: "An HVAC or refrigeration unit under maintenance tracking, including compressor, condenser, evaporator, and control systems.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    assetType: str(),
    manufacturer: str(),
    modelNumber: str(),
    installDate: ts(),
    reliabilityScore: dbl(),
    lastServiceDate: ts(),
    serviceCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording a governor approval, escalation, or hold decision within the actor state-graph.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    decidedAt: ts(),
    decidedBy: str(),
    reasonCode: str(),
    hardStop: bool(),
    serviceCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety event during field service, including refrigerant exposure, electrical hazard, or fall-from-height incidents.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    occurredAt: ts(),
    severity: int(),
    reportedBy: str(),
    resolved: bool(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedTechnician = defineLink({
  apiName: "assignedTechnician",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "assignedServiceCalls",
      displayName: "assignedServiceCalls",
      pluralDisplayName: "assignedServiceCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "technicianAssignments",
      displayName: "technicianAssignments",
      pluralDisplayName: "technicianAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkRequiresSupply = defineLink({
  apiName: "requiresSupply",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefrigerantSupply,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkServicedAsset = defineLink({
  apiName: "servicedAsset",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "serviceHistory",
      displayName: "serviceHistory",
      pluralDisplayName: "serviceHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "assetRecord",
      displayName: "assetRecord",
      pluralDisplayName: "assetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkGovernedDecision = defineLink({
  apiName: "governedDecision",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedServiceCall",
      displayName: "governedServiceCall",
      pluralDisplayName: "governedServiceCall",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkIncidentReported = defineLink({
  apiName: "incidentReported",
  one: {
    object: objTechnician,
    metadata: {
      apiName: "reportedIncidents",
      displayName: "reportedIncidents",
      pluralDisplayName: "reportedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "reportingTechnician",
      displayName: "reportingTechnician",
      pluralDisplayName: "reportingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "technicianId",
});

export const actionDispatchServiceCall = defineCreateObjectAction({
  objectType: objServiceCall,
  apiName: "dispatch-service-call",
  displayName: "Dispatch Service Call",
  description: "Assign a technician to an open service call, transitioning status from intake to dispatched. Requires governor approval if priority is emergency.",
  status: "active",
  parameterConfiguration: {
    serviceCallId: reqStr(),
    customerName: reqStr(),
    facilityAddress: reqStr(),
    callTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseServiceCall = defineCreateObjectAction({
  objectType: objServiceCall,
  apiName: "close-service-call",
  displayName: "Close Service Call",
  description: "Mark a service call as closed after repair completion, triggering equipment reliability score update and supply reconciliation.",
  status: "active",
  parameterConfiguration: {
    serviceCallId: reqStr(),
    customerName: reqStr(),
    facilityAddress: reqStr(),
    callTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorHold = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-hold",
  displayName: "Escalate Governor Hold",
  description: "Convert a governor hold decision into a human-in-the-loop escalation for approval, following the :request-approval state-graph transition.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    decidedAt: reqTs(),
    decidedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "record-safety-incident",
  displayName: "Record Safety Incident",
  description: "Log a new safety incident against a technician, updating the technician's safety score and triggering governor review if severity >= 4.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateEquipmentReliability = defineCreateObjectAction({
  objectType: objEquipmentAsset,
  apiName: "update-equipment-reliability",
  displayName: "Update Equipment Reliability",
  description: "Recalculate the physics-based reliability score for an equipment asset using degradation models from physics.edn.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    assetType: reqStr(),
    manufacturer: reqStr(),
    modelNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
