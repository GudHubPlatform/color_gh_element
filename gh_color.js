var iro = require("./node_modules/@jaames/iro/dist/iro.js");

angular.module('ghColorModule', [])

.directive('ghColor', ['$document', function($document) {

  return {
    scope: {
      ghModel: '=',
      editable: '=',
      mode: '='
    },
    
  controller: [ '$scope', '$element', function($scope, $element) {
	  $scope.position = {
		  'top': '0px',
		  'left': '0px'
    };
    //---------------------------------------------------
    $scope.format = 'hex';
    $scope.advanced = ($scope.mode == true);
    $scope.menuShow = false;
    $scope.colors = ["#00cccc", "#dd51b2", "#ee4eb9", "#c843fb", "#ff2c65", "#ff5d3d", "#8657c9", "#5e3987", "#6287ce", "#2d4a84", "#5693d6", "#376dab", "#0b73b2", "#0b73b0", "#18a9e8", "#08aeea", "#e52b1c", "#bf1515", "#67f98a", "#05b52c"];

   
    $scope.hexColorPattern = /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

  
    setTimeout(function(){

      var colorPickerElement = angular.element($element[0].querySelector('.colorPicker'))[0];

      var colorPickerInputElement = angular.element($element[0].querySelector('.input_advanced'))[0];

      var colorPickerWatchElement = angular.element($element[0].querySelector('.swatch'))[0];

      colorPickerInputElement.value = $scope.ghModel || '#ffffff';
      colorPickerWatchElement.style.backgroundColor = $scope.ghModel || '#ffffff';

      var colorValue =  $scope.ghModel || '#ffffff';
      
      var colorPicker = new iro.ColorPicker(colorPickerElement, {
        // color picker options
        width: 260,
        height: 260,
        color: colorValue,
        anticlockwise: true,
        borderWidth: 1,
        borderColor: "#fff",
      });

      $scope.setColor = function(color) {
        if (!color && $scope.hexColorPattern.test(String(colorPickerInputElement.value))) {
          $scope.ghModel = String(colorPickerInputElement.value).indexOf('#') === 0 ? colorPickerInputElement.value : '#' + colorPickerInputElement.value;
          return true;
        }else{
          $scope.ghModel = String(color).indexOf('#') === 0 ? color : '#' + color;
          return true;
        }
        return false;
      };

      colorPickerInputElement.oninput = function() {
        colorPickerInputElement.classList.add("md-input-container", "md-input", "ng-invalid", "ng-dirty");
        if(colorPickerInputElement.value && $scope.hexColorPattern.test(String(colorPickerInputElement.value))){
          colorPickerInputElement.classList.remove("md-input-container", "md-input", "ng-invalid", "ng-dirty");
          colorPicker.color.hexString = colorPickerInputElement.value;
          colorPickerWatchElement.style.backgroundColor = colorPickerInputElement.value;
        }
      };
      colorPicker.on("color:change", function onInputStart() {
        colorPickerInputElement.value = colorPicker.color.hexString;
        colorPickerWatchElement.style.backgroundColor = colorPicker.color.hexString;
      });
      
      $scope.clear = function(){
        $scope.ghModel = "";
        colorPickerWatchElement.style.backgroundColor = "";
        colorPicker.color.hexString = "";
        colorPickerInputElement.value  =  "";
        return true;
      };

    }, 0)


   

    $scope.toogleMenu = function(isShow, event) {
      if (!isShow) {
        // $scope.advanced = false;
      }
      $scope.menuShow = $scope.editable && isShow;

	    //-----------------------------------------------------
      if(isShow){
	      let height_element = 480;
	      let width_element = 320;

	      let height_window = window.innerHeight;
        let width_window = window.innerWidth;
        
	      $scope.position.top = event.clientY + "px";
	      $scope.position.left = event.clientX + "px";

	      if (event.clientY + height_element > height_window) {
		      $scope.position.top = height_window - height_element + "px";
	      }

	      if (event.clientX + width_element > width_window) {
		      $scope.position.left = width_window - width_element + "px";
	      }
      }
	    //-----------------------------------------------------
    };

    var input;
    $scope.preventControlDrag = function(ev) {
      event.stopPropagation();
      if (ev.srcElement.tagName.toLowerCase() === 'input') {
        input = event.srcElement;
      } else {
        event.preventDefault();
        if (input) {
          input.blur();
        }
      }
    };
  }],

  template: function() {
    var template =
      '<div style="user-select: none" onmousedown="angular.element(this).scope().preventControlDrag(event)">' +
      '	<div class="gh-color-item" ng-click="toogleMenu(true, $event)" style="background-color: {{ghModel}}; border: 3px solid #fff;padding: 3px;box-shadow:0px 0px 0px 1px #d9d9d9;"></div>' +
      '	<div id="color-menu" ng-show="menuShow" ng-style="position">' +
      '		<div style="display: flex; justify-content: space-between">' +
      '			<span>Color Picker</span>' +
      '     <div style="display: flex; min-width: 50px; justify-content: space-around">' +
      '			  <div ng-click="setColor() && toogleMenu(false)"  style="right: initial; position: relative" gh-icon="checked 0893d2 20px normal"></div>' +
      '			  <div ng-click="toogleMenu(false)" style="right: initial; position: relative" gh-icon="cross 0893d2 20px normal"></div>' +
      '     </div>' +

      '		</div>' +
      '		<div style="border-bottom: none">' +
      '			<div ng-show="!advanced" class="color-list clearfix">' +      
      '				<div class="gh-color-item gh-color-item_list-item" ng-click="setColor(color) && toogleMenu(false);" ng-repeat="color in colors" style="background-color: {{color}}"></div>' +
      '			</div>' +
      '			<div ng-show="advanced" class="color-picker">' +
      '				<div class="colorPicker"></div>' +
      '			</div>' +
      '		<div ng-show="advanced" style="margin-top: 10px">' +
      '     <div layout-gt-sm="row" class="color-block-advanced">' +
      '        <div class="swatch"></div> '+
      '       <md-input-container md-no-float class="md-block color-input-container" flex-gt-sm>' +
      '         <input class="input_advanced" placeholder="Hex value" value="advanced" type="text">' +
      '       </md-input-container>' +
      '     </div>' +
      '		</div>' +
      '		</div>' +
			'		<div>' +
			'			<span>Advanced Mode</span>' +
      '     <md-switch ng-model="advanced"  aria-label="Advanced Mode" ></md-switch>'+
      //'			<gh-switch ng-model="advanced"></gh-switch>' +
			'		</div>' +
      '<div class="color-picker-buttons" >'+
      ' <button ng-click="toogleMenu(false)"><div gh-icon="cross 0791d0 20px auto normal"></div>Cancel</button>'+
      ' <button ng-click="clear() && toogleMenu(false)"><div gh-icon="rubbish 0791d0 20px auto normal"></div>Clear</button>'+
      ' <button ng-show="advanced" ng-click="setColor() && toogleMenu(false)"><div gh-icon="checked 0791d0 20px auto normal"></div>Apply</button>'+
      '</div>'+
      '	</div>' +
      '</div>';
    return template;
  },

  link: {
    post: function(scope, iElement, iAttrs) {
  
      iElement.on('click', function(event) {
        event.stopPropagation();
        $document.on('click', function(eventDoc) {
          eventDoc.stopPropagation();
          var currEl = eventDoc.target;
          while (currEl) {
            if (currEl.nodeType === 1 && currEl.id === 'color-menu') {
              return false;
            } else {
              currEl = currEl.parentNode;
            }
          }
          $document.off('click');
          scope.$evalAsync(function() {
            scope.toogleMenu(false);
          });
        });
      });
    }
  }
}
}]);
