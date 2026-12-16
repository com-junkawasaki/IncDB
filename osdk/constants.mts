export const REPO_FULL_NAME = "com-junkawasaki/IncDB" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-inc-db-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.incdbincidencegraph" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiIncDb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Incidence Graph Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for IncDB's incidence-only foundation where all structures are defined as patterns of Incidence, supporting coinduction, bisimulation, and hybrid vector search." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "incdbIncidenceGraphToRepositoryAnchor",
    "fromObject": "Incidence",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "incdbIncidenceGraphToCanonicalParent",
    "fromObject": "Incidence",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/incdb-incidence-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Incidence": "entityId",
  "WorldGraph": "graphId",
  "EventRecord": "eventId",
  "VectorEmbedding": "embeddingId",
  "DatalogPattern": "patternId",
  "TypeAxiom": "axiomId"
} as const;
export const ACTION_BINDINGS = {
  "record-new-incidence": {
    "objectType": "Incidence",
    "primaryKey": "entityId"
  },
  "evaluate-datalog-pattern": {
    "objectType": "DatalogPattern",
    "primaryKey": "patternId"
  },
  "index-vector-embedding": {
    "objectType": "VectorEmbedding",
    "primaryKey": "embeddingId"
  },
  "commit-event-stream": {
    "objectType": "EventRecord",
    "primaryKey": "eventId"
  },
  "check-axiom-compliance": {
    "objectType": "TypeAxiom",
    "primaryKey": "axiomId"
  },
  "snapshot-world-graph": {
    "objectType": "WorldGraph",
    "primaryKey": "graphId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
