document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------
     Mobile sidebar open/close
  --------------------------------------------------- */
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const openBtn = document.getElementById('sidebarToggle');
  const closeBtn = document.getElementById('sidebarClose');

  function openSidebar() {
    sidebar.classList.add('show');
    backdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('show');
    backdrop.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Close sidebar automatically if the viewport grows back to desktop size
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 992) closeSidebar();
  });

  /* ---------------------------------------------------
     Switch Role (Demo) buttons
  --------------------------------------------------- */
  const roleSwitch = document.getElementById('roleSwitch');
  if (roleSwitch) {
    const roleButtons = roleSwitch.querySelectorAll('.role-btn');
    roleButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        roleButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  /* ---------------------------------------------------
     Interest pills toggle
  --------------------------------------------------- */
  const interestPills = document.getElementById('interestPills');
  if (interestPills) {
    const pills = interestPills.querySelectorAll('.pill');
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pill.classList.toggle('active');
      });
    });
  }

});