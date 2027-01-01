-- LUZACODE Fase 4 — D1: ligações de bases de dados e histórico de Deploy
-- Reproduz a estrutura usada pelo Worker de Preview.
-- O D1 remoto já contém estas tabelas; esta migração não foi aplicada ao ambiente remoto.

CREATE TABLE IF NOT EXISTS project_database_connections (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  provider TEXT NOT NULL CHECK(provider IN ('supabase','firebase','neon','mongodb')),
  display_name TEXT NOT NULL,
  endpoint_host TEXT NOT NULL DEFAULT '',
  database_name TEXT NOT NULL DEFAULT '',
  credentials_ciphertext TEXT NOT NULL,
  credentials_iv TEXT NOT NULL,
  encryption_version INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'connected' CHECK(status IN ('connected','needs_attention')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  last_tested_at INTEGER,
  verification_level TEXT NOT NULL DEFAULT 'full',
  UNIQUE(user_id, project_id, provider)
);
CREATE INDEX IF NOT EXISTS idx_project_database_connections_owner ON project_database_connections(user_id, project_id);
CREATE INDEX IF NOT EXISTS idx_project_database_connections_updated ON project_database_connections(updated_at);

CREATE TABLE IF NOT EXISTS project_deploy_connections (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  provider TEXT NOT NULL CHECK(provider IN ('cloudflare','netlify','vercel','render')),
  display_name TEXT NOT NULL,
  endpoint_host TEXT NOT NULL DEFAULT '',
  target_id TEXT NOT NULL DEFAULT '',
  target_name TEXT NOT NULL DEFAULT '',
  credentials_ciphertext TEXT NOT NULL,
  credentials_iv TEXT NOT NULL,
  encryption_version INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'connected' CHECK(status IN ('connected','needs_attention')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  last_tested_at INTEGER,
  UNIQUE(user_id, project_id, provider)
);
CREATE INDEX IF NOT EXISTS idx_project_deploy_connections_owner ON project_deploy_connections(user_id, project_id);

CREATE TABLE IF NOT EXISTS project_deployment_history (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  target_name TEXT NOT NULL DEFAULT '',
  deployment_id TEXT NOT NULL DEFAULT '',
  deployment_url TEXT NOT NULL DEFAULT '',
  environment TEXT NOT NULL DEFAULT 'preview',
  status TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  branch_name TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_project_deploy_history_owner ON project_deployment_history(user_id, project_id, created_at DESC);
