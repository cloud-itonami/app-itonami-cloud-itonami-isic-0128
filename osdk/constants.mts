export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0128" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.spicearomaticdrugpharmacropcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0128" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spice & Aromatic Crop Cultivation Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of ISIC 0128 spice, aromatic, drug, and pharmaceutical crop cultivation operations from farm-lot intake through harvest logging and compliance audit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spice-aromatic-drug-pharma-crop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmLot": "entityId",
  "CropCategory": "entityId",
  "CultivationLicense": "entityId",
  "FieldOperation": "entityId",
  "HarvestRecord": "entityId",
  "ComplianceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-farm-lot": {
    "objectType": "FarmLot",
    "primaryKey": "entityId"
  },
  "propose-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "log-harvest-record": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "flag-diversion-risk": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "track-license-expiry": {
    "objectType": "CultivationLicense",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
