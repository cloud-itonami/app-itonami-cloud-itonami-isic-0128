import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDiversionRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditType: {
      displayName: 'AuditType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorRuling: {
      displayName: 'GovernorRuling';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relatedEntityId: {
      displayName: 'RelatedEntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a compliance audit entry flagging potential diversion-control risk. This action is advisory only; final diversion-control clearance remains exclusive to the regulatory auth
   */
  export interface Params {
    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRuling?: ActionParam.PrimitiveType<'string'> | null;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relatedEntityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a compliance audit entry flagging potential diversion-control risk. This action is advisory only; final diversion-control clearance remains exclusive to the regulatory auth
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDiversionRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDiversionRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a compliance audit entry flagging potential diversion-control risk. This action is advisory only; final diversion-control clearance remains exclusive to the regulatory auth
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"string">} auditType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorRuling]
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} [relatedEntityId]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDiversionRisk extends ActionDefinition<flagDiversionRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDiversionRisk';
    description: 'Creates a compliance audit entry flagging potential diversion-control risk. This action is advisory only; final diversion-control clearance remains exclusive to the regulatory auth';
    displayName: 'Flag Diversion Risk';
    modifiedEntities: {
      ComplianceAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDiversionRisk.ParamsDefinition;
    rid: 'ri.action.flag-diversion-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-diversion-risk';

    signatures: flagDiversionRisk.Signatures;
  };
  apiName: 'flagDiversionRisk';
  type: 'action';
  unsanitizedApiName: 'flag-diversion-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDiversionRisk: flagDiversionRisk = {
  apiName: 'flagDiversionRisk',
  type: 'action',
  unsanitizedApiName: 'flag-diversion-risk',
  osdkMetadata: $osdkMetadata,
};
