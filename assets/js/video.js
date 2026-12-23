(function () {
  'use strict';

  // Swap a video thumbnail for the YouTube player when it is clicked.
  // Without JavaScript, the thumbnail is a normal link.
  document.querySelectorAll('[data-video]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();

      var player = document.createElement('iframe');
      player.src = 'https://www.youtube.com/embed/' + link.dataset.video + '?autoplay=1&rel=0&playsinline=1';
      player.title = 'Temptare gameplay video';
      player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      link.replaceWith(player);
      player.focus();
    });
  });
}());
