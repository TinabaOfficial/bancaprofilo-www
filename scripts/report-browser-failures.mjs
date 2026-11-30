import { readFile, appendFile } from 'node:fs/promises';
const reportPath = 'test-results/ci-report.json';
let report;
try {
  report = JSON.parse(await readFile(reportPath, 'utf8'));
} catch {
  console.log('No browser report: check the named validation step that failed.');
  process.exit(0);
}
const failures = [];
function visit(suite) {
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      if (!['unexpected', 'flaky'].includes(test.status)) continue;
      const result = [...(test.results ?? [])].reverse().find(result => result.errors?.length);
      const detail = result?.errors?.map(error => error.message ?? error.value ?? '').join('\n') ?? test.status;
      failures.push({ title: spec.title, file: spec.file, line: spec.line, detail });
    }
  }
  for (const child of suite.suites ?? []) visit(child);
}
for (const suite of report.suites ?? []) visit(suite);
const escape = text => String(text).replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A');
for (const failure of failures.slice(0, 20)) {
  const message = `${failure.title}\n${failure.detail}`.replace(/\u001b\[[0-9;]*m/g, '').slice(0, 3500);
  console.log(`::error file=${failure.file},line=${failure.line}::${escape(message)}`);
}
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY,
    `## Browser checks\n\n${failures.map(item => `- ${item.file}:${item.line}: ${item.title}`).join('\n')}\n`);
}
