import LiveExample from '../../components/LiveExample';
const demoCode = "const $output = <p></p>;\n" + "const $button = (\n" + "  <button onClick={() => $output.textContent += 'click! '}>\n" + "    click me\n" + "  </button>\n" + ");\n" + "docu.append(document.body, $button);\n" + "docu.append(document.body, $output);";
const Page = {
  buildContent() {
    return docu.jsxEntity(docu.DocuFragment, null, docu.jsxEntity("h1", null, "React syntax without React complexity"), docu.jsxEntity(LiveExample, {
      code: demoCode
    }));
  }
};
