$(document).ready(function () {
  $('.tab-btn').click(function () {
    $('.tab-btn').removeClass('active');
    $(this).addClass('active');

    var tabId = $(this).data('tab');
    $('.tab-content').hide();

    if (tabId === 'reading') {
      $('#reading-tab').show();
    } else if (tabId === 'finished') {
      $('#finished-tab').show();
    } else if (tabId === 'wishlist') {
      $('#wishlist-tab').show();
    } else if (tabId === 'settings') {
      $('#settings-tab').show();
    }
  });

  $('.toggle-switch').click(function () {
    $(this).toggleClass('active');
  });
});