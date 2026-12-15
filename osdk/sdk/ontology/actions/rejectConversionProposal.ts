import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectConversionProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conversionCostEstimate: {
      displayName: 'ConversionCostEstimate';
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
    estimatedParcelCapacity: {
      displayName: 'EstimatedParcelCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    estimatedPickupCapacity: {
      displayName: 'EstimatedPickupCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mark a conversion proposal as rejected with a reason code, halting further phase progression.
   */
  export interface Params {
    readonly conversionCostEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedParcelCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly estimatedPickupCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a conversion proposal as rejected with a reason code, halting further phase progression.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectConversionProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectConversionProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a conversion proposal as rejected with a reason code, halting further phase progression.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [conversionCostEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedParcelCapacity
 * @param {ActionParam.PrimitiveType<"integer">} estimatedPickupCapacity
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectConversionProposal extends ActionDefinition<rejectConversionProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectConversionProposal';
    description: 'Mark a conversion proposal as rejected with a reason code, halting further phase progression.';
    displayName: 'Reject Conversion Proposal';
    modifiedEntities: {
      ConversionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectConversionProposal.ParamsDefinition;
    rid: 'ri.action.reject-conversion-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-conversion-proposal';

    signatures: rejectConversionProposal.Signatures;
  };
  apiName: 'rejectConversionProposal';
  type: 'action';
  unsanitizedApiName: 'reject-conversion-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectConversionProposal: rejectConversionProposal = {
  apiName: 'rejectConversionProposal',
  type: 'action',
  unsanitizedApiName: 'reject-conversion-proposal',
  osdkMetadata: $osdkMetadata,
};
