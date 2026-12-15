import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFarmLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    region: {
      displayName: 'Region';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    soilType: {
      displayName: 'SoilType';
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
   * Registers a new farm lot parcel into the cultivation coordination system, assigning a lot code and validating geographic region against the Governor's allowlist.
   */
  export interface Params {
    readonly areaHectares?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new farm lot parcel into the cultivation coordination system, assigning a lot code and validating geographic region against the Governor's allowlist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFarmLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFarmLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new farm lot parcel into the cultivation coordination system, assigning a lot code and validating geographic region against the Governor's allowlist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [areaHectares]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFarmLot extends ActionDefinition<registerFarmLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFarmLot';
    description: "Registers a new farm lot parcel into the cultivation coordination system, assigning a lot code and validating geographic region against the Governor's allowlist.";
    displayName: 'Register Farm Lot';
    modifiedEntities: {
      FarmLot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFarmLot.ParamsDefinition;
    rid: 'ri.action.register-farm-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-farm-lot';

    signatures: registerFarmLot.Signatures;
  };
  apiName: 'registerFarmLot';
  type: 'action';
  unsanitizedApiName: 'register-farm-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFarmLot: registerFarmLot = {
  apiName: 'registerFarmLot',
  type: 'action',
  unsanitizedApiName: 'register-farm-lot',
  osdkMetadata: $osdkMetadata,
};
