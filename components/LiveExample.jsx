import LiveExampleEditor from './LiveExampleEditor';
import babelConfig from '../node_modules/docu/babel.config.json';

const babelPlugins = babelConfig.plugins.map((p) => {
  const [name, opts] = Array.isArray(p) ? p : [p];
  return [name.replace(/^@babel\/plugin-/, ''), opts];
});


function compileJSXCode(source) {
  return Babel.transform(source, { plugins: babelPlugins }).code;
}

function LiveExample({ code, ...attributes }) {
  const $iframe = <iframe class="vertical-panel"></iframe>;

  let currentCode = code;

  return (
    <div class="live-example" {...attributes}>
      <div class="vertical-panel">
        <div class="controls">
          <button
            class="run-button"
            onClick={() => {
              let content;
              try {
                const compiledJSCode = compileJSXCode(currentCode);
                content = ('<body><script src="/docu.min.js"><\/script>' +
                           `<script>${compiledJSCode}<\/script></body>`);
              } catch (err) {
                content = `<body>${err}</body>`;
              }
              $iframe.srcdoc = content;
            }}
          >
            Compile and Run
          </button>
        </div>
        <LiveExampleEditor
          class="editor"
          code={currentCode}
          onUpdate={(code) => currentCode = code}
        />
      </div>
      {$iframe}
    </div>
  );
}

export default LiveExample;
