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
        console.log('loading component init')
        console.log('loading in component', $ctrl.loading)
      }

      $ctrl.init()
    }]
  })

})()