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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0128 under ADR-2608130100 and ADR-0093.",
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

export const objFarmLot = defineObject({
  apiName: "FarmLot",
  displayName: "Farm Lot",
  pluralDisplayName: "Farm Lots",
  description: "A registered cultivation plot or field parcel assigned to a specific crop category, serving as the foundational entity for all downstream operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    region: str(),
    soilType: str(),
    areaHectares: dbl(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropCategory = defineObject({
  apiName: "CropCategory",
  displayName: "Crop Category",
  pluralDisplayName: "Crop Categorys",
  description: "Classification of crop type within ISIC 0128, distinguishing non-controlled spice/aromatic crops from licit drug/pharmaceutical-precursor crops.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryName: str(),
    isControlled: bool(),
    riskTier: str(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultivationLicense = defineObject({
  apiName: "CultivationLicense",
  displayName: "Cultivation License",
  pluralDisplayName: "Cultivation Licenses",
  description: "A regulatory authorization record tracking the status and expiry of cultivation licenses for controlled-substance crop categories. This actor never grants or finalizes licenses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    issuingAuthority: str(),
    issueDate: ts(),
    expiryDate: ts(),
    status: str(),
    quotaLimit: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A discrete cultivation operation such as planting, irrigation, pest management, or harvest, proposed by the Advisor and gated by the Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledDate: ts(),
    proposedBy: str(),
    governorDecision: str(),
    executionTimestamp: ts(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An append-only ledger entry documenting a completed harvest event, including yield quantity, quality grade, and quota consumption tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestDate: ts(),
    yieldQuantityKg: dbl(),
    qualityGrade: str(),
    quotaConsumed: int(),
    auditLedgerRef: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable, append-only audit record capturing governance decisions, quota tracking, license-expiry checks, and diversion-control compliance observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditTimestamp: ts(),
    auditType: str(),
    severity: str(),
    relatedEntityId: str(),
    governorRuling: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFarmLotHasCropCategory = defineLink({
  apiName: "farmLotHasCropCategory",
  one: {
    object: objFarmLot,
    metadata: {
      apiName: "cropCategories",
      displayName: "cropCategories",
      pluralDisplayName: "cropCategories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropCategory,
    metadata: {
      apiName: "farmLots",
      displayName: "farmLots",
      pluralDisplayName: "farmLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFarmLotHasFieldOperations = defineLink({
  apiName: "farmLotHasFieldOperations",
  one: {
    object: objFarmLot,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "farmLot",
      displayName: "farmLot",
      pluralDisplayName: "farmLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropCategoryRequiresLicense = defineLink({
  apiName: "cropCategoryRequiresLicense",
  one: {
    object: objCropCategory,
    metadata: {
      apiName: "cultivationLicenses",
      displayName: "cultivationLicenses",
      pluralDisplayName: "cultivationLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationLicense,
    metadata: {
      apiName: "cropCategory",
      displayName: "cropCategory",
      pluralDisplayName: "cropCategory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationProducesHarvest = defineLink({
  apiName: "fieldOperationProducesHarvest",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHarvestRecordTriggersAudit = defineLink({
  apiName: "harvestRecordTriggersAudit",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "complianceAuditEntries",
      displayName: "complianceAuditEntries",
      pluralDisplayName: "complianceAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "harvestRecord",
      displayName: "harvestRecord",
      pluralDisplayName: "harvestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFarmLot = defineCreateObjectAction({
  objectType: objFarmLot,
  apiName: "register-farm-lot",
  displayName: "Register Farm Lot",
  description: "Registers a new farm lot parcel into the cultivation coordination system, assigning a lot code and validating geographic region against the Governor's allowlist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    region: reqStr(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "propose-field-operation",
  displayName: "Propose Field Operation",
  description: "Submits a proposed cultivation operation (planting, irrigation, harvest, etc.) for Governor review. The Advisor may propose but never executes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHarvestRecord = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-record",
  displayName: "Log Harvest Record",
  description: "Appends a harvest record to the immutable ledger, tracking yield quantity, quality grade, and quota consumption against the associated cultivation license.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestDate: reqTs(),
    yieldQuantityKg: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDiversionRisk = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "flag-diversion-risk",
  displayName: "Flag Diversion Risk",
  description: "Creates a compliance audit entry flagging potential diversion-control risk. This action is advisory only; final diversion-control clearance remains exclusive to the regulatory auth",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditTimestamp: reqTs(),
    auditType: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrackLicenseExpiry = defineCreateObjectAction({
  objectType: objCultivationLicense,
  apiName: "track-license-expiry",
  displayName: "Track License Expiry",
  description: "Evaluates the expiry date of a cultivation license and generates a Governor block if the license has lapsed, preventing further operations on associated farm lots.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    issuingAuthority: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
