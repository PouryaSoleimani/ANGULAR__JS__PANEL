angular.module("app").component("confirmModal", {
  templateUrl: "/directives/modals/confirm__modal/confirmModal.html",
  controller: function ($scope) {
    var $ctrl = this;
    $scope.vm = {};
    console.log("CONFIRM MODAL");
  },
});
