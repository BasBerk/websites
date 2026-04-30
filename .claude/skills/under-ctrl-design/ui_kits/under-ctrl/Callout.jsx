/* global React, Icon */

const KIND_ICON = { note: 'info', ok: 'check-circle-2', warn: 'alert-triangle', danger: 'x-circle' };
const KIND_LABEL = { note: 'Note', ok: 'Done', warn: 'Heads up', danger: 'Error' };

function Callout({ kind = 'note', title, children }) {
  return (
    <aside className={`uc-callout uc-callout--${kind}`}>
      <Icon name={KIND_ICON[kind]} size={20} />
      <div>
        <strong>{title || KIND_LABEL[kind]}</strong>
        {children}
      </div>
    </aside>
  );
}

window.Callout = Callout;
