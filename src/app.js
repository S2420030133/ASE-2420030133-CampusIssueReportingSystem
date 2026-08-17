// Campus Issue Reporting and Resolution System (CIRRS) Frontend Logic

document.addEventListener('DOMContentLoaded', () => {
  const issueForm = document.getElementById('issue-form');
  const issueList = document.getElementById('issue-list');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Initial Sample Issues
  let issues = [
    {
      id: 'CIRRS-101',
      title: 'Wi-Fi Router Signal Dropping',
      category: 'Wi-Fi / Network',
      location: 'Library 2nd Floor',
      priority: 'High',
      status: 'In Progress',
      createdAt: '2026-08-16'
    },
    {
      id: 'CIRRS-102',
      title: 'AC Leaking Water',
      category: 'Electrical & Aircon',
      location: 'Block A - Lab 3',
      priority: 'Medium',
      status: 'Reported',
      createdAt: '2026-08-17'
    },
    {
      id: 'CIRRS-103',
      title: 'Restroom Flush Valve Repair',
      category: 'Plumbing & Water',
      location: 'Block C - Ground Floor',
      priority: 'Medium',
      status: 'Resolved',
      createdAt: '2026-08-15'
    }
  ];

  let currentFilter = 'all';

  function renderIssues() {
    issueList.innerHTML = '';

    const filtered = issues.filter(item => {
      if (currentFilter === 'all') return true;
      return item.status === currentFilter;
    });

    if (filtered.length === 0) {
      issueList.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #64748b;">No issues found.</td></tr>`;
      return;
    }

    filtered.forEach(issue => {
      const tr = document.createElement('tr');
      
      const statusClass = issue.status === 'Reported' ? 'status-reported' :
                         issue.status === 'In Progress' ? 'status-progress' : 'status-resolved';

      const priorityClass = issue.priority === 'High' || issue.priority === 'Emergency' ? 'priority-high' :
                            issue.priority === 'Medium' ? 'priority-medium' : 'priority-low';

      tr.innerHTML = `
        <td><strong>${issue.id}</strong></td>
        <td>
          <div style="font-weight: 600;">${escapeHtml(issue.title)}</div>
          <div style="font-size: 0.75rem; color: #64748b;">${escapeHtml(issue.category)}</div>
        </td>
        <td>${escapeHtml(issue.location)}</td>
        <td><span class="${priorityClass}">${issue.priority}</span></td>
        <td><span class="status-pill ${statusClass}">${issue.status}</span></td>
        <td>
          <button class="filter-btn" onclick="toggleStatus('${issue.id}')">Next Phase</button>
        </td>
      `;

      issueList.appendChild(tr);
    });
  }

  issueForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('issue-title').value;
    const category = document.getElementById('issue-category').value;
    const location = document.getElementById('issue-location').value;
    const priority = document.getElementById('issue-priority').value;
    const description = document.getElementById('issue-description').value;

    const newIssue = {
      id: `CIRRS-${Math.floor(100 + Math.random() * 900)}`,
      title,
      category,
      location,
      priority,
      status: 'Reported',
      description,
      createdAt: new Date().toISOString().split('T')[0]
    };

    issues.unshift(newIssue);
    issueForm.reset();
    renderIssues();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderIssues();
    });
  });

  window.toggleStatus = function(id) {
    const issue = issues.find(i => i.id === id);
    if (!issue) return;

    if (issue.status === 'Reported') issue.status = 'In Progress';
    else if (issue.status === 'In Progress') issue.status = 'Resolved';
    else if (issue.status === 'Resolved') issue.status = 'Reported';

    renderIssues();
  };

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  renderIssues();
});
