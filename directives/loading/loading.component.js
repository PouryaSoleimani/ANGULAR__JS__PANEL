(function () {
  "use strict"
  var componentName = 'loadingComponent'
  angular.module('app').component(componentName, {
    templateUrl: '/directives/loading/loading.html',

    bindings: {
      loading: '<',
    },

    controller: [function () {
      var $ctrl = this;
      $ctrl.init = function () {
      }

      $ctrl.init()
    }]
  })

})()