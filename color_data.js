//require('../../node_modules/tinycolor2/tinycolor.js');
//require('../../libs/angularjs-color-picker.css');
require('./gh_color.scss');
require('./gh_color.js');


export default class ColorData {
	constructor() {

	}
  /*--------------------------- FIELD TEMPLATE ----------------------------------*/
  getTemplate() {
    return {
      constructor: 'field',
      name: 'Color',
      icon: 'paint_gh_element',
      type: 'color',
      model: {
        field_id: 0,
        field_name: 'Color',
        field_value: '#0893d2',
        data_id: 0,
        data_type: 'color',
        file_name: 0,
          data_model: {
            advanced_mode_by_default: true,
            interpretation : [
              {
                src: 'table',
                id: 'input',
                settings:{
                  editable: 0,
                  show_field_name: 0,
                  show_field: 1
                }
              },{
                src: 'form',
                id: 'input',
                settings:{
                  editable: 1,
                  show_field_name: 1,
                  show_field: 1
                }
              },{
                src: 'dropdown',
                id: 'default',
                settings:{
                  editable: 0,
                  show_field_name: 0,
                  show_field: 1
                }
              },{
                src: 'input',
                id: 'default',
                settings:{
                  editable: 0,
                  show_field_name: 0,
                  show_field: 1
                }
              },{
                src: 'input_list',
                id: 'default',
                settings:{
                  editable: 0,
                  show_field_name: 0,
                  show_field: 1
                }
              }
              ]
          }
      }
    };
  }


  /*--------------------------- FIELD SETTINGS ----------------------------------*/
  getSettings() {

    return[
      {
        title: 'Options',
        type: 'general_setting',
        icon: 'menu',
        columns_list: [
          [
            {
              type: 'ghElement',
              property: 'data_model.advanced_mode_by_default',
              data_model: function () {
                return {
                  field_name: 'Advanced mode by default',
                  name_space: 'advanced_mode_by_default',
                  data_type: 'boolean'
                };
              }
            }
          ],
        ]
      }
    ];

  }


  /*--------------------------- FILTER ----------------------------------*/
  filter = {
    _search_options: [{
      id: 'value',
      name: 'Value',
      html: '<gh-input gh-dropdown="[{name: \'Is Defined\', value: \'true\'}, {name: \'Is Not Defined\', value: \'false\'}]" ng-model="filter.valuesArray[0]" gh-data-type="text_opt" size="small"/>'
    }],

    getSearchOptions: function() {
      return this._search_options;
    }
  }


  /*--------------------------- INTERPRETATION ----------------------------------*/
  getInterpretation(gudhub, value){
    
    return [{
      id: 'input',
      name: 'Select color',
      content: ()=>
       '<gh-color gh-model="field_model.field_value" editable="field_model.settings.editable" mode="field_model.data_model.advanced_mode_by_default"/>'
    }, {
      id: 'default',
      name: 'Hex',
      content: ()=>
       '<p style="padding-top: 14px;">{{field_model.field_value}}</p>'
    },{
      id:'value',
      name: 'Value',
      content: () => value
    }];
  }
}

angular.module('colorData', [])

.factory('color', function($q) {
  const colorData = new ColorData();
  return {
    getTemplate: function () {
      return colorData.getTemplate();
    },

    filter: colorData.filter,


    getSettings: function () {
      return colorData.getSettings();
    },

    getInterpretation: function (gudhub, value) {
      return colorData.getInterpretation(gudhub, value);
    },
  };
});
