function updateMenuBackdrop() {
  $('.menu-backdrop').toggleClass(
    'is-active',
    $('.sub-menu > a.active').length || $('#hamburger').hasClass('fa-times')
  );
}

function positionMenu(menuLink) {
  var panel = menuLink.next('ul');

  if (!window.matchMedia('(min-width: 591px)').matches || !panel.is(':visible')) {
    panel.css({ left: '', top: '' });
    return;
  }

  var viewportPadding = 24;
  var linkLeft = menuLink[0].getBoundingClientRect().left;
  var parentLeft = menuLink.parent()[0].getBoundingClientRect().left;
  var parentTop = menuLink.parent()[0].getBoundingClientRect().top;
  var navBottom = menuLink.closest('nav')[0].getBoundingClientRect().bottom;
  var panelWidth = panel.outerWidth();
  var maxLeft = window.innerWidth - panelWidth - viewportPadding;
  var panelLeft = Math.max(viewportPadding, Math.min(linkLeft, maxLeft));

  // Keep a dropdown below every wrapped row in the main navigation.
  panel.css({
    left: panelLeft - parentLeft,
    top: navBottom - parentTop
  });
}

$('.sub-menu > a').click(function() {
  var menuLink = $(this);
  menuLink.toggleClass('active').next('ul').slideToggle(function() {
    positionMenu(menuLink);
  });
  positionMenu(menuLink);
  menuLink.parent('li').siblings().children('ul').slideUp();
  menuLink.parent('li').siblings().children('.active')
    .removeClass('active')
    .children('i')
    .removeClass('fa-angle-down')
    .addClass('fa-angle-right');
  menuLink.children('i').toggleClass('fa-angle-right fa-angle-down')
  updateMenuBackdrop();
  return false;
});
$('#hamburger').click(function(){
  $(this).siblings('ul').slideToggle('active');
  $(this).toggleClass('fa-bars fa-times')
  updateMenuBackdrop();
});

$(window).on('resize', function() {
  $('.sub-menu > a.active').each(function() {
    positionMenu($(this));
  });
});

$(document).click(function(event) {
  if ($(event.target).closest('nav').length) {
    return;
  }

  $('.sub-menu > a.active')
    .removeClass('active')
    .children('i')
    .removeClass('fa-angle-down')
    .addClass('fa-angle-right');
  $('.sub-menu > ul:visible').slideUp();

  if ($('#hamburger').is(':visible')) {
    $('#hamburger').siblings('ul').slideUp();
    $('#hamburger').removeClass('fa-times').addClass('fa-bars');
  }

  updateMenuBackdrop();
});
