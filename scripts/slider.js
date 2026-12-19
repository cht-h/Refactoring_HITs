setTimeout(init2slider('id66', 'id66b', 'id661', 'id662', 'id66i1', 'id66i2'), 0);

function getCoords(elem) {
    var box = elem.getBoundingClientRect();
    return {
        top: box.top + pageYOffset,
        left: box.left + pageXOffset
    };
}

function getBetweenRange(left1, left2) {
    if (left1 > left2) {
        return { min: left2, max: left1 };
    }
    return { min: left1, max: left2 };
}

function setInitialLayout(slider, between, button1, button2, inpt1, inpt2, min, max) {
    button1.style.marginLeft = '0px';
    button2.style.marginLeft = (slider.offsetWidth - button1.offsetWidth) + '230px';
    between.style.width = (slider.offsetWidth - button1.offsetWidth) + 'px';
    inpt1.value = min;
    inpt2.value = max;
}

function updateSliderVisual(button1, button2, between, left1, left2) {
    button1.style.marginLeft = left1 + 'px';
    button2.style.marginLeft = left2 + 'px';

    var range = getBetweenRange(left1, left2);
    between.style.width = (range.max - range.min) + 'px';
    between.style.marginLeft = range.min + 'px';
}

function updateInputsFromSlider(slider, button1, inpt1, inpt2, min, max, left1, left2) {
    var range = getBetweenRange(left1, left2);
    var width = slider.offsetWidth - button1.offsetWidth;
    var per_min = range.min * 100 / width;
    var per_max = range.max * 100 / width;

    inpt1.value = (parseInt(min) + Math.round((max - min) * per_min / 100));
    inpt2.value = (parseInt(min) + Math.round((max - min) * per_max / 100));
}

function clampInputValue(value, min, max) {
    if (parseInt(value) < min) return min;
    if (parseInt(value) > max) return max;
    return value;
}

function normalizeInputPair(inpt1, inpt2) {
    if (parseInt(inpt1.value) > parseInt(inpt2.value)) {
        var temp = inpt1.value;
        inpt1.value = inpt2.value;
        inpt2.value = temp;
    }
}

function applyInputChange(slider, button1, button2, between, inpt1, inpt2, min, max) {
    inpt1.value = clampInputValue(inpt1.value, min, max);
    inpt2.value = clampInputValue(inpt2.value, min, max);
    normalizeInputPair(inpt1, inpt2);

    var per1 = parseInt(inpt1.value - min) * 100 / (max - min);
    var per2 = parseInt(inpt2.value - min) * 100 / (max - min);
    var left1 = per1 * (slider.offsetWidth - button1.offsetWidth) / 100;
    var left2 = per2 * (slider.offsetWidth - button1.offsetWidth) / 100;

    updateSliderVisual(button1, button2, between, left1, left2);
}

function clampLeft(left, slider, button) {
    var right = slider.offsetWidth - button.offsetWidth;
    if (left < 0) left = 0;
    if (left > right) left = right;
    return left;
}

function dragButton(evt, slider, button1, button2, between, inpt1, inpt2, min, max, shiftX1, shiftX2, buttonCoords1, buttonCoords2, sliderCoords, isFirst) {
    var draggedButton = isFirst ? button1 : button2;
    var draggedShift = isFirst ? shiftX1 : shiftX2;
    var draggedLeft = evt.pageX - draggedShift - sliderCoords.left;
    draggedLeft = clampLeft(draggedLeft, slider, draggedButton);
    draggedButton.style.marginLeft = draggedLeft + 'px';

    var otherShift = isFirst ? shiftX2 : shiftX1;
    var otherCoords = isFirst ? buttonCoords2 : buttonCoords1;
    var otherButton = isFirst ? button2 : button1;
    var otherShiftX = evt.pageX - otherCoords.left;
    var otherLeft = evt.pageX - otherShiftX - sliderCoords.left;
    otherLeft = clampLeft(otherLeft, slider, otherButton);

    var left1 = isFirst ? draggedLeft : otherLeft;
    var left2 = isFirst ? otherLeft : draggedLeft;

    updateSliderVisual(button1, button2, between, left1, left2);
    updateInputsFromSlider(slider, button1, inpt1, inpt2, min, max, left1, left2);
}

