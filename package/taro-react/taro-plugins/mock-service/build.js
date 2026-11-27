const path = require("path");
const ts = require("typescript");

const rootDir = __dirname;
const entry = path.join(rootDir, "index.ts");
const outDir = path.join(rootDir, "dist");

// 从 index.ts 入口出发，自动递归编译其引用的全部模块
const compilerOptions = {
  target: ts.ScriptTarget.ES2017,
  module: ts.ModuleKind.CommonJS,
  moduleResolution:
    ts.ModuleResolutionKind.Node10 ?? ts.ModuleResolutionKind.NodeJs,
  esModuleInterop: true,
  declaration: true,
  skipLibCheck: true,
  noEmitOnError: true,
  listEmittedFiles: true,
  rootDir,
  outDir,
};

const program = ts.createProgram([entry], compilerOptions);
const preEmitDiagnostics = ts.getPreEmitDiagnostics(program);
const { diagnostics: emitDiagnostics, emittedFiles } = program.emit();
const diagnostics = [...preEmitDiagnostics, ...emitDiagnostics];

if (diagnostics.length > 0) {
  const formatHost = {
    getCanonicalFileName: (fileName) => fileName,
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getNewLine: () => ts.sys.newLine,
  };
  console.error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, formatHost),
  );
}

if (diagnostics.some((d) => d.category === ts.DiagnosticCategory.Error)) {
  process.exit(1);
}

console.log(
  `编译完成，共输出 ${emittedFiles.length} 个文件到 ${outDir}：\n` +
    emittedFiles.map((file) => `  - ${path.relative(rootDir, file)}`).join("\n"),
);
