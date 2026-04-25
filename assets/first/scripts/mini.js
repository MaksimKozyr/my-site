jQuery(document).ready(function () {
  if (jQuery("body").outerWidth() > 1000) {
    jQuery(".switch-phone").click(function (e) {
      e.preventDefault();
      jQuery(".main-form_consultation, .shadow-block").addClass("showme");
    });
  }

  jQuery(".show-me__consultation").click(function (e) {
    e.preventDefault();
    jQuery(".main-form_consultation, .shadow-block").addClass("showme");
  });
  jQuery(".show-me__feedback").click(function (e) {
    e.preventDefault();
    jQuery(".main-form_feedback, .shadow-block").addClass("showme");
  });
  jQuery(".show-me__qu").click(function (e) {
    e.preventDefault();
    jQuery(".main-form_qu, .shadow-block").addClass("showme");
  });
  jQuery(".btn-reviews_click").click(function (e) {
    e.preventDefault();
    jQuery(".shadow-block").addClass("showme");
  });

  jQuery(".btn-reviews_click").click(function () {
    var id = $(this).attr("data-tab"),
      content = $('.show-me__text[data-tab="' + id + '"]');
    jQuery(".btn-reviews_click.showme").removeClass("showme");
    jQuery(this).addClass("showme");
    jQuery(".show-me__text.showme").removeClass("showme");
    content.addClass("showme");
  });

  jQuery(".shadow-block, .btn__close").click(function (e) {
    e.preventDefault();
    jQuery(
      ".main-form_consultation, .main-form_feedback, .main-form_qu, .show-me__text, .shadow-block"
    ).removeClass("showme");
  });

  // Плавная прокрутка для якорных ссылок
  jQuery('a[href^="#"]').click(function (e) {
    var target = jQuery(this).attr("href");
    if (target !== "#") {
      e.preventDefault();
      var targetElement = jQuery(target);
      if (targetElement.length) {
        jQuery("html, body").animate(
          {
            scrollTop: targetElement.offset().top - 50, // Отступ сверху 50px
          },
          800
        ); // Длительность анимации 800ms
      }
    }
  });

  // Мобильное меню
  jQuery(".mob-burger").click(function (e) {
    e.preventDefault();
    jQuery(".mob-menu").addClass("open");
    jQuery(".menu-main").addClass("show");
  });

  jQuery(".mob-close").click(function (e) {
    e.preventDefault();
    jQuery(".mob-menu").removeClass("open");
    jQuery(".menu-main").removeClass("show");
  });

  // Закрытие меню при клике на ссылки внутри menu-main
  jQuery(".menu-main a").click(function () {
    jQuery(".mob-menu").removeClass("open");
    jQuery(".menu-main").removeClass("show");
  });
});
