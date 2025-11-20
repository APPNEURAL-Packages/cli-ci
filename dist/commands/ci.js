import { logger } from "@appneural/cli-shared";
import { withTelemetry } from "@appneural/cli-shared";
import { withSpinner } from "@appneural/cli-shared";
import { ValidationError } from "@appneural/cli-shared";
import { addWorkflow } from "../services/ci.service.js";
const WORKFLOWS = new Set(["node", "docker", "publish", "quality", "deploy"]);
export function registerCiCommands(program) {
    const ci = program.command("ci").description("APPNEURAL CI automation");
    ci
        .command("add <workflow>")
        .description("Add an APPNEURAL CI workflow")
        .action((workflow) => withTelemetry("ci:add", async () => {
        if (!WORKFLOWS.has(workflow)) {
            throw new ValidationError("APPNEURAL workflow unsupported", { workflow });
        }
        await withSpinner("Configuring APPNEURAL CI", async () => addWorkflow(workflow));
        logger.success(`APPNEURAL CI workflow '${workflow}' added`);
    }));
}
//# sourceMappingURL=ci.js.map