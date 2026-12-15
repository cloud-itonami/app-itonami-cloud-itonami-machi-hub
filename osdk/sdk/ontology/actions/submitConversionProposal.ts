import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitConversionProposal {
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
   * Submit a formal conversion proposal for a vacant site, including parcel and pickup capacity estimates and cost projections.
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
     * Submit a formal conversion proposal for a vacant site, including parcel and pickup capacity estimates and cost projections.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitConversionProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitConversionProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a formal conversion proposal for a vacant site, including parcel and pickup capacity estimates and cost projections.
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
export interface submitConversionProposal extends ActionDefinition<submitConversionProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitConversionProposal';
    description: 'Submit a formal conversion proposal for a vacant site, including parcel and pickup capacity estimates and cost projections.';
    displayName: 'Submit Conversion Proposal';
    modifiedEntities: {
      ConversionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitConversionProposal.ParamsDefinition;
    rid: 'ri.action.submit-conversion-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-conversion-proposal';

    signatures: submitConversionProposal.Signatures;
  };
  apiName: 'submitConversionProposal';
  type: 'action';
  unsanitizedApiName: 'submit-conversion-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitConversionProposal: submitConversionProposal = {
  apiName: 'submitConversionProposal',
  type: 'action',
  unsanitizedApiName: 'submit-conversion-proposal',
  osdkMetadata: $osdkMetadata,
};
