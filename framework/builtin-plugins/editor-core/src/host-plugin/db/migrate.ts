/** editor-core schema (editor_acl).
 *
 *  Owned by the plugin so it travels with the plugin — drop the plugin
 *  and the tables go with it. CREATE TABLE IF NOT EXISTS + CREATE INDEX
 *  IF NOT EXISTS so it's safe to re-run on every boot. */
import { db } from "@gutu-host";

export function migrate(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS editor_acl (
      resource     TEXT NOT NULL,
      record_id    TEXT NOT NULL,
      subject_kind TEXT NOT NULL,
      subject_id   TEXT NOT NULL,
      role         TEXT NOT NULL,
      granted_by   TEXT NOT NULL,
      granted_at   TEXT NOT NULL,
      PRIMARY KEY (resource, record_id, subject_kind, subject_id)
    );
    CREATE INDEX IF NOT EXISTS editor_acl_subject_idx
      ON editor_acl(subject_kind, subject_id);
    CREATE INDEX IF NOT EXISTS editor_acl_record_idx
      ON editor_acl(resource, record_id);
  `);
}
