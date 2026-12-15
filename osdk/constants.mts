export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-machi-hub" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-machi-hu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.machihubconversion" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMachiHub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Machi-Hub Vacant Property Conversion Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for assessing vacant houses and rooms for conversion into urban micro logistics hubs, governing the proposal lifecycle from site survey through jurisdictional approval to operational readines" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/machi-hub-conversion-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VacantSite": "entityId",
  "ConversionProposal": "entityId",
  "Jurisdiction": "entityId",
  "HubOperator": "entityId",
  "HubPhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vacant-site": {
    "objectType": "VacantSite",
    "primaryKey": "entityId"
  },
  "submit-conversion-proposal": {
    "objectType": "ConversionProposal",
    "primaryKey": "entityId"
  },
  "approve-hub-phase": {
    "objectType": "HubPhase",
    "primaryKey": "entityId"
  },
  "reject-conversion-proposal": {
    "objectType": "ConversionProposal",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "renew-operator-license": {
    "objectType": "HubOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
