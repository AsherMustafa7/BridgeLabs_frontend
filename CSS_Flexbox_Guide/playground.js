const container = document.getElementById('playgroundContainer');
const cssOutput = document.getElementById('cssOutput');
const gapDisplay = document.getElementById('gapDisplay');

const controls = {
  flexDirection: document.getElementById('flexDirection'),
  flexWrap: document.getElementById('flexWrap'),
  justifyContent: document.getElementById('justifyContent'),
  alignItems: document.getElementById('alignItems'),
  alignContent: document.getElementById('alignContent'),
  gapValue: document.getElementById('gapValue'),
};

function updateFlexPlayground() {
  const direction = controls.flexDirection.value;
  const wrap = controls.flexWrap.value;
  const justify = controls.justifyContent.value;
  const alignItems = controls.alignItems.value;
  const alignContent = controls.alignContent.value;
  const gap = `${controls.gapValue.value}px`;

  container.style.flexDirection = direction;
  container.style.flexWrap = wrap;
  container.style.justifyContent = justify;
  container.style.alignItems = alignItems;
  container.style.alignContent = alignContent;
  container.style.gap = gap;
  gapDisplay.textContent = gap;

  cssOutput.textContent = `.container {
  display: flex;
  flex-direction: ${direction};
  flex-wrap: ${wrap};
  justify-content: ${justify};
  align-items: ${alignItems};
  align-content: ${alignContent};
  gap: ${gap};
}`;
}

Object.values(controls).forEach((el) => {
  el.addEventListener('input', updateFlexPlayground);
  el.addEventListener('change', updateFlexPlayground);
});

updateFlexPlayground();
