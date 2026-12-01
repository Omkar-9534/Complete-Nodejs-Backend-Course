//Native Module or core Module
import fs from "fs";
import net from "net";

// User defined Module
import { add, sub } from "./math.js";
add(2, 3);
sub(5, 2);

// NPM Module
import chalk from "chalk";

console.log(typeof fs);
console.log(chalk.green("Hello from Chalk!"));
console.log(chalk.red("Node.js NPM Module"));