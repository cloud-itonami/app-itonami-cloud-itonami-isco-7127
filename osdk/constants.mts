export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7127" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hvacrefrigerationservicecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7127" as const;
export const ONTOLOGY_DISPLAY_NAME = "AC & Refrigeration Service Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7127 (Air Conditioning and Refrigeration Mechanics) covering technician dispatch, service-call lifecycle, refrigerant supply coordination, and equipment reliability" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hvac-refrigeration-service-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceCall": "serviceCallId",
  "Technician": "technicianId",
  "RefrigerantSupply": "supplyOrderId",
  "EquipmentAsset": "assetId",
  "GovernorDecision": "decisionId",
  "SafetyIncident": "incidentId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-service-call": {
    "objectType": "ServiceCall",
    "primaryKey": "serviceCallId"
  },
  "close-service-call": {
    "objectType": "ServiceCall",
    "primaryKey": "serviceCallId"
  },
  "escalate-governor-hold": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "record-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "incidentId"
  },
  "update-equipment-reliability": {
    "objectType": "EquipmentAsset",
    "primaryKey": "assetId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
