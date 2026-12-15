import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeServiceCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callTimestamp: {
      displayName: 'CallTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerName: {
      displayName: 'CustomerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityAddress: {
      displayName: 'FacilityAddress';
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
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    serviceCallId: {
      displayName: 'ServiceCallId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Mark a service call as closed after repair completion, triggering equipment reliability score update and supply reconciliation.
   */
  export interface Params {
    readonly callTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityAddress: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly serviceCallId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a service call as closed after repair completion, triggering equipment reliability score update and supply reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeServiceCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeServiceCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a service call as closed after repair completion, triggering equipment reliability score update and supply reconciliation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} callTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationMinutes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityAddress
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"string">} serviceCallId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeServiceCall extends ActionDefinition<closeServiceCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeServiceCall';
    description: 'Mark a service call as closed after repair completion, triggering equipment reliability score update and supply reconciliation.';
    displayName: 'Close Service Call';
    modifiedEntities: {
      ServiceCall: {
        created: true;
        modified: false;
      };
    };
    parameters: closeServiceCall.ParamsDefinition;
    rid: 'ri.action.close-service-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-service-call';

    signatures: closeServiceCall.Signatures;
  };
  apiName: 'closeServiceCall';
  type: 'action';
  unsanitizedApiName: 'close-service-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeServiceCall: closeServiceCall = {
  apiName: 'closeServiceCall',
  type: 'action',
  unsanitizedApiName: 'close-service-call',
  osdkMetadata: $osdkMetadata,
};
