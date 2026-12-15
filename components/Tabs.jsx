const { dynamicValue: dv } = window.docu;

function Tabs({ options, state, ...attributes }) {
  return (
    // TODO: add aria attributes
    <div role="tablist" {...attributes}>
      {options.map((opt) => {
        return (
          <button
            role="tab"
            type="button"
            class={dv(state, t => t === opt ? 'active' : '')}
            onClick={() => state.set(opt)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
