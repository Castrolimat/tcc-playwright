// scripts/navegador-manual.mjs — versão 2 (09/11/2026)
// Abre o MESMO Chromium usado pela automação (binário do Playwright), mas como um navegador
// comum, sem controle do Playwright. Motivo: páginas controladas pelo Playwright têm os
// diálogos nativos (alert/confirm) fechados automaticamente, o que impedia o passo 9 do TC06.
// Os domínios de anúncio de data/dominios-bloqueados.json são bloqueados por DNS
// (--host-resolver-rules), com o mesmo efeito do bloqueio por rota usado na automação.
// Cada ENTER abre uma janela com perfil novo e vazio (sem cookies nem carrinho).
// Uso (na raiz do projeto): node scripts/navegador-manual.mjs
import { chromium } from '@playwright/test';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import readline from 'node:readline/promises';

const dominios = JSON.parse(
  readFileSync(new URL('../data/dominios-bloqueados.json', import.meta.url), 'utf8'),
);
const regras = dominios.flatMap((d) => [`MAP ${d} ~NOTFOUND`, `MAP *.${d} ~NOTFOUND`]).join(', ');
const executavel = chromium.executablePath();
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log(`Chromium: ${executavel}`);

while (true) {
  const resp = await rl.question('\nENTER = janela limpa para o próximo caso | s + ENTER = sair: ');
  if (resp.trim().toLowerCase() === 's') break;
  const perfil = mkdtempSync(join(tmpdir(), 'tcc-manual-'));
  const proc = spawn(executavel, [
    `--user-data-dir=${perfil}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1280,860',
    `--host-resolver-rules=${regras}`,
    'about:blank',
  ], { stdio: 'ignore' });
  console.log('Janela pronta. Inicie o cronômetro e digite a URL. Feche a janela ao terminar o caso.');
  await new Promise((resolve) => proc.on('exit', resolve));
  try { rmSync(perfil, { recursive: true, force: true }); } catch { /* perfil temporário */ }
  console.log('Janela fechada.');
}
rl.close();
