import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorHold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedBy: {
      displayName: 'DecidedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionType: {
      displayName: 'DecisionType';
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
    hardStop: {
      displayName: 'HardStop';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Convert a governor hold decision into a human-in-the-loop escalation for approval, following the :request-approval state-graph transition.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedBy: ActionParam.PrimitiveType<'string'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardStop?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reasonCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceCallId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Convert a governor hold decision into a human-in-the-loop escalation for approval, following the :request-approval state-graph transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorHold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorHold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Convert a governor hold decision into a human-in-the-loop escalation for approval, following the :request-approval state-graph transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decidedBy
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardStop]
 * @param {ActionParam.PrimitiveType<"string">} [reasonCode]
 * @param {ActionParam.PrimitiveType<"string">} [serviceCallId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateGovernorHold extends ActionDefinition<escalateGovernorHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorHold';
    description: 'Convert a governor hold decision into a human-in-the-loop escalation for approval, following the :request-approval state-graph transition.';
    displayName: 'Escalate Governor Hold';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorHold.ParamsDefinition;
    rid: 'ri.action.escalate-governor-hold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-hold';

    signatures: escalateGovernorHold.Signatures;
  };
  apiName: 'escalateGovernorHold';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-hold';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorHold: escalateGovernorHold = {
  apiName: 'escalateGovernorHold',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-hold',
  osdkMetadata: $osdkMetadata,
};
