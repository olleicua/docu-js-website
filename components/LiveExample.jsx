import LiveExampleEditor from './LiveExampleEditor';

function LiveExample({ code, ...attributes }) {
  let currentCode = code;

  return (
    <div class="live-example" {...attributes}>
      <div class="left-panel">
        <div class="controls">
          <button
            class="run-button"
            onClick={() => alert('TODO: implement me')}
          >
            Compile and Run
          </button>
        </div>
        <LiveExampleEditor
          class="editor"
          code={currentCode}
          onUpdate={(code) => {
            currentCode = code;
            console.log('code updated: ', code);
          }}
        />
      </div>
      <iframe class="demo-frame"></iframe>
    </div>
  );
}

export default LiveExample;
