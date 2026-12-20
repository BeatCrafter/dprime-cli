#!/usr/bin/env node

import { Command } from 'commander';
import { createCommand } from './Commands/create.js';
import { cliDevCommand } from './Commands/cli-dev.js'
import { devCommand } from './Commands/dev.js';

const program = new Command();

program
  .name('dprime')
  .description('Mein eigenes Projekt-Setup CLI')
  .version('1.1.1');

program.addCommand(createCommand);
program.addCommand(cliDevCommand);
program.addCommand(devCommand);

program.parse();