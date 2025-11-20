import fs from "fs/promises";
import path from "path";
import { logger } from "@appneural/cli-shared";
const WORKFLOWS_DIR = path.join(process.cwd(), ".github", "workflows");
export async function addWorkflow(name) {
    await fs.mkdir(WORKFLOWS_DIR, { recursive: true });
    const filePath = path.join(WORKFLOWS_DIR, `${name}.yml`);
    const content = `name: APPNEURAL ${name}
on:
  push:
    branches: [main]
jobs:
  ${name}:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: APPNEURAL placeholder
        run: echo "APPNEURAL CI workflow ${name}"
`;
    await fs.writeFile(filePath, content, "utf-8");
    logger.success(`APPNEURAL workflow '${name}' created at ${filePath}`);
}
//# sourceMappingURL=ci.service.js.map