import { Command } from "commander";
import { registerCiCommands } from "./commands/ci.js";

export default function register(program: Command): void {
  registerCiCommands(program);
}
