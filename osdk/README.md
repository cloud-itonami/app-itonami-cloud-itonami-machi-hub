<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-machi-hub — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-machi-hu-v1`
- **Display Name**: MACHI-HUB Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `machiHubToRepositoryAnchor` -> `gov.RepositoryAnchor`, `machiHubToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `MachiHubSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (MACHI-HUB).
- `MachiHubConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `MachiHubCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting MACHI-HUB concepts to external registries.
- `MachiHubReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for MACHI-HUB.
