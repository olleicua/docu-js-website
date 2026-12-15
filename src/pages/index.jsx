import LiveExample from '../../components/LiveExample';

const demoCode = ("const $output = <p></p>;\n" +
                  "const $button = (\n" +
                  "  <button onClick={() => {\n" +
                  "    $output.textContent += 'click! '}\n" +
                  "  }>\n" +
                  "    click me\n" +
                  "  </button>\n" +
                  ");\n" +
                  "docu.append(document.body, $button);\n" +
                  "docu.append(document.body, $output);");

const Page = {
  buildContent() {
    return (
      <>
        <h1>React syntax without React complexity</h1>
        <LiveExample code={demoCode} />
      </>
    );
  }
};
