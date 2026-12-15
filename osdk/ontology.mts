import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-machi-hub under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVacantSite = defineObject({
  apiName: "VacantSite",
  displayName: "Vacant Site",
  pluralDisplayName: "Vacant Sites",
  description: "A surveyed vacant house or room assessed for conversion into a micro logistics hub.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    address: str(),
    floorAreaSquareMeters: dbl(),
    yearBuilt: int(),
    surveyCompletedAt: ts(),
    structuralSound: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConversionProposal = defineObject({
  apiName: "ConversionProposal",
  displayName: "Conversion Proposal",
  pluralDisplayName: "Conversion Proposals",
  description: "A formal proposal to convert a vacant site into an urban micro logistics hub, including capacity estimates and cost projections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    estimatedParcelCapacity: int(),
    estimatedPickupCapacity: int(),
    conversionCostEstimate: dbl(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A municipality or ward whose land-use regulations govern hub conversion approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    municipalityCode: str(),
    municipalityName: str(),
    prefecture: str(),
    landUseZone: str(),
    hubConversionEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHubOperator = defineObject({
  apiName: "HubOperator",
  displayName: "Hub Operator",
  pluralDisplayName: "Hub Operators",
  description: "A licensed business entity authorized to operate micro logistics hubs within a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    licenseExpiryDate: ts(),
    activeHubCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHubPhase = defineObject({
  apiName: "HubPhase",
  displayName: "Hub Phase",
  pluralDisplayName: "Hub Phases",
  description: "A lifecycle phase in the conversion pipeline, tracked through the StateGraph superstep loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    enteredAt: ts(),
    isTerminal: bool(),
    governorStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance decision or state transition in the hub conversion pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    actionTaken: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasProposal = defineLink({
  apiName: "siteHasProposal",
  one: {
    object: objVacantSite,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConversionProposal,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGovernedByJurisdiction = defineLink({
  apiName: "proposalGovernedByJurisdiction",
  one: {
    object: objConversionProposal,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "governingJurisdiction",
      displayName: "governingJurisdiction",
      pluralDisplayName: "governingJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOwnsProposal = defineLink({
  apiName: "operatorOwnsProposal",
  one: {
    object: objHubOperator,
    metadata: {
      apiName: "submittedProposals",
      displayName: "submittedProposals",
      pluralDisplayName: "submittedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConversionProposal,
    metadata: {
      apiName: "submittingOperator",
      displayName: "submittingOperator",
      pluralDisplayName: "submittingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalTracksPhase = defineLink({
  apiName: "proposalTracksPhase",
  one: {
    object: objConversionProposal,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHubPhase,
    metadata: {
      apiName: "trackedProposal",
      displayName: "trackedProposal",
      pluralDisplayName: "trackedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseRecordedInLedger = defineLink({
  apiName: "phaseRecordedInLedger",
  one: {
    object: objHubPhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedPhase",
      displayName: "recordedPhase",
      pluralDisplayName: "recordedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVacantSite = defineCreateObjectAction({
  objectType: objVacantSite,
  apiName: "register-vacant-site",
  displayName: "Register Vacant Site",
  description: "Register a newly surveyed vacant property into the hub conversion pipeline, recording structural assessment and floor area.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    address: reqStr(),
    floorAreaSquareMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitConversionProposal = defineCreateObjectAction({
  objectType: objConversionProposal,
  apiName: "submit-conversion-proposal",
  displayName: "Submit Conversion Proposal",
  description: "Submit a formal conversion proposal for a vacant site, including parcel and pickup capacity estimates and cost projections.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    estimatedParcelCapacity: reqInt(),
    estimatedPickupCapacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHubPhase = defineCreateObjectAction({
  objectType: objHubPhase,
  apiName: "approve-hub-phase",
  displayName: "Approve Hub Phase",
  description: "Record a governor approval for the current phase of a conversion proposal, advancing the pipeline to the next phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectConversionProposal = defineCreateObjectAction({
  objectType: objConversionProposal,
  apiName: "reject-conversion-proposal",
  displayName: "Reject Conversion Proposal",
  description: "Mark a conversion proposal as rejected with a reason code, halting further phase progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    estimatedParcelCapacity: reqInt(),
    estimatedPickupCapacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable audit record to the ledger documenting a governance decision or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    actionTaken: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewOperatorLicense = defineCreateObjectAction({
  objectType: objHubOperator,
  apiName: "renew-operator-license",
  displayName: "Renew Operator License",
  description: "Update the license expiry date for a hub operator, confirming continued authorization to operate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
