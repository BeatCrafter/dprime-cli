#!/usr/bin/env node

import { Command } from 'commander';
import { createCommand } from './Commands/create.js';
import { cliDevCommand } from './Commands/cli-dev.js'

const program = new Command();

program
  .name('dprime')
  .description('Mein eigenes Projekt-Setup CLI')
  .version('0.6.2');

program.addCommand(createCommand);
program.addCommand(cliDevCommand);

program.parse();