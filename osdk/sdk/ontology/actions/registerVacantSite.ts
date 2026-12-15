import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVacantSite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    address: {
      displayName: 'Address';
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
    floorAreaSquareMeters: {
      displayName: 'FloorAreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteCode: {
      displayName: 'SiteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralSound: {
      displayName: 'StructuralSound';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyCompletedAt: {
      displayName: 'SurveyCompletedAt';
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
    yearBuilt: {
      displayName: 'YearBuilt';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Register a newly surveyed vacant property into the hub conversion pipeline, recording structural assessment and floor area.
   */
  export interface Params {
    readonly address: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly siteCode: ActionParam.PrimitiveType<'string'>;

    readonly structuralSound?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yearBuilt?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a newly surveyed vacant property into the hub conversion pipeline, recording structural assessment and floor area.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVacantSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVacantSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a newly surveyed vacant property into the hub conversion pipeline, recording structural assessment and floor area.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} address
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} siteCode
 * @param {ActionParam.PrimitiveType<"boolean">} [structuralSound]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyCompletedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [yearBuilt]
 */
export interface registerVacantSite extends ActionDefinition<registerVacantSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVacantSite';
    description: 'Register a newly surveyed vacant property into the hub conversion pipeline, recording structural assessment and floor area.';
    displayName: 'Register Vacant Site';
    modifiedEntities: {
      VacantSite: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVacantSite.ParamsDefinition;
    rid: 'ri.action.register-vacant-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vacant-site';

    signatures: registerVacantSite.Signatures;
  };
  apiName: 'registerVacantSite';
  type: 'action';
  unsanitizedApiName: 'register-vacant-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVacantSite: registerVacantSite = {
  apiName: 'registerVacantSite',
  type: 'action',
  unsanitizedApiName: 'register-vacant-site',
  osdkMetadata: $osdkMetadata,
};
