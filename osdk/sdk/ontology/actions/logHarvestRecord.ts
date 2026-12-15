import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarvestRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerRef: {
      displayName: 'AuditLedgerRef';
      multiplicity: false;
      nullable: true;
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quotaConsumed: {
      displayName: 'QuotaConsumed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    yieldQuantityKg: {
      displayName: 'YieldQuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Appends a harvest record to the immutable ledger, tracking yield quantity, quality grade, and quota consumption against the associated cultivation license.
   */
  export interface Params {
    readonly auditLedgerRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly quotaConsumed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldQuantityKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a harvest record to the immutable ledger, tracking yield quantity, quality grade, and quota consumption against the associated cultivation license.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarvestRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarvestRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a harvest record to the immutable ledger, tracking yield quantity, quality grade, and quota consumption against the associated cultivation license.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"integer">} [quotaConsumed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldQuantityKg
 */
export interface logHarvestRecord extends ActionDefinition<logHarvestRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarvestRecord';
    description: 'Appends a harvest record to the immutable ledger, tracking yield quantity, quality grade, and quota consumption against the associated cultivation license.';
    displayName: 'Log Harvest Record';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarvestRecord.ParamsDefinition;
    rid: 'ri.action.log-harvest-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harvest-record';

    signatures: logHarvestRecord.Signatures;
  };
  apiName: 'logHarvestRecord';
  type: 'action';
  unsanitizedApiName: 'log-harvest-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarvestRecord: logHarvestRecord = {
  apiName: 'logHarvestRecord',
  type: 'action',
  unsanitizedApiName: 'log-harvest-record',
  osdkMetadata: $osdkMetadata,
};
