import { CodeJar } from 'codejar'

function LiveExampleEditor({ onUpdate, code, ...attributes }) {
  const $editor = (
    <pre {...attributes}>
      <code>{code}</code>
    </pre>
  );

  const jar = CodeJar($editor, (editor) => {
    editor.innerHTML = Prism.highlight(
      editor.textContent,
      Prism.languages.jsx,
      'jsx',
    )
  });
  jar.updateCode(code);
  jar.onUpdate(onUpdate);

  return $editor;
}

export default LiveExampleEditor;
