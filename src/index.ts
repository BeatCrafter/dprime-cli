#!/usr/bin/env node

import { Command } from 'commander';
import { createCommand } from './Commands/create.js';
import { cliDevCommand } from './Commands/cli-dev.js'
import { devCommand } from './Commands/dev.js';
import { update } from './Commands/update.js';
import { publish } from './Commands/publish.js';

const program = new Command();

program
  .name('dprime')
  .description('A Devtool')
  .version('1.4.2');

program.addCommand(createCommand);
program.addCommand(cliDevCommand);
program.addCommand(devCommand);
program.addCommand(publish);
program.addCommand(update);

program.parse();