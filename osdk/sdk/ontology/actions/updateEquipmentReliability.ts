import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateEquipmentReliability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetType: {
      displayName: 'AssetType';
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
    installDate: {
      displayName: 'InstallDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lastServiceDate: {
      displayName: 'LastServiceDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manufacturer: {
      displayName: 'Manufacturer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelNumber: {
      displayName: 'ModelNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reliabilityScore: {
      displayName: 'ReliabilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serviceCallId: {
      displayName: 'ServiceCallId';
      multiplicity: false;
      nullable: true;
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
   * Recalculate the physics-based reliability score for an equipment asset using degradation models from physics.edn.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly assetType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lastServiceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manufacturer: ActionParam.PrimitiveType<'string'>;

    readonly modelNumber: ActionParam.PrimitiveType<'string'>;

    readonly reliabilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly serviceCallId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate the physics-based reliability score for an equipment asset using degradation models from physics.edn.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateEquipmentReliability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateEquipmentReliability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate the physics-based reliability score for an equipment asset using degradation models from physics.edn.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} assetType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastServiceDate]
 * @param {ActionParam.PrimitiveType<"string">} manufacturer
 * @param {ActionParam.PrimitiveType<"string">} modelNumber
 * @param {ActionParam.PrimitiveType<"double">} [reliabilityScore]
 * @param {ActionParam.PrimitiveType<"string">} [serviceCallId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateEquipmentReliability extends ActionDefinition<updateEquipmentReliability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEquipmentReliability';
    description: 'Recalculate the physics-based reliability score for an equipment asset using degradation models from physics.edn.';
    displayName: 'Update Equipment Reliability';
    modifiedEntities: {
      EquipmentAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: updateEquipmentReliability.ParamsDefinition;
    rid: 'ri.action.update-equipment-reliability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-equipment-reliability';

    signatures: updateEquipmentReliability.Signatures;
  };
  apiName: 'updateEquipmentReliability';
  type: 'action';
  unsanitizedApiName: 'update-equipment-reliability';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateEquipmentReliability: updateEquipmentReliability = {
  apiName: 'updateEquipmentReliability',
  type: 'action',
  unsanitizedApiName: 'update-equipment-reliability',
  osdkMetadata: $osdkMetadata,
};
