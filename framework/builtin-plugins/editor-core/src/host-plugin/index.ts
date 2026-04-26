/** Host-plugin contribution for editor-core.
 *
 *  Mounts the editors router at /editors via the shell's plugin loader. */
import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { editorRoutes } from "./routes/editors";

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
