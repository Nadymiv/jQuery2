$(function () {
  // Ініціалізація Accordion
  $("#accordion").accordion({
    collapsible: true,
    heightStyle: "content",
    animate: 300,
  });

  // Ініціалізація Datepicker
  $("#datepicker").datepicker({
    dateFormat: "dd.mm.yy",
    firstDay: 1,
    monthNames: [
      "Січень",
      "Лютий",
      "Березень",
      "Квітень",
      "Травень",
      "Червень",
      "Липень",
      "Серпень",
      "Вересень",
      "Жовтень",
      "Листопад",
      "Грудень",
    ],
    dayNamesMin: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    onSelect: function (dateText) {
      $("#selected-date")
        .text("Вибрана дата: " + dateText)
        .css({
          animation: "pulse 0.5s",
        });
    },
  });

  // Ініціалізація Slider
  $("#slider").slider({
    min: 0,
    max: 100,
    value: 50,
    slide: function (event, ui) {
      $("#slider-value").text(ui.value);
    },
  });

  // Ініціалізація Tabs
  $("#tabs").tabs({
    show: { effect: "fadeIn", duration: 300 },
  });

  // Ініціалізація Menu
  $("#menu").menu({
    position: { my: "left top", at: "right top" },
  });

  // Ініціалізація Tooltip
  $(document).tooltip({
    track: true,
    show: { effect: "fadeIn", duration: 200 },
    hide: { effect: "fadeOut", duration: 200 },
  });
});
