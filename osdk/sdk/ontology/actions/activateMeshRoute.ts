import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMeshRoute {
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
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scale: {
      displayName: 'Scale';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceTopic: {
      displayName: 'SourceTopic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetComponent: {
      displayName: 'TargetComponent';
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
   * Sets a mesh route to active status, enabling KSE event routing to the target component.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly scale?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceTopic: ActionParam.PrimitiveType<'string'>;

    readonly targetComponent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a mesh route to active status, enabling KSE event routing to the target component.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMeshRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMeshRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a mesh route to active status, enabling KSE event routing to the target component.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"integer">} [scale]
 * @param {ActionParam.PrimitiveType<"string">} sourceTopic
 * @param {ActionParam.PrimitiveType<"string">} targetComponent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMeshRoute extends ActionDefinition<activateMeshRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMeshRoute';
    description: 'Sets a mesh route to active status, enabling KSE event routing to the target component.';
    displayName: 'Activate Mesh Route';
    modifiedEntities: {
      MeshRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMeshRoute.ParamsDefinition;
    rid: 'ri.action.activate-mesh-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-mesh-route';

    signatures: activateMeshRoute.Signatures;
  };
  apiName: 'activateMeshRoute';
  type: 'action';
  unsanitizedApiName: 'activate-mesh-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMeshRoute: activateMeshRoute = {
  apiName: 'activateMeshRoute',
  type: 'action',
  unsanitizedApiName: 'activate-mesh-route',
  osdkMetadata: $osdkMetadata,
};
