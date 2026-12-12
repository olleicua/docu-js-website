import { CodeJar } from 'codejar'
import Prism from 'prismjs'

function LiveExampleEditor({ onUpdate, code, ...attributes }) {
  const $editor = <div {...attributes}>{code}</div>;

  const jar = CodeJar($editor, (editor) => {
    editor.innerHTML = Prism.highlight(
      editor.textContent,
      Prism.languages.js,
      'jsx',
    )
  });
  jar.onUpdate(onUpdate);

  return $editor;
}

export default LiveExampleEditor;
