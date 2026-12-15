import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openOperatorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilitiesUsed: {
      displayName: 'CapabilitiesUsed';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionEndedAt: {
      displayName: 'SessionEndedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStartedAt: {
      displayName: 'SessionStartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    uiType: {
      displayName: 'UiType';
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
   * Opens a new operator session, recording the start time and capabilities available to the operator.
   */
  export interface Params {
    readonly capabilitiesUsed?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly sessionEndedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStartedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly uiType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new operator session, recording the start time and capabilities available to the operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openOperatorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openOperatorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new operator session, recording the start time and capabilities available to the operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [capabilitiesUsed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionEndedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStartedAt
 * @param {ActionParam.PrimitiveType<"string">} uiType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openOperatorSession extends ActionDefinition<openOperatorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openOperatorSession';
    description: 'Opens a new operator session, recording the start time and capabilities available to the operator.';
    displayName: 'Open Operator Session';
    modifiedEntities: {
      OperatorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: openOperatorSession.ParamsDefinition;
    rid: 'ri.action.open-operator-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-operator-session';

    signatures: openOperatorSession.Signatures;
  };
  apiName: 'openOperatorSession';
  type: 'action';
  unsanitizedApiName: 'open-operator-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const openOperatorSession: openOperatorSession = {
  apiName: 'openOperatorSession',
  type: 'action',
  unsanitizedApiName: 'open-operator-session',
  osdkMetadata: $osdkMetadata,
};
