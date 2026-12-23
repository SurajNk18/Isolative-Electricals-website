// Node 22+. Use a MySQL client option file or enter the backup user's password interactively.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, createReadStream, mkdirSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { resolve, join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = process.argv[2];
if (!folder) throw new Error('Supply an encrypted backup directory outside the checkout.');
const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
mkdirSync(resolve(folder), {recursive:true, mode:0o700});
const dir = realpathSync(resolve(folder));
const distance = relative(root, dir);
if (!distance.startsWith('..') && !isAbsolute(distance)) throw new Error('Choose a directory outside the repository.');
const database = process.env.BACKUP_DATABASE || 'isolative_electricals';
if (!/^[A-Za-z0-9_]+$/.test(database)) throw new Error('Invalid database name.');
const file = join(dir, database + '-' + new Date().toISOString().replace(/[:.]/g, '-') + '.sql');
const options = process.env.MYSQL_OPTIONS_FILE
  ? ['--defaults-file=' + resolve(process.env.MYSQL_OPTIONS_FILE)]
  : ['--host=127.0.0.1','--user=' + (process.env.BACKUP_USER || 'isolative_user'),'--password'];
process.umask(0o077);
const result = spawnSync(process.env.MYSQLDUMP_PATH || 'mysqldump', [
  ...options, '--single-transaction', '--quick', '--no-tablespaces', '--skip-lock-tables',
  '--set-gtid-purged=OFF', '--skip-add-drop-table', '--result-file=' + file + '.partial', database,
], {stdio:'inherit'});
if (result.error) throw result.error;
if (result.status !== 0) throw new Error('Backup failed. Do not use a partial file.');
chmodSync(file + '.partial', 0o600);
const hash = createHash('sha256');
for await (const chunk of createReadStream(file + '.partial')) hash.update(chunk);
const digest = hash.digest('hex');
renameSync(file + '.partial', file);
writeFileSync(file + '.sha256', digest + '\n', {mode:0o600,flag:'wx'});
console.log(file);