function startDrag(evt, slider, button1, button2, between, inpt1, inpt2, min, max, isFirst) {
    var sliderCoords = getCoords(slider);
    var buttonCoords1 = getCoords(button1);
    var buttonCoords2 = getCoords(button2);
    var shiftX2 = evt.pageX - buttonCoords2.left;
    var shiftX1 = evt.pageX - buttonCoords1.left;

    document.onmousemove = function(evt) {
        dragButton(evt, slider, button1, button2, between, inpt1, inpt2, min, max, shiftX1, shiftX2, buttonCoords1, buttonCoords2, sliderCoords, isFirst);
    };

    document.onmouseup = function() {
        document.onmousemove = document.onmouseup = null;
    };

    return false;
}

function preventDragStart() {
    return false;
}

function init2slider(idX, btwX, btn1X, btn2X, input1, input2) {
    var slider = document.getElementById(idX);
    var between = document.getElementById(btwX);
    var button1 = document.getElementById(btn1X);
    var button2 = document.getElementById(btn2X);
    var inpt1 = document.getElementById(input1);
    var inpt2 = document.getElementById(input2);

    var min = inpt1.min;
    var max = inpt1.max;

    setInitialLayout(slider, between, button1, button2, inpt1, inpt2, min, max);

    function onInputChange() {
        applyInputChange(slider, button1, button2, between, inpt1, inpt2, min, max);
    }

    inpt1.onchange = onInputChange;
    inpt2.onchange = onInputChange;

    button1.onmousedown = function(evt) {
        return startDrag(evt, slider, button1, button2, between, inpt1, inpt2, min, max, true);
    };

    button2.onmousedown = function(evt) {
        return startDrag(evt, slider, button1, button2, between, inpt1, inpt2, min, max, false);
    };

    button1.ondragstart = preventDragStart;
    button2.ondragstart = preventDragStart;
}

// крестик для input
(function ($) {
  var input_class = "zbz-input-clearable",
    input_class_x = input_class + "--x",
    input_class_x_over = input_class + "--x-over",
    input_selector = "." + input_class,
    input_selector_x = "." + input_class_x,
    input_selector_x_over = "." + input_class_x_over,
    event_main = input_class + "-init",
    event_names = [
      event_main,
      "focus drop paste keydown keypress input change",
    ].join(" "),
    btn_width = 13,
    btn_height = 13,
    btn_margin = 7;

  function tog(v) {
    return v ? "addClass" : "removeClass";
  }

  $(document).on(event_names, input_selector, function () {
    $(this)[tog(this.value)](input_class_x);
  });

  $(document).on("mousemove", input_selector_x, function (e) {
    var input = $(this),
      input_width = this.offsetWidth,
      input_height = this.offsetHeight,
      input_border_bottom = parseFloat(input.css("borderBottomWidth")),
      input_border_right = parseFloat(input.css("borderRightWidth")),
      input_border_left = parseFloat(input.css("borderLeftWidth")),
      input_border_top = parseFloat(input.css("borderTopWidth")),
      input_border_hr = input_border_left + input_border_right,
      input_border_vr = input_border_top + input_border_bottom,
      client_rect = this.getBoundingClientRect(),
      input_cursor_pos_x = e.clientX - client_rect.left,
      input_cursor_pos_y = e.clientY - client_rect.top,
      is_over_cross = true;

    is_over_cross =
      is_over_cross &&
      input_cursor_pos_x >=
        input_width - input_border_hr - btn_margin - btn_width;
    is_over_cross =
      is_over_cross &&
      input_cursor_pos_x <= input_width - input_border_hr - btn_margin;
    is_over_cross =
      is_over_cross &&
      input_cursor_pos_y >= (input_height - input_border_vr - btn_height) / 2;
    is_over_cross =
      is_over_cross &&
      input_cursor_pos_y <=
        (input_height - input_border_vr - btn_height) / 2 + btn_height;

    $(this)[tog(is_over_cross)](input_class_x_over);
  });

  $(document).on("click", input_selector_x_over, function () {
    $(this)
      .removeClass([input_class_x, input_class_x_over].join(" "))
      .val("")
      .trigger("input");
  });

  $(function () {
    $(input_selector).trigger(event_main);
  });
})(jQuery);