import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    technicianId: {
      displayName: 'TechnicianId';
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
   * Log a new safety incident against a technician, updating the technician's safety score and triggering governor review if severity >= 4.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId: ActionParam.PrimitiveType<'string'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly technicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new safety incident against a technician, updating the technician's safety score and triggering governor review if severity >= 4.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new safety incident against a technician, updating the technician's safety score and triggering governor review if severity >= 4.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentId
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} [reportedBy]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"string">} [technicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyIncident extends ActionDefinition<recordSafetyIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyIncident';
    description: "Log a new safety incident against a technician, updating the technician's safety score and triggering governor review if severity >= 4.";
    displayName: 'Record Safety Incident';
    modifiedEntities: {
      SafetyIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyIncident.ParamsDefinition;
    rid: 'ri.action.record-safety-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-incident';

    signatures: recordSafetyIncident.Signatures;
  };
  apiName: 'recordSafetyIncident';
  type: 'action';
  unsanitizedApiName: 'record-safety-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyIncident: recordSafetyIncident = {
  apiName: 'recordSafetyIncident',
  type: 'action',
  unsanitizedApiName: 'record-safety-incident',
  osdkMetadata: $osdkMetadata,
};
