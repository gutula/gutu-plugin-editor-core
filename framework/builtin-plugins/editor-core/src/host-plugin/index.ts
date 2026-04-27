/** Host-plugin contribution for editor-core.
 *
 *  Mounts the editors router at /editors via the shell's plugin loader. */
import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { editorRoutes, __test__ as editorTestHooks } from "./routes/editors";

export const hostPlugin: HostPlugin = {
  id: "editor-core",
  version: "1.0.0",
  dependsOn: [],
  migrate,
  routes: [
    { mountPath: "/editors", router: editorRoutes }
  ],
};

export * from "./lib";

/** Test-only hooks. Plugin-internal but re-exported so the host's
 *  integration tests can reset module-scoped throttles between cases
 *  without reimporting plugin internals by relative path. */
export const __test__ = editorTestHooks;
