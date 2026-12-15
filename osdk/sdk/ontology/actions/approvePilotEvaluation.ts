import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePilotEvaluation {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    testSuiteName: {
      displayName: 'TestSuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalTests: {
      displayName: 'TotalTests';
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
  };

  /**
   * Marks a pilot evaluation as approved for promotion to production.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly testSuiteName: ActionParam.PrimitiveType<'string'>;

    readonly totalTests?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a pilot evaluation as approved for promotion to production.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePilotEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePilotEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a pilot evaluation as approved for promotion to production.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evaluationId
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} [passRate]
 * @param {ActionParam.PrimitiveType<"string">} testSuiteName
 * @param {ActionParam.PrimitiveType<"integer">} [totalTests]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePilotEvaluation extends ActionDefinition<approvePilotEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePilotEvaluation';
    description: 'Marks a pilot evaluation as approved for promotion to production.';
    displayName: 'Approve Pilot Evaluation';
    modifiedEntities: {
      PilotEvaluation: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePilotEvaluation.ParamsDefinition;
    rid: 'ri.action.approve-pilot-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-pilot-evaluation';

    signatures: approvePilotEvaluation.Signatures;
  };
  apiName: 'approvePilotEvaluation';
  type: 'action';
  unsanitizedApiName: 'approve-pilot-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePilotEvaluation: approvePilotEvaluation = {
  apiName: 'approvePilotEvaluation',
  type: 'action',
  unsanitizedApiName: 'approve-pilot-evaluation',
  osdkMetadata: $osdkMetadata,
};
