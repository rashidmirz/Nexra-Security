(() => {
  // Arrow keys, Home and End follow the orientation of each tab list.
  function connectTabs(root, onSelect) {
    const list = root.querySelector('[role="tablist"]');
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    function select(index, focus = false) {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;
      });
      if (focus) tabs[index].focus();
      onSelect?.(index);
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const vertical = list.getAttribute('aria-orientation') === 'vertical';
        const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
        const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
        let next;
        if (event.key === nextKey) next = (index + 1) % tabs.length;
        if (event.key === previousKey) next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
    return { tabs, select };
  }

  document.querySelectorAll('[data-industry-selector]').forEach(root => connectTabs(root));

  document.querySelectorAll('[data-connector-directory]').forEach(root => {
    const filters = Array.from(root.querySelectorAll('[data-category]'));
    const search = root.querySelector('[data-connector-search]');
    const cards = Array.from(root.querySelectorAll('[data-connector-name]'));
    const count = root.querySelector('[data-connector-count]');
    const empty = root.querySelector('[data-connector-empty]');
    let category = 'All';
    function filter() {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const matchesCategory = category === 'All' || card.dataset.connectorCategory === category;
        const matchesQuery = card.dataset.connectorName.toLocaleLowerCase().includes(query);
        card.hidden = !(matchesCategory && matchesQuery);
        if (!card.hidden) visible++;
      });
      count.textContent = visible + (visible === 1 ? ' connector' : ' connectors') + ' | capabilities vary by type';
      empty.hidden = visible !== 0;
    }
    filters.forEach(button => button.addEventListener('click', () => {
      category = button.dataset.category;
      filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
      filter();
    }));
    search.addEventListener('input', filter);
  });

})();
