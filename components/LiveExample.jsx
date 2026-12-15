import Tabs from './Tabs';
import LiveExampleEditor from './LiveExampleEditor';
import babelConfig from '../node_modules/docu/babel.config.json';

const { dynamicValue: dv, State } = window.docu;

const babelPlugins = babelConfig.plugins.map((p) => {
  const [name, opts] = Array.isArray(p) ? p : [p];
  return [name.replace(/^@babel\/plugin-/, ''), opts];
});

function compile(source) {
  return Babel.transform(source, { plugins: babelPlugins }).code;
}

function LiveExample({ code, ...attributes }) {
  const $iframe = <iframe></iframe>;
  let currentJSXCode = code;

  function compileAndRun() {
    let content;
    try {
      const js = compile(currentJSXCode);
      content = ('<body><script src="/docu.min.js"><\/script>' +
                 `<script>${js}<\/script></body>`);
    } catch (error) {
      content = `<body><pre>${_.escape(error.message)}</pre></body>`;
    }
    $iframe.srcdoc = content;
  }

  const editorCurrentTab = new State('jsx');

  return (
    <div class="live-example" {...attributes}>
      <div class="controls">
        <Tabs
          class="editor-tabs"
          options={['jsx', 'js']}
          state={editorCurrentTab}
        />
        {' '}
        <button
          class="run-button"
          onClick={compileAndRun}
        >
          Compile and Run ▶
        </button>
      </div>
      {dv(editorCurrentTab, (t) => {
        if (t === 'js') {
          const $code = <code></code>;
          try {
            $code.innerHTML = Prism.highlight(
              compile(currentJSXCode),
              Prism.languages.jsx,
              'js'
            );
          } catch (error) {
            $code.textContent = error.message;
          }
          return (
            <pre role="tabpanel" class="editor">{$code}</pre>
          );
        }
        return (
          <LiveExampleEditor
            role="tabpanel"
            class="editor"
            code={currentJSXCode}
            onUpdate={(code) => currentJSXCode = code}
          />
        );
      })}
      {$iframe}
    </div>
  );
}

export default LiveExample;
