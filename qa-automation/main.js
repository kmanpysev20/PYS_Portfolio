// Keep the shared cards and dialog intact. Only change the QA page order.
const qaList = document.querySelector('#project-list');
const priority = ['qa', 'hiddentag-apps', 'workflow', 'ai', 'builder'];
qaList.prepend(...priority.map(id => qaList.querySelector(`[data-project="${id}"]`)).filter(Boolean));
